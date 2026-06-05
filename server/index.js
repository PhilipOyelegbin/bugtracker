import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec, swaggerUiOptions } from "./src/configs/swagger.config.js";
import { env } from "./src/configs/env.config.js";
import router from "./src/routes/route.js";
import { connectDB } from "./src/configs/db.config.js";
import seed from "./src/seed/seed.js";
import log from "./src/helpers/log.js";
import errorHandler from "./src/middleware/error.middleware.js";
import { notificationTask } from "./src/helpers/cron.js";

async function startServer() {
  try {
    await connectDB();
    await seed();
    await notificationTask.start();
    const app = express();
    const corsOptions = {
      origin: env.ALLOWED_ORIGINS.split(","),
      methods: "GET,POST,PUT,DELETE,OPTIONS",
      allowedHeaders: "Content-Type,Authorization",
    };

    app.use(cors(corsOptions));
    app.use(
      helmet({
        contentSecurityPolicy: {
          directives: {
            ...helmet.contentSecurityPolicy.getDefaultDirectives(),
            "img-src": ["'self'", "data:", "validator.swagger.io"],
            "script-src": [
              "'self'",
              "'unsafe-inline'",
              "https://cloudflare.com",
            ],
            "style-src": [
              "'self'",
              "'unsafe-inline'",
              "https://cloudflare.com",
            ],
          },
        },
        crossOriginEmbedderPolicy: false, // Prevents blocking local Swagger worker scripts
        crossOriginResourcePolicy: { policy: "cross-origin" },
      }),
    );
    app.use(express.json());

    app.use(
      "/swagger-docs",
      swaggerUi.serve,
      swaggerUi.setup(swaggerSpec, swaggerUiOptions),
    );
    app.use("/api/v1", router);
    app.get("/", (req, res) => {
      res.json({ message: "Welcome to Operyn API" });
    });

    app.use(express.urlencoded({ extended: true }));
    app.use(errorHandler);

    app.listen(env.PORT, () => {
      log("info", `Server is running on port ${env.PORT}`);
    });
  } catch (error) {
    log("error", `Error starting server: ${error.message}`);
  }
}

void startServer();
