import jwt from "jsonwebtoken";
import { env } from "../config/env.config.js";

const verifyAuth = () => {
  return (req, res, next) => {
    // verify jwt token
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: no token provided" });
    }

    try {
      const decoded = jwt.verify(token, env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Unauthorized: invalid token" });
    }
  };
};

export default verifyAuth;
