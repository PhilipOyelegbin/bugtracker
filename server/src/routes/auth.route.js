import { Router } from "express";
import {
  forgotPassword,
  loginUser,
  resetPassword,
} from "../controllers/auth.controller.js";

const authRoute = Router();

authRoute.post("/login", loginUser);
authRoute.post("/forgot-password", forgotPassword);
authRoute.post("/reset-password", resetPassword);

export default authRoute;
