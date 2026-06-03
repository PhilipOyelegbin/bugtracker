import jwt from "jsonwebtoken";
import { env } from "./env.config.js";

const secretKey = env.JWT_SECRET || "your_secret_key";
const expiresIn = env.JWT_EXPIRES_IN || "1h";

export const generateToken = (payload) => {
  return jwt.sign(payload, secretKey, { expiresIn });
};
