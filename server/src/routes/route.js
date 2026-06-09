import { Router } from "express";
import departmentRouter from "./department.route.js";
import userRoute from "./user.route.js";
import authRoute from "./auth.route.js";
import ticketRouter from "./ticket.route.js";
import responseRouter from "./response.route.js";
import rbacRouter from "./rbac.route.js";
import analysisRouter from "./analysis.route.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: API health check endpoint
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check API health
 *     description: Returns the health status of the API, including uptime and timestamp.
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: boolean
 *                   example: true
 *                 uptime:
 *                   type: number
 *                   example: 12345.67
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-01T00:00:00Z"
 *       500:
 *         description: Internal server error
 */
router.get("/health", (req, res) => {
  res.json({
    status: true,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

router.use("/auth", authRoute);
router.use("/rbac", rbacRouter);
router.use("/departments", departmentRouter);
router.use("/users", userRoute);
router.use("/tickets", ticketRouter);
router.use("/responses", responseRouter);
router.use("/analysis", analysisRouter);

export default router;
