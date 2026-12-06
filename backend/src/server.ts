import app from "./app";
import { env } from "./config/env";

app.listen(env.PORT, () => {
  console.log("Campus semantic match backend is running on port " + env.PORT);
});
