import pool from '../backend.db.client.js';

export async function backend_system_repository_create_many_with_client(client, systems) {
  const created_systems = [];

  for (const system of systems) {
    const result = await client.query(
      `INSERT INTO systems (
        game_id, name,
        x, y,
        gravity, temperature, radiation,
        mineral_1, mineral_2, mineral_3
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *`,
      [
        system.game_id,
        system.name,
        system.x,
        system.y,
        system.gravity,
        system.temperature,
        system.radiation,
        system.mineral_1,
        system.mineral_2,
        system.mineral_3
      ]
    );

    created_systems.push(result.rows[0]);
  }

  return created_systems;
}

export async function backend_system_repository_find_by_game_id(game_id) {
  const result = await pool.query(
    `SELECT * FROM systems WHERE game_id = $1`,
    [game_id]
  );

  return result.rows;
}