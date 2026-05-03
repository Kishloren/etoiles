import {
  frontend_api_client_fetch_systems,
  frontend_api_client_fetch_known_systems,
  frontend_api_client_fetch_ships
} from '../../api/frontend.api.client.js';

const FRONTEND_UI_MAP_SCROLLBAR_WIDTH = 17;
const FRONTEND_UI_MAP_VIEWPORT_PADDING = 32;

const FRONTEND_TEST_GAME_ID = 'e9545ca2-9221-4bf5-b464-e743f8b8c77c';
const FRONTEND_TEST_PLAYER_ID = '4bae1659-7463-49d4-8a4c-c3a589aa556b';

const frontend_ui_map_galaxy_state = {
  galaxy_width: 2000,
  galaxy_height: 2000,
  zoom: 1,
  min_zoom: 1,
  max_zoom: 6,
  systems: [],
  ships: [],

  layers: {
    system_labels: true,
    habitability: true,
    ownership: true,
    ships: true
  },

  selection: {
    objects: [],
    index: 0
  }
};

export function frontend_ui_map_galaxy_init() {
  const viewport = document.querySelector('.etoiles-map-viewport');
  const inner = document.querySelector('#etoiles-map-inner');
  const map = document.querySelector('#etoiles-galaxy-map');

  frontend_ui_map_galaxy_set_min_zoom(viewport);
  frontend_ui_map_galaxy_state.zoom = frontend_ui_map_galaxy_state.min_zoom;

  frontend_ui_map_galaxy_apply_zoom(inner, map);

  viewport.addEventListener('wheel', (event) => {
    event.preventDefault();

    const rect = viewport.getBoundingClientRect();

    const mouse_x = event.clientX - rect.left;
    const mouse_y = event.clientY - rect.top;

    const scroll_left = viewport.scrollLeft;
    const scroll_top = viewport.scrollTop;

    const zoom_old = frontend_ui_map_galaxy_state.zoom;
    const zoom_delta = event.deltaY < 0 ? 1.1 : 0.9;

    let zoom_new = zoom_old * zoom_delta;

    zoom_new = Math.max(
      frontend_ui_map_galaxy_state.min_zoom,
      Math.min(frontend_ui_map_galaxy_state.max_zoom, zoom_new)
    );

    const world_x = (scroll_left + mouse_x) / zoom_old;
    const world_y = (scroll_top + mouse_y) / zoom_old;

    frontend_ui_map_galaxy_state.zoom = zoom_new;

    frontend_ui_map_galaxy_apply_zoom(inner, map);

    viewport.scrollLeft = world_x * zoom_new - mouse_x;
    viewport.scrollTop = world_y * zoom_new - mouse_y;
  }, { passive: false });

  frontend_ui_map_galaxy_bind_drag(viewport);
  frontend_ui_map_galaxy_bind_layer_buttons(map);

  const resize_observer = new ResizeObserver(() => {
    frontend_ui_map_galaxy_refresh_zoom_bounds(viewport, inner, map);
  });

  resize_observer.observe(viewport);

  frontend_ui_map_galaxy_load_systems(map);
}

function frontend_ui_map_galaxy_set_min_zoom(viewport) {
  const effective_width =
    viewport.clientWidth
    - FRONTEND_UI_MAP_SCROLLBAR_WIDTH
    - FRONTEND_UI_MAP_VIEWPORT_PADDING;

  frontend_ui_map_galaxy_state.min_zoom =
    effective_width / frontend_ui_map_galaxy_state.galaxy_width;
}

function frontend_ui_map_galaxy_refresh_zoom_bounds(viewport, inner, map) {
  frontend_ui_map_galaxy_set_min_zoom(viewport);

  frontend_ui_map_galaxy_state.zoom = Math.max(
    frontend_ui_map_galaxy_state.min_zoom,
    Math.min(
      frontend_ui_map_galaxy_state.max_zoom,
      frontend_ui_map_galaxy_state.zoom
    )
  );

  frontend_ui_map_galaxy_apply_zoom(inner, map);
}

