import type { AppBindings } from "./types";
import { OpenAPIHono } from "@hono/zod-openapi";
import { cors } from "hono/cors";
import { requestId } from "hono/request-id";
import env from "@/env";
import authMiddleware from "@/middlewares/auth";
import notFound from "@/middlewares/not-found";
import onError from "@/middlewares/on-error";
import { pinoLogger } from "@/middlewares/pino-logger";
import serveEmojiFavicon from "@/middlewares/serve-emoji-favicon";
import { auth } from "./auth";
import defaultHook from "./default-hook";

export function createRouter() {
  return new OpenAPIHono<AppBindings>({ strict: false, defaultHook });
}

export default function createApp() {
  const app = createRouter();
  app.notFound(notFound);
  app.onError(onError);
  app.use(serveEmojiFavicon("🔥"));
  app.use("/api/v1/*", authMiddleware);

  app.on(["POST", "GET"], "/api/auth/*", (c) => {
    return auth.handler(c.req.raw);
  });

  app.use(
    "/api/auth/*",
    cors({
      origin: env.BETTER_AUTH_URL,
      allowHeaders: ["Content-Type", "Authorization"],
      allowMethods: ["POST", "GET", "OPTIONS"],
      exposeHeaders: ["Content-Length"],
      maxAge: 600,
      credentials: true,
    }),
  );

  app.use(requestId({ generator: () => crypto.randomUUID() }));
  app.use(pinoLogger());
  return app;
}
