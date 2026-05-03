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
    `SELECT
      s.*,
      so.player_id AS owner_player_id,
      gp.color AS owner_color,
      p.name AS owner_name
    FROM systems s
    LEFT JOIN system_ownership so
      ON so.system_id = s.id
    LEFT JOIN games_players gp
      ON gp.game_id = s.game_id
     AND gp.player_id = so.player_id
    LEFT JOIN players p
      ON p.id = so.player_id
    WHERE s.game_id = $1`,
    [game_id]
  );

  return result.rows;
}