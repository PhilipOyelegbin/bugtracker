import { createClient } from "redis";
import { env } from "./env.config.js";
import log from "../helpers/log.js";

const client = createClient({ url: env.REDIS_URL });

client.on("error", (err) =>
  log("error", `Redis client error: ${err.message || err}`),
);

async function connectClient() {
  try {
    await client.connect();
    log("info", "Connected to Redis successfully");
  } catch (err) {
    log("error", `Failed to connect to Redis: ${err.message || err}`);
    throw err;
  }
}

void connectClient();

export default client;
