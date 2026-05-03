import pool from '../backend.db.client.js';

export async function backend_player_repository_create(player) {
  const result = await pool.query(
    `INSERT INTO players (name)
     VALUES ($1)
     RETURNING *`,
    [player.name]
  );

  return result.rows[0];
}

export async function backend_player_repository_find_by_id(player_id) {
  const result = await pool.query(
    `SELECT *
     FROM players
     WHERE id = $1`,
    [player_id]
  );

  return result.rows[0];
}

export async function backend_player_repository_find_by_name(name) {
  const result = await pool.query(
    `SELECT *
     FROM players
     WHERE name = $1`,
    [name]
  );

  return result.rows[0];
}