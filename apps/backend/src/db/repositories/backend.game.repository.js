import pool from '../backend.db.client.js';

export async function backend_game_repository_create(name) {
  const result = await pool.query(
    `INSERT INTO games (name) VALUES ($1) RETURNING *`,
    [name]
  );

  return result.rows[0];
}

export async function backend_game_repository_find_by_id(id) {
  if (!id || typeof id !== 'string') {
    throw new Error('INVALID_ID');
    }
  const result = await pool.query(
    `SELECT * FROM games WHERE id = $1`,
    [id]
  );

  return result.rows[0];
}