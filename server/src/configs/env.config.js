import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || "*",
  APP_URL: process.env.APP_URL || "http://localhost:3000",
  ADMIN_NAME: process.env.ADMIN_NAME || "Admin User",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || "admin@bugtracker.com",
  ADMIN_PASS: process.env.ADMIN_PASS || "Admin123",
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: process.env.DB_PORT || 5432,
  DB_USER: process.env.DB_USER || "test",
  DB_PASS: process.env.DB_PASSWORD || "test",
  DB_NAME: process.env.DB_NAME || "test",
  JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h",
};
