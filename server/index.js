import express from "express";
import cors from "cors";
import helmet from "helmet";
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

    app.use(cors());
    app.use(helmet());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use("/api/v1", router);

    app.get("/", (req, res) => {
      res.json({ message: "Welcome to bugtracker API" });
    });

    app.listen(env.PORT, () => {
      log("info", `Server is running on port ${env.PORT}`);
    });
  } catch (error) {
    log("error", `Error starting server: ${error.message}`);
  }
}

void startServer();
