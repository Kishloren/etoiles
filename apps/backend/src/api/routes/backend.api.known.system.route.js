import express from 'express';

import {
  backend_game_player_known_object_repository_find_known_systems
} from '../../db/repositories/backend.game.player.known.object.repository.js';

const router = express.Router();

router.get('/games/:game_id/players/:player_id/systems', async (req, res) => {
  try {
    const systems =
      await backend_game_player_known_object_repository_find_known_systems(
        req.params.game_id,
        req.params.player_id
      );

    res.json(systems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'KNOWN_SYSTEM_FETCH_FAILED' });
  }
});

export default router;