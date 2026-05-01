import express from 'express';
import {
  backend_player_repository_create
} from '../../db/repositories/backend.player.repository.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const player = await backend_player_repository_create(req.body);

    res.json(player);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'PLAYER_CREATION_FAILED' });
  }
});

export default router;