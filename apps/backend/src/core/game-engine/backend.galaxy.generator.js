

function backend_galaxy_generator_random_normal() {
  let u = 0;
  let v = 0;

  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();

  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function backend_galaxy_generator_random_clamped(min, max) {
  const mean = (min + max) / 2;
  const sigma = (max - min) / 6;

  const value = mean + backend_galaxy_generator_random_normal() * sigma;

  return Math.max(min, Math.min(max, value));
}

export function backend_galaxy_generator_create_systems(game_id, options = {}) {
  const system_count = options.system_count || 100;
  const galaxy_width = options.galaxy_width || 1000;
  const galaxy_height = options.galaxy_height || 1000;

  const systems = [];

  const margin_ratio = 0.05;

    const x_min = galaxy_width * margin_ratio;
    const x_max = galaxy_width * (1 - margin_ratio);

    const y_min = galaxy_height * margin_ratio;
    const y_max = galaxy_height * (1 - margin_ratio);

  for (let i = 0; i < system_count; i++) {
    systems.push({
      game_id,
      name: `Système ${i + 1}`,
        x: x_min + Math.random() * (x_max - x_min),
        y: y_min + Math.random() * (y_max - y_min),

      gravity: backend_galaxy_generator_random_clamped(0, 2),
      temperature: backend_galaxy_generator_random_clamped(-100, 100),
      radiation: backend_galaxy_generator_random_clamped(0, 100),

      mineral_1: backend_galaxy_generator_random_clamped(0, 100),
      mineral_2: backend_galaxy_generator_random_clamped(0, 100),
      mineral_3: backend_galaxy_generator_random_clamped(0, 100)
    });
  }

  return systems;
}