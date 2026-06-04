import jwt from "jsonwebtoken";
import { env } from "../configs/env.config.js";
import client from "../configs/redis.config.js";

const verifyAuth = () => {
  return async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ status: false, message: "Unauthorized: no token provided" });
    }

    try {
      const isBlacklisted = await client.get(`blacklist:${token}`);
      if (isBlacklisted) {
        return res
          .status(401)
          .json({ status: false, message: "Unauthorized: token is revoked." });
      }
      const decoded = jwt.verify(token, env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        status: false,
        message: error?.message || "Unauthorized: invalid token",
      });
    }
  };
};

export default verifyAuth;
