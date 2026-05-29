import { Router } from "express";
import { getProfileByEmail } from "../controllers/user.controller.js";

const userRoute = Router();

userRoute.get("/:email", getProfileByEmail);

export default userRoute;
