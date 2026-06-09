import dotenv from "dotenv";

dotenv.config();

const env = {
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || "*",
  APP_URL: process.env.APP_URL,
  ADMIN_FNAME: process.env.ADMIN_FNAME,
  ADMIN_LNAME: process.env.ADMIN_LNAME,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL,
  ADMIN_PASS: process.env.ADMIN_PASS,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: Number(process.env.DB_PORT),
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASSWORD,
  DB_NAME: process.env.DB_NAME,
  REDIS_URL: process.env.REDIS_URL,
  REDIS_EXPIRES_IN: Number(process.env.REDIS_EXPIRES_IN) || 3600,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h",
  POSTMARK_API_KEY: process.env.POSTMARK_API_KEY,
  EMAIL: process.env.EMAIL || "Operyn <no-reply@operyn.com>",
  BUCKET_REGION: process.env.BUCKET_REGION,
  BUCKET_PRIVATE_ENDPOINT: process.env.BUCKET_PRIVATE_ENDPOINT,
  BUCKET_ACCESS_KEY: process.env.BUCKET_ACCESS_KEY,
  BUCKET_SECRET_KEY: process.env.BUCKET_SECRET_KEY,
  BUCKET_NAME: process.env.BUCKET_NAME,
  BUCKET_PUBLIC_ENDPOINT: process.env.BUCKET_PUBLIC_ENDPOINT,
  SLACK_WEBHOOK_URL: process.env.SLACK_WEBHOOK_URL,
  RABBITMQ_URL: process.env.RABBITMQ_URL,
};

export default env;
