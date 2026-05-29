import { Router } from "express";
import departmentRouter from "./department.route.js";
import userRoute from "./user.route.js";
import authRoute from "./auth.route.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({
    status: true,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

router.use("/departments", departmentRouter);
router.use("/auth", authRoute);
router.use("/users", userRoute);

export default router;
