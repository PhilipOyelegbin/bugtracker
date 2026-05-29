import { DataSource } from "typeorm";
import log from "../helpers/log.js";
import { env } from "./env.config.js";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.DB_HOST,
  port: Number(env.DB_PORT),
  username: env.DB_USER,
  password: env.DB_PASS,
  database: env.DB_NAME,
  synchronize: env.NODE_ENV === "development",
  logging: env.NODE_ENV === "development",
  entities: ["src/entities/*.entity.js"],
  subscribers: [],
  migrations: [],
});

export async function connectDB() {
  try {
    await AppDataSource.initialize();
    log("info", "Data Source has been initialized!");
  } catch (error) {
    log("error", error.message || "Error during Data Source initialization");
  }
}
