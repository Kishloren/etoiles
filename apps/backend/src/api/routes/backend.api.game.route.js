import express from 'express';

import {
  backend_game_repository_find_by_id
} from '../../db/repositories/backend.game.repository.js';

import {
  backend_game_service_create_game_with_galaxy
} from '../../services/backend.game.service.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const result = await backend_game_service_create_game_with_galaxy(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'GAME_CREATION_FAILED' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const game = await backend_game_repository_find_by_id(req.params.id);

    if (!game) {
      return res.status(404).json({ error: 'GAME_NOT_FOUND' });
    }

    res.json(game);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'GAME_FETCH_FAILED' });
  }
});

export default router;