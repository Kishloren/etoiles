import pool from '../backend.db.client.js';

export async function backend_game_player_known_object_repository_find_known_systems(game_id, player_id) {
  const result = await pool.query(
    `SELECT
      gpko.object_id,
      gpko.last_seen_turn,
      gpko.is_current,
      gpko.knowledge_state,
      gp.grav_min,
      gp.grav_max,
      gp.temp_min,
      gp.temp_max,
      gp.rad_min,
      gp.rad_max
    FROM games_players_known_objects gpko
    JOIN games_players gp
      ON gp.game_id = gpko.game_id
     AND gp.player_id = gpko.player_id
    WHERE gpko.game_id = $1
      AND gpko.player_id = $2
      AND gpko.object_type = 'system'`,
    [game_id, player_id]
  );

  return result.rows;
}