function frontend_ui_map_galaxy_apply_zoom(inner, map) {
  const scaled_width =
    frontend_ui_map_galaxy_state.galaxy_width *
    frontend_ui_map_galaxy_state.zoom;

  const scaled_height =
    frontend_ui_map_galaxy_state.galaxy_height *
    frontend_ui_map_galaxy_state.zoom;

  inner.style.width = `${scaled_width}px`;
  inner.style.height = `${scaled_height}px`;

  map.style.width = `${scaled_width}px`;
  map.style.height = `${scaled_height}px`;

  frontend_ui_map_galaxy_render_systems(map);
}

async function frontend_ui_map_galaxy_load_systems(map) {
  const all_systems = await frontend_api_client_fetch_systems(
    FRONTEND_TEST_GAME_ID
  );

  const known_systems = await frontend_api_client_fetch_known_systems(
    FRONTEND_TEST_GAME_ID,
    FRONTEND_TEST_PLAYER_ID
  );

  const ships = await frontend_api_client_fetch_ships(
    FRONTEND_TEST_GAME_ID
  );

  frontend_ui_map_galaxy_state.ships = ships;

  const known_by_id = new Map(
    known_systems.map((known_system) => [
      known_system.object_id,
      known_system
    ])
  );

  frontend_ui_map_galaxy_state.systems = all_systems.map((system) => {
    const known_system = known_by_id.get(system.id);

    if (!known_system) {
      return {
        id: system.id,
        x: Number(system.x),
        y: Number(system.y),
        name: system.name || 'Système inconnu',
        is_known: false,
        owner_player_id: system.owner_player_id,
        owner_color: system.owner_color,
        population: Number(system.population || 0),
        mines: Number(system.mines || 0),
        owner_player_id: system.owner_player_id,
        owner_color: system.owner_color,
        owner_name: system.owner_name || null
      };
    }

    const knowledge_state =
      typeof known_system.knowledge_state === 'string'
        ? JSON.parse(known_system.knowledge_state)
        : known_system.knowledge_state;

    return {
      id: system.id,
      x: Number(system.x),
      y: Number(system.y),
      name: knowledge_state.name || system.name,
      is_known: true,

      owner_player_id: system.owner_player_id,
      owner_color: system.owner_color,

      gravity: Number(knowledge_state.gravity),
      temperature: Number(knowledge_state.temperature),
      radiation: Number(knowledge_state.radiation),
      mineral_1: Number(knowledge_state.mineral_1),
      mineral_2: Number(knowledge_state.mineral_2),
      mineral_3: Number(knowledge_state.mineral_3),
      grav_min: Number(known_system.grav_min),
      grav_max: Number(known_system.grav_max),
      temp_min: Number(known_system.temp_min),
      temp_max: Number(known_system.temp_max),
      rad_min: Number(known_system.rad_min),
      rad_max: Number(known_system.rad_max),

      type: 'system',
      population: Number(system.population || 0),
      mines: Number(system.mines || 0),
      owner_name: system.owner_name || null
    };
  });

  frontend_ui_map_galaxy_render_systems(map);
}

