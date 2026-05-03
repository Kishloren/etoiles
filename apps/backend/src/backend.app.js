import express from 'express';
import cors from 'cors';

import healthRoute from './api/routes/backend.api.health.route.js';
import gameRoute from './api/routes/backend.api.game.route.js';
import playerRoute from './api/routes/backend.api.player.route.js';
import systemRoute from './api/routes/backend.api.system.route.js';
import knownSystemRoute from './api/routes/backend.api.known.system.route.js';
import shipRoute from './api/routes/backend.api.ship.route.js';

const app = express();

app.use(cors({
  origin: [
    'http://127.0.0.1:5173',
    'http://localhost:5173'
  ]
}));

app.use(express.json());

app.use('/health', healthRoute);
app.use('/games', gameRoute);
app.use('/players', playerRoute);
app.use('/systems', systemRoute);
app.use('/known', knownSystemRoute);
app.use('/ships', shipRoute);

export default app;