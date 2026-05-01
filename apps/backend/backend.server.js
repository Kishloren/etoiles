import dotenv from "dotenv";
dotenv.config();

import app from './src/backend.app.js';

const PORT = process.env.PORT || 9370;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});