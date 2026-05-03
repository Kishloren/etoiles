import express from 'express';

import {
  backend_ship_repository_find_by_game_id
} from '../../db/repositories/backend.ship.repository.js';

const router = express.Router();

router.get('/game/:game_id', async (req, res) => {
  try {
    const ships = await backend_ship_repository_find_by_game_id(req.params.game_id);
    res.json(ships);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'SHIP_FETCH_FAILED' });
  }
});

export default router;