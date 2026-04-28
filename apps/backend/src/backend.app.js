import express from "express";
import healthRouter from "./api/routes/backend.api.health.route.js";
import dbHealthRouter from "./api/routes/backend.api.health.route.js";

const app = express();

app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/db/health", dbHealthRouter);

export default app;