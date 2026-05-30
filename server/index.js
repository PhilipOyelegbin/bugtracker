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

async function startServer() {
  try {
    await connectDB();
    await seed();
    const app = express();
    const corsOptions = {
      origin: env.ALLOWED_ORIGINS.split(","),
      methods: "GET,POST,PUT,DELETE,OPTIONS",
      allowedHeaders: "Content-Type,Authorization",
    };

    app.use(cors(corsOptions));
    app.use(helmet());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use("/api/v1", router);
    app.use(
      "/swagger/index.html",
      swaggerUi.serve,
      swaggerUi.setup(swaggerSpec, swaggerUiOptions),
    );

    app.get("/", (req, res) => {
      res.json({ message: "Welcome to Operyn API" });
    });

    app.listen(env.PORT, () => {
      log("info", `Server is running on port ${env.PORT}`);
    });
  } catch (error) {
    log("error", `Error starting server: ${error.message}`);
  }
}

void startServer();
