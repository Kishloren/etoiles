import pool from '../backend.db.client.js';

export async function backend_game_player_repository_create(game_player) {
  const result = await pool.query(
    `INSERT INTO games_players (
  game_id,
  player_id,
  race_name,
  color,
  grav_min,
  grav_max,
  temp_min,
  temp_max,
  rad_min,
  rad_max
)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
RETURNING *`,
[
  game_player.game_id,
  game_player.player_id,
  game_player.race_name,
  game_player.color,
  game_player.grav_min,
  game_player.grav_max,
  game_player.temp_min,
  game_player.temp_max,
  game_player.rad_min,
  game_player.rad_max
]
  );

  return result.rows[0];
}

export async function backend_game_player_repository_find_by_game_id(game_id) {
  const result = await pool.query(
    `SELECT
      gp.*,
      p.name AS player_name
     FROM games_players gp
     JOIN players p ON p.id = gp.player_id
     WHERE gp.game_id = $1`,
    [game_id]
  );

  return result.rows;
}

export async function backend_game_player_repository_find_by_game_id_and_player_id(
  game_id,
  player_id
) {
  const result = await pool.query(
    `SELECT
      gp.*,
      p.name AS player_name
     FROM games_players gp
     JOIN players p ON p.id = gp.player_id
     WHERE gp.game_id = $1
       AND gp.player_id = $2`,
    [game_id, player_id]
  );

  return result.rows[0];
}