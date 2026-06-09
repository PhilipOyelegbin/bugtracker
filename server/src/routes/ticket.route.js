import { Router } from "express";
import {
  assignTicket,
  createTicket,
  deleteTicket,
  getAllTickets,
  getMyTickets,
  getTicketById,
  unassignTicket,
  updateTicket,
} from "../controllers/ticket.controller.js";
import verifyAuth from "../middleware/auth.middleware.js";
import accessControl from "../middleware/accessControl.middleware.js";
import validateSchema from "../middleware/validateSchema.middleware.js";
import {
  assignTicketDTO,
  createTicketDTO,
  updateTicketDTO,
} from "../dtos/ticket.dto.js";
import { fileUpload } from "../helpers/fileUpload.js";

const ticketRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Ticket management endpoints
 */

/**
 * @swagger
 * /tickets:
 *   post:
 *     summary: Create a new ticket
 *     description: Create a new ticket with the provided details.
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Login page error"
 *               description:
 *                 type: string
 *                 example: "Users cannot log in using their credentials"
 *               departmentId:
 *                 type: string
 *                 example: "department-id-123"
 *               priority:
 *                 type: enum
 *                 enum: [LOW, MEDIUM, HIGH]
 *                 example: "LOW"
 *               attachments:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Successful ticket creation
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
 *                   example: "Ticket created successfully"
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
ticketRouter.post(
  "/",
  verifyAuth(),
  accessControl(["ticket.create"]),
  fileUpload.array("attachments", 5),
  validateSchema(createTicketDTO),
  createTicket,
);

/**
 * @swagger
 * /tickets:
 *   get:
 *     summary: Get all tickets
 *     description: Retrieve a list of all paginated tickets.
 *     tags: [Tickets]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: The page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: The number of tickets to return per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [OPEN, IN_PROGRESS, AWAITING_USER_FEEDBACK, ON_HOLD, ESCALATED, ANSWERED, RESOLVED, CLOSED]
 *         description: Filter tickets by status
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [LOW, MEDIUM, HIGH]
 *         description: Filter tickets by priority
 *       - in: query
 *         name: ticketId
 *         schema:
 *           type: string
 *         description: Filter tickets by ticket ID
 *       - in: query
 *         name: departmentId
 *         schema:
 *           type: string
 *         description: Filter tickets by department ID
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Filter tickets by title (partial match)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful ticket retrieval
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
 *                   example: "Ticket retrieved successfully"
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
ticketRouter.get(
  "/",
  verifyAuth(),
  accessControl(["ticket.read"]),
  getAllTickets,
);

/**
 * @swagger
 * /tickets/me:
 *   get:
 *     summary: Get tickets for the current user
 *     description: Retrieve all tickets created by or assigned to the current user.
 *     tags: [Tickets]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: The page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: The number of tickets to return per page
 *       - in: query
 *         name: assigned
 *         schema:
 *           type: boolean
 *           default: true
 *         description: Filter tickets assigned to me
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful ticket retrieval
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
 *                   example: "Ticket retrieved successfully"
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
ticketRouter.get(
  "/me",
  verifyAuth(),
  accessControl(["ticket.read"]),
  getMyTickets,
);

/**
 * @swagger
 * /tickets/{id}:
 *   get:
 *     summary: Get ticket by ID
 *     description: Retrieve a ticket by its ID.
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the ticket to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful ticket retrieval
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
 *                   example: "Ticket retrieved successfully"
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
ticketRouter.get("/:id", verifyAuth(), getTicketById);

/**
 * @swagger
 * /tickets/update/{id}:
 *   patch:
 *     summary: Update an existing ticket
 *     description: Update an existing ticket with the provided details. Only user with "ticket.update" permission can update ticket.
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the ticket to update
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Login page error"
 *               description:
 *                 type: string
 *                 example: "Users cannot log in using their credentials"
 *               departmentId:
 *                 type: string
 *                 example: "department-id-123"
 *               priority:
 *                 type: enum
 *                 enum: [LOW, MEDIUM, HIGH]
 *                 example: "LOW"
 *               status:
 *                 type: enum
 *                 enum: [OPEN, IN_PROGRESS, AWAITING_USER_FEEDBACK, USER_REPLY, ON_HOLD, ESCALATED, ANSWERED, RESOLVED, CLOSED]
 *                 example: "OPEN"
 *     responses:
 *       200:
 *         description: Successful ticket update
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
 *                   example: "Ticket updated successfully"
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
ticketRouter.patch(
  "/update/:id",
  verifyAuth(),
  accessControl(["ticket.update"]),
  validateSchema(updateTicketDTO),
  updateTicket,
);

/**
 * @swagger
 * /tickets/assign/{id}:
 *   patch:
 *     summary: Assign a ticket to a user
 *     description: Assign an existing ticket to a user. Only user with "ticket.assign" permission can assign tickets.
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the ticket to assign
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               assigneeId:
 *                 type: string
 *                 example: "assignee-id-123"
 *     responses:
 *       200:
 *         description: Successful ticket assignment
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
 *                   example: "Ticket assigned successfully"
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
ticketRouter.patch(
  "/assign/:id",
  verifyAuth(),
  accessControl(["ticket.assign"]),
  validateSchema(assignTicketDTO),
  assignTicket,
);

/**
 * @swagger
 * /tickets/unassign/{id}:
 *   patch:
 *     summary: Unassign a ticket from a user
 *     description: Unassign an existing ticket from a user. Only users with "ticket.assign" permission can unassign tickets.
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the ticket to unassign
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful ticket unassignment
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
 *                   example: "Ticket unassigned successfully"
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
ticketRouter.patch(
  "/unassign/:id",
  verifyAuth(),
  accessControl(["ticket.assign"]),
  unassignTicket,
);

/**
 * @swagger
 * /tickets/{id}:
 *   delete:
 *     summary: Delete an existing ticket
 *     description: Delete an existing ticket with the provided details. Only user with "ticket.delete" permission can delete tickets.
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the ticket to delete
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful ticket deletion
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
 *                   example: "Ticket deleted successfully"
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
ticketRouter.delete(
  "/:id",
  verifyAuth(),
  accessControl(["ticket.delete"]),
  deleteTicket,
);

export default ticketRouter;
