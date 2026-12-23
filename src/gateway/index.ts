import app from "./app";
import { config } from "./config";
app.listen(config.port, () => {
  console.log(`[gateway] REST API running on http://localhost:${config.port}`);
});
