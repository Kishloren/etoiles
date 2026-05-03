import pool from '../backend.db.client.js';

export async function backend_ship_repository_find_by_game_id(game_id) {
  const result = await pool.query(
    `SELECT *
     FROM ships
     WHERE game_id = $1`,
    [game_id]
  );

  return result.rows;
}