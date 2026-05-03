import pool from '../backend.db.client.js';

export async function backend_system_ownership_repository_create(ownership) {
  const result = await pool.query(
    `INSERT INTO system_ownership (
      system_id,
      player_id
    )
    VALUES ($1,$2)
    RETURNING *`,
    [
      ownership.system_id,
      ownership.player_id
    ]
  );

  return result.rows[0];
}