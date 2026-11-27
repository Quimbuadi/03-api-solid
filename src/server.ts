import { app } from "@/app.js";
import { env } from "@/env";
import { appRoute } from "@/http/route.js"

appRoute(app);

app.listen({
  host: '0.0.0.0',
  port: env.PORT
}).then(() => {
  console.log('HTTP Server Running 🚀');
})