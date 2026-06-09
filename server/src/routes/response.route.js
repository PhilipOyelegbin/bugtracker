import { Router } from "express";
import verifyAuth from "../middleware/auth.middleware.js";
import validateSchema from "../middleware/validateSchema.middleware.js";
import { fileUpload } from "../helpers/fileUpload.js";
import {
  createResponse,
  getResponse,
} from "../controllers/response.controller.js";
import { createResponseDTO } from "../dtos/response.dto.js";

const responseRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Responses
 *   description: Response management endpoints
 */

/**
 * @swagger
 * /responses:
 *   post:
 *     summary: Create a new response
 *     description: Create a new response with the provided details.
 *     tags: [Responses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               response:
 *                 type: string
 *                 example: "Provide the snapshot of the error "
 *               ticketId:
 *                 type: string
 *                 example: "91493f9b-11bf-4e00-b628-2d188334a22e"
 *               note:
 *                 type: string
 *                 example: "A note by the support agent regarding the response"
 *               attachments:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Successful response creation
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
 *                   example: "Response created successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
responseRouter.post(
  "/",
  verifyAuth(),
  fileUpload.array("attachments", 5),
  validateSchema(createResponseDTO),
  createResponse,
);

/**
 * @swagger
 * /responses/{ticketId}:
 *   get:
 *     summary: Get all responses for a ticket
 *     description: Retrieve a list of all responses for a ticket based on the ticket ID.
 *     tags: [Responses]
 *     parameters:
 *       - in: path
 *         name: ticketId
 *         schema:
 *           type: string
 *         description: The ticket id for the responses
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful responses retrieval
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
 *                   example: "Responses retrieved successfully"
 *                 result:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
responseRouter.get("/:ticketId", verifyAuth(), getResponse);

export default responseRouter;
