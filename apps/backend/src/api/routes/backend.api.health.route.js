import { Router } from "express";
import { query } from "../../db/backend.db.client.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const result = await query("SELECT NOW()");
    res.json({
      status: "ok",
      dbTime: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Database connection failed"
    });
  }
});

export default router;