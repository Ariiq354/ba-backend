import type { AppOpenAPI } from "./types";

import { Scalar } from "@scalar/hono-api-reference";
import packageJSON from "../../package.json";

export default function configureOpenAPI(app: AppOpenAPI) {
  app.doc31("/api/doc", {
    openapi: "3.1.0",
    info: {
      version: packageJSON.version,
      title: "Berkah Amanah API",
    },
  });

  app.get("/api/docs", Scalar({
    theme: "bluePlanet",
    defaultHttpClient: { targetKey: "js", clientKey: "fetch" },
    sources: [
      { url: "/api/doc", title: "Main" },
      { url: "/api/auth/open-api/generate-schema", title: "Auth" },
    ],
  }));
}
