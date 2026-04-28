import app from "./src/backend.app.js";
import { PORT } from "./src/config/backend.config.server.js";

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});