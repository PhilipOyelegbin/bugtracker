import jwt from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET || "your_secret_key";
const expiresIn = process.env.JWT_EXPIRES_IN || "1h";

export const generateToken = (payload) => {
  return jwt.sign(payload, secretKey, { expiresIn });
};
