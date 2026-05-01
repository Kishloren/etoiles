import pool from '../backend.db.client.js';

export async function backend_player_repository_create(player) {
  const result = await pool.query(
    `INSERT INTO players (
      game_id, name,
      grav_min, grav_max,
      temp_min, temp_max,
      rad_min, rad_max
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING *`,
    [
      player.game_id,
      player.name,
      player.grav_min,
      player.grav_max,
      player.temp_min,
      player.temp_max,
      player.rad_min,
      player.rad_max
    ]
  );

  return result.rows[0];
}