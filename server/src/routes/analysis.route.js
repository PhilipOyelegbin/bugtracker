import { Router } from "express";
import { getTicketVolume } from "../controllers/analysis.controller.js";

const analysisRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Analysis
 *   description: Analysis endpoints for ticket metrics
 */

/**
 * @swagger
 * /analysis/ticket-volume:
 *   get:
 *     summary: Get ticket volume
 *     description: Returns the volume of tickets within a specified date range.
 *     tags: [Analysis]
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *       - in: query
 *         name: departmentId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ticket volume data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Ticket volume retrieved successfully"
 *                 result:
 *                   type: number
 *                   example: 10
 *       500:
 *         description: Internal server error
 */
analysisRouter.get("/ticket-volume", getTicketVolume);

export default analysisRouter;
