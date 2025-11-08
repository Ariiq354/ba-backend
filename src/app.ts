import createApp from "@/lib/create-app";
import athar from "@/routes/athar/athar.index";
import configureOpenAPI from "./lib/configure-open-api";

const app = createApp();

const routes = [
  athar,
];

configureOpenAPI(app);
routes.forEach((route) => {
  app.route("/api/v1", route);
});

export default app;
