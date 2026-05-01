import pool from '../db/backend.db.client.js';

import { backend_galaxy_generator_create_systems } from '../core/game-engine/backend.galaxy.generator.js';
import { backend_system_repository_create_many_with_client } from '../db/repositories/backend.system.repository.js';

export async function backend_game_service_create_game_with_galaxy(payload) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const game_result = await client.query(
      `INSERT INTO games (name)
       VALUES ($1)
       RETURNING *`,
      [payload.name]
    );

    const game = game_result.rows[0];

    const systems = backend_galaxy_generator_create_systems(game.id, {
      system_count: payload.system_count,
      galaxy_width: payload.galaxy_width,
      galaxy_height: payload.galaxy_height
    });

    const created_systems = await backend_system_repository_create_many_with_client(
      client,
      systems
    );

    await client.query('COMMIT');

    return {
      game,
      systems_count: created_systems.length
    };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}