function frontend_ui_map_galaxy_render_systems(map) {
  map.innerHTML = '';

  frontend_ui_map_galaxy_state.systems.forEach((system) => {
    const x = system.x * frontend_ui_map_galaxy_state.zoom;
    const y = system.y * frontend_ui_map_galaxy_state.zoom;

    if (
      system.is_known &&
      frontend_ui_map_galaxy_state.layers.habitability
    ) {
      const habitability_overlay = document.createElement('div');

      habitability_overlay.className =
        `etoiles-system-habitability etoiles-system-habitability-${frontend_ui_map_galaxy_get_habitability_status(system)}`;

      habitability_overlay.style.left = `${x}px`;
      habitability_overlay.style.top = `${y}px`;

      map.appendChild(habitability_overlay);
    }

    if (
      system.owner_color &&
      frontend_ui_map_galaxy_state.layers.ownership
    ) {
      const ownership_flag = document.createElement('div');
      ownership_flag.className = 'etoiles-system-ownership-flag';

      ownership_flag.style.left = `${x + 10}px`;
      ownership_flag.style.top = `${y - 30}px`;
      ownership_flag.style.backgroundColor = `#${system.owner_color}`;

      const ownership_flag_pole = document.createElement('div');
      ownership_flag_pole.className = 'etoiles-system-ownership-flag-pole';

      ownership_flag_pole.style.left = `${x}px`;
      ownership_flag_pole.style.top = `${y - 30}px`;

      map.appendChild(ownership_flag_pole);
      map.appendChild(ownership_flag);
    }

    // zone de clic (invisible)
    const system_hitbox = document.createElement('div');
    system_hitbox.className = 'etoiles-system-hitbox';
    system_hitbox.style.left = `${x}px`;
    system_hitbox.style.top = `${y}px`;

    system_hitbox.addEventListener('click', (event) => {
      event.stopPropagation();
      frontend_ui_map_galaxy_select_objects_at_system(system.id);
    });

    map.appendChild(system_hitbox);

    // rendu visuel
    const system_element = document.createElement('div');
    system_element.className = 'etoiles-system';
    system_element.style.left = `${x}px`;
    system_element.style.top = `${y}px`;

    map.appendChild(system_element);

    if (
      frontend_ui_map_galaxy_state.layers.system_labels
    ) {
      const label_element = document.createElement('div');
      label_element.className = 'etoiles-system-label';
      label_element.textContent = system.name;
      label_element.style.left = `${x}px`;
      label_element.style.top = `${y + 15}px`;

      map.appendChild(label_element);
    }
  });

  if (frontend_ui_map_galaxy_state.layers.ships) {
    frontend_ui_map_galaxy_render_orbiting_ships(map);
  }
}

function frontend_ui_map_galaxy_bind_layer_buttons(map) {
  const label_button = document.querySelector('[data-layer="system-labels"]');
  const habitability_button = document.querySelector('[data-layer="habitability"]');
  const ships_button = document.querySelector('[data-layer="ships"]');

  ships_button.addEventListener('click', () => {
    frontend_ui_map_galaxy_state.layers.ships =
      !frontend_ui_map_galaxy_state.layers.ships;

    ships_button.classList.toggle(
      'etoiles-map-layer-button-active',
      frontend_ui_map_galaxy_state.layers.ships
    );

    frontend_ui_map_galaxy_render_systems(map);
  });

  label_button.addEventListener('click', () => {
    frontend_ui_map_galaxy_state.layers.system_labels =
      !frontend_ui_map_galaxy_state.layers.system_labels;

    label_button.classList.toggle(
      'etoiles-map-layer-button-active',
      frontend_ui_map_galaxy_state.layers.system_labels
    );

    frontend_ui_map_galaxy_render_systems(map);
  });

  habitability_button.addEventListener('click', () => {
    frontend_ui_map_galaxy_state.layers.habitability =
      !frontend_ui_map_galaxy_state.layers.habitability;

    habitability_button.classList.toggle(
      'etoiles-map-layer-button-active',
      frontend_ui_map_galaxy_state.layers.habitability
    );

    frontend_ui_map_galaxy_render_systems(map);
  });

  
    const ownership_button = document.querySelector('[data-layer="ownership"]');

    ownership_button.addEventListener('click', () => {
      frontend_ui_map_galaxy_state.layers.ownership =
        !frontend_ui_map_galaxy_state.layers.ownership;

      ownership_button.classList.toggle(
        'etoiles-map-layer-button-active',
        frontend_ui_map_galaxy_state.layers.ownership
      );

      frontend_ui_map_galaxy_render_systems(map);
    });
}

function frontend_ui_map_galaxy_get_habitability_status(system) {
  if (frontend_ui_map_galaxy_is_system_habitable(system)) {
    return 'green';
  }

  if (frontend_ui_map_galaxy_is_system_terraformable(system)) {
    return 'yellow';
  }

  return 'red';
}

function frontend_ui_map_galaxy_is_system_habitable(system) {
  return (
    system.gravity >= system.grav_min &&
    system.gravity <= system.grav_max &&
    system.temperature >= system.temp_min &&
    system.temperature <= system.temp_max &&
    system.radiation >= system.rad_min &&
    system.radiation <= system.rad_max
  );
}

function frontend_ui_map_galaxy_is_system_terraformable(system) {
  const terraforming_capacity = 0;

  return (
    frontend_ui_map_galaxy_distance_to_range(system.gravity, system.grav_min, system.grav_max) <= terraforming_capacity &&
    frontend_ui_map_galaxy_distance_to_range(system.temperature, system.temp_min, system.temp_max) <= terraforming_capacity &&
    frontend_ui_map_galaxy_distance_to_range(system.radiation, system.rad_min, system.rad_max) <= terraforming_capacity
  );
}

function frontend_ui_map_galaxy_distance_to_range(value, min, max) {
  if (value < min) return min - value;
  if (value > max) return value - max;
  return 0;
}

function frontend_ui_map_galaxy_bind_drag(viewport) {
  let is_dragging = false;
  let drag_start_x = 0;
  let drag_start_y = 0;
  let scroll_start_left = 0;
  let scroll_start_top = 0;

  viewport.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;

    is_dragging = true;
    drag_start_x = event.clientX;
    drag_start_y = event.clientY;
    scroll_start_left = viewport.scrollLeft;
    scroll_start_top = viewport.scrollTop;

    viewport.classList.add('etoiles-map-viewport-dragging');
  });

  window.addEventListener('mousemove', (event) => {
    if (!is_dragging) return;

    viewport.scrollLeft = scroll_start_left - (event.clientX - drag_start_x);
    viewport.scrollTop = scroll_start_top - (event.clientY - drag_start_y);
  });

  window.addEventListener('mouseup', () => {
    is_dragging = false;
    viewport.classList.remove('etoiles-map-viewport-dragging');
  });
}

function frontend_ui_map_galaxy_render_orbiting_ships(map) {
  const orbiting_system_ids = new Set(
    frontend_ui_map_galaxy_state.ships
      .filter((ship) => ship.orbiting_system_id)
      .map((ship) => ship.orbiting_system_id)
  );

  orbiting_system_ids.forEach((system_id) => {
    const system = frontend_ui_map_galaxy_state.systems.find(
      (candidate_system) => candidate_system.id === system_id
    );

    if (!system) return;

    const x = system.x * frontend_ui_map_galaxy_state.zoom;
    const y = system.y * frontend_ui_map_galaxy_state.zoom;

    const orbit_element = document.createElement('div');
    orbit_element.className = 'etoiles-orbiting-ship-marker';
    orbit_element.style.left = `${x}px`;
    orbit_element.style.top = `${y}px`;

    const dot_element = document.createElement('div');
    dot_element.className = 'etoiles-orbiting-ship-marker-dot';

    orbit_element.appendChild(dot_element);
    map.appendChild(orbit_element);
  });
}

function frontend_ui_map_galaxy_select_objects_at_system(system_id) {
  const system = frontend_ui_map_galaxy_state.systems.find(
    (candidate_system) => candidate_system.id === system_id
  );

  if (!system) return;

  frontend_ui_map_galaxy_render_system_selection_panel(system);
}

function frontend_ui_map_galaxy_render_system_selection(content, system) {
  if (!system.is_known) {
    content.innerHTML = `
      <h2>${frontend_ui_map_galaxy_escape_html(system.name)}</h2>
      <p>Position connue.</p>
      <p>Aucune donnée détaillée disponible.</p>
    `;
    return;
  }

  content.innerHTML = `
    <h2>${frontend_ui_map_galaxy_escape_html(system.name)} Summary</h2>

    <div class="etoiles-system-summary-header">
      <span>Value: ${frontend_ui_map_galaxy_get_habitability_value(system)}%</span>
      <span>Population: ${frontend_ui_map_galaxy_format_number(system.population)}</span>
    </div>

    <div class="etoiles-system-summary-report">
      ${system.is_current ? 'Report is current' : `Last report: turn ${system.last_seen_turn}`}
    </div>

    <div class="etoiles-system-bars">
      <div class="etoiles-system-bars-group">
        ${frontend_ui_map_galaxy_render_habitability_bar({
          label: 'Gravity',
          unit: 'g',
          value: system.gravity,
          min_world: 0,
          max_world: 2,
          hab_min: system.grav_min,
          hab_max: system.grav_max,
          class_name: 'gravity'
        })}

        ${frontend_ui_map_galaxy_render_habitability_bar({
          label: 'Temperature',
          unit: '°C',
          value: system.temperature,
          min_world: -100,
          max_world: 100,
          hab_min: system.temp_min,
          hab_max: system.temp_max,
          class_name: 'temperature'
        })}

        ${frontend_ui_map_galaxy_render_habitability_bar({
          label: 'Radiation',
          unit: 'mR',
          value: system.radiation,
          min_world: 0,
          max_world: 100,
          hab_min: system.rad_min,
          hab_max: system.rad_max,
          class_name: 'radiation'
        })}
      </div>

      <div class="etoiles-system-bars-group">
        ${frontend_ui_map_galaxy_render_resource_bar('Ironium', system.mineral_1, 'ironium')}
        ${frontend_ui_map_galaxy_render_resource_bar('Boranium', system.mineral_2, 'boranium')}
        ${frontend_ui_map_galaxy_render_resource_bar('Germanium', system.mineral_3, 'germanium')}

        <div class="etoiles-resource-scale-row">
          <div></div>
          <div class="etoiles-resource-scale">
            <span>0</span>
            <span>1000</span>
            <span>2000</span>
            <span>3000</span>
            <span>4000</span>
            <span>5000 kT</span>
          </div>
          <div></div>
        </div>
      </div>
      
    </div>
  `;
}

function frontend_ui_map_galaxy_render_system_selection_panel(system) {
  const content = document.querySelector('#etoiles-selection-content');

  if (!content) return;

  frontend_ui_map_galaxy_render_system_selection(content, system);
}

function frontend_ui_map_galaxy_format_number(value) {
  return new Intl.NumberFormat('fr-FR').format(value || 0);
}

function frontend_ui_map_galaxy_escape_html(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function frontend_ui_map_galaxy_render_habitability_bar(config) {
  const hab_left = frontend_ui_map_galaxy_percent(config.hab_min, config.min_world, config.max_world);
  const hab_width = frontend_ui_map_galaxy_percent(config.hab_max, config.min_world, config.max_world) - hab_left;
  const value_left = frontend_ui_map_galaxy_percent(config.value, config.min_world, config.max_world);
  const center_left = frontend_ui_map_galaxy_percent((config.hab_min + config.hab_max) / 2, config.min_world, config.max_world);

  return `
    <div class="etoiles-hab-row">
      <div class="etoiles-hab-label">${config.label}</div>

      <div class="etoiles-hab-bar">
        <div class="etoiles-hab-zone etoiles-hab-${config.class_name}"
          style="left:${hab_left}%;width:${hab_width}%"></div>

        <div class="etoiles-hab-center"
          style="left:${center_left}%">+</div>

        <div class="etoiles-hab-value"
          style="left:${value_left}%"></div>
      </div>

      <div class="etoiles-hab-number">${config.value}${config.unit}</div>
    </div>
  `;
}

function frontend_ui_map_galaxy_render_resource_bar(label, concentration, class_name) {
  const stock = 0;

  const stock_percent = frontend_ui_map_galaxy_percent(stock, 0, 5000);
  const concentration_percent = frontend_ui_map_galaxy_percent(concentration, 0, 100);

  return `
    <div class="etoiles-resource-row">
      <div class="etoiles-resource-label etoiles-resource-${class_name}">
        ${label}
      </div>

      <div class="etoiles-resource-bar">
        <div class="etoiles-resource-stock etoiles-resource-${class_name}"
          style="width:${stock_percent}%"></div>

        <div class="etoiles-resource-concentration etoiles-resource-${class_name}"
          style="left:${concentration_percent}%"></div>
      </div>

      <div class="etoiles-resource-value"></div>
    </div>
  `;
}

function frontend_ui_map_galaxy_percent(value, min, max) {
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
}

function frontend_ui_map_galaxy_get_habitability_value(system) {
  if (!frontend_ui_map_galaxy_is_system_habitable(system)) {
    return 0;
  }

  return 100;
}