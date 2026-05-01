import {
  frontend_api_client_fetch_systems
} from '../../api/frontend.api.client.js';

const frontend_ui_map_galaxy_state = {
  galaxy_width: 2000,
  galaxy_height: 2000,
  zoom: 1,
  min_zoom: 1,
  max_zoom: 6
};
const FRONTEND_UI_MAP_SCROLLBAR_WIDTH = 17;
const FRONTEND_UI_MAP_VIEWPORT_PADDING = 32; // 16px * 2

export function frontend_ui_map_galaxy_init() {
  const viewport = document.querySelector('.etoiles-map-viewport');
  const map = document.querySelector('#etoiles-galaxy-map');

  frontend_ui_map_galaxy_load_systems(map);
    frontend_ui_map_galaxy_set_min_zoom(viewport, map);
    frontend_ui_map_galaxy_state.zoom = frontend_ui_map_galaxy_state.min_zoom;
    frontend_ui_map_galaxy_apply_zoom(map);

  viewport.addEventListener('wheel', (event) => {
    event.preventDefault();

    const zoom_delta = event.deltaY < 0 ? 1.1 : 0.9;

    const next_zoom = Math.max(
      frontend_ui_map_galaxy_state.min_zoom,
      Math.min(
        frontend_ui_map_galaxy_state.max_zoom,
        frontend_ui_map_galaxy_state.zoom * zoom_delta
      )
    );

    frontend_ui_map_galaxy_state.zoom = next_zoom;
    frontend_ui_map_galaxy_apply_zoom(map);
  }, { passive: false });

  frontend_ui_map_galaxy_bind_drag(viewport);

    const resize_observer = new ResizeObserver(() => {
    frontend_ui_map_galaxy_refresh_zoom_bounds(viewport, map);
    });

    resize_observer.observe(viewport);
}

function frontend_ui_map_galaxy_set_min_zoom(viewport, map) {
  const viewport_width = viewport.clientWidth;

  const effective_width =
    viewport_width
    - FRONTEND_UI_MAP_SCROLLBAR_WIDTH
    - FRONTEND_UI_MAP_VIEWPORT_PADDING;

  frontend_ui_map_galaxy_state.min_zoom =
    effective_width / frontend_ui_map_galaxy_state.galaxy_width;

  map.style.width = `${frontend_ui_map_galaxy_state.galaxy_width}px`;
  map.style.height = `${frontend_ui_map_galaxy_state.galaxy_height}px`;
}

function frontend_ui_map_galaxy_apply_zoom(map) {
  const inner = document.querySelector('#etoiles-map-inner');

  frontend_ui_map_galaxy_state.zoom = Math.max(
    frontend_ui_map_galaxy_state.min_zoom,
    Math.min(frontend_ui_map_galaxy_state.max_zoom, frontend_ui_map_galaxy_state.zoom)
  );

  const scaled_width =
    frontend_ui_map_galaxy_state.galaxy_width *
    frontend_ui_map_galaxy_state.zoom;

  const scaled_height =
    frontend_ui_map_galaxy_state.galaxy_height *
    frontend_ui_map_galaxy_state.zoom;

  inner.style.width = `${scaled_width}px`;
  inner.style.height = `${scaled_height}px`;

  map.style.transform = `scale(${frontend_ui_map_galaxy_state.zoom})`;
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

    const dx = event.clientX - drag_start_x;
    const dy = event.clientY - drag_start_y;

    viewport.scrollLeft = scroll_start_left - dx;
    viewport.scrollTop = scroll_start_top - dy;
  });

  window.addEventListener('mouseup', () => {
    is_dragging = false;
    viewport.classList.remove('etoiles-map-viewport-dragging');
  });
}

function frontend_ui_map_galaxy_refresh_zoom_bounds(viewport, map) {
  const previous_min_zoom = frontend_ui_map_galaxy_state.min_zoom;

  frontend_ui_map_galaxy_set_min_zoom(viewport, map);

  if (frontend_ui_map_galaxy_state.zoom < frontend_ui_map_galaxy_state.min_zoom) {
    frontend_ui_map_galaxy_state.zoom = frontend_ui_map_galaxy_state.min_zoom;
  }

  if (frontend_ui_map_galaxy_state.zoom > frontend_ui_map_galaxy_state.max_zoom) {
    frontend_ui_map_galaxy_state.zoom = frontend_ui_map_galaxy_state.max_zoom;
  }

  frontend_ui_map_galaxy_apply_zoom(map);
}

async function frontend_ui_map_galaxy_load_systems(map) {
  const game_id = 'e9545ca2-9221-4bf5-b464-e743f8b8c77c'; // temporaire

  const systems = await frontend_api_client_fetch_systems(game_id);

  systems.forEach(system => {
    const el = document.createElement('div');

    el.className = 'etoiles-system';
    el.title = system.name;

    el.style.left = `${system.x}px`;
    el.style.top = `${system.y}px`;

    map.appendChild(el);
  });
}