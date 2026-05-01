import express from 'express';
import pool from '../../db/backend.db.client.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'OK',
      db: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'DB ERROR' });
  }
});

export default router;