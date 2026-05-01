import express from 'express';
import {
  backend_system_repository_find_by_game_id
} from '../../db/repositories/backend.system.repository.js';

const router = express.Router();

router.get('/game/:game_id', async (req, res) => {
  try {
    const systems = await backend_system_repository_find_by_game_id(
      req.params.game_id
    );

    res.json(systems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'SYSTEM_FETCH_FAILED' });
  }
});

export default router;