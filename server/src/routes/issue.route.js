import { Router } from "express";
import {
  assignIssue,
  createIssue,
  deleteIssue,
  getAllIssues,
  getIssueById,
  getMyIssues,
  unassignIssue,
  updateIssue,
} from "../controllers/issue.controller.js";
import verifyAuth from "../middleware/auth.middleware.js";
import accessControl from "../middleware/accessControl.middleware.js";
import validateSchema from "../middleware/validateSchema.middleware.js";
import {
  assignIssueDTO,
  createIssueDTO,
  updateIssueDTO,
} from "../dtos/issue.dto.js";
import { fileUpload } from "../helpers/fileUpload.js";

const issueRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Issues
 *   description: Issue management endpoints
 */

/**
 * @swagger
 * /issues:
 *   post:
 *     summary: Create a new issue
 *     description: Create a new issue with the provided details.
 *     tags: [Issues]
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
 *         description: Successful issue creation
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
 *                   example: "Issue created successfully"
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
issueRouter.post(
  "/",
  verifyAuth(),
  accessControl(["USER"]),
  fileUpload.array("attachments", 5),
  validateSchema(createIssueDTO),
  createIssue,
);

/**
 * @swagger
 * /issues:
 *   get:
 *     summary: Get all issues
 *     description: Retrieve a list of all paginated issues.
 *     tags: [Issues]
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
 *         description: The number of issues to return per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [OPEN, IN_PROGRESS, AWAITING_USER_FEEDBACK, ON_HOLD, ESCALATED, ANSWERED, RESOLVED, CLOSED]
 *         description: Filter issues by status
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [LOW, MEDIUM, HIGH]
 *         description: Filter issues by priority
 *       - in: query
 *         name: issueId
 *         schema:
 *           type: string
 *         description: Filter issues by issue ID
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Filter issues by title (partial match)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful issue retrieval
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
 *                   example: "Issue retrieved successfully"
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
issueRouter.get(
  "/",
  verifyAuth(),
  accessControl(["SUPPORT", "ADMIN"]),
  getAllIssues,
);

/**
 * @swagger
 * /issues/me:
 *   get:
 *     summary: Get issues for the current user
 *     description: Retrieve all issues assigned to the current user.
 *     tags: [Issues]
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
 *         description: The number of issues to return per page
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful issue retrieval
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
 *                   example: "Issue retrieved successfully"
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
issueRouter.get("/me", verifyAuth(), accessControl(["USER"]), getMyIssues);

/**
 * @swagger
 * /issues/{id}:
 *   get:
 *     summary: Get issue by ID
 *     description: Retrieve an issue by its ID.
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the issue to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful issue retrieval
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
 *                   example: "Issue retrieved successfully"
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
issueRouter.get("/:id", verifyAuth(), getIssueById);

/**
 * @swagger
 * /issues/update/{id}:
 *   patch:
 *     summary: Update an existing issue
 *     description: Update an existing issue with the provided details. Only support staff and admins can update issues.
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the issue to update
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
 *         description: Successful issue update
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
 *                   example: "Issue updated successfully"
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
issueRouter.patch(
  "/update/:id",
  verifyAuth(),
  accessControl(["SUPPORT", "ADMIN"]),
  validateSchema(updateIssueDTO),
  updateIssue,
);

/**
 * @swagger
 * /issues/assign/{id}:
 *   patch:
 *     summary: Assign an issue to a user
 *     description: Assign an existing issue to a user. Only support staff and admins can assign issues.
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the issue to assign
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               assignee:
 *                 type: string
 *                 example: "assignee_id_123"
 *     responses:
 *       200:
 *         description: Successful issue assignment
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
 *                   example: "Issue assigned successfully"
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
issueRouter.patch(
  "/assign/:id",
  verifyAuth(),
  accessControl(["SUPPORT", "ADMIN"]),
  validateSchema(assignIssueDTO),
  assignIssue,
);

/**
 * @swagger
 * /issues/unassign/{id}:
 *   patch:
 *     summary: Unassign an issue from a user
 *     description: Unassign an existing issue from a user. Only support staff and admins can unassign issues.
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the issue to unassign
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful issue unassignment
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
 *                   example: "Issue unassigned successfully"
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
issueRouter.patch(
  "/unassign/:id",
  verifyAuth(),
  accessControl(["SUPPORT", "ADMIN"]),
  unassignIssue,
);

/**
 * @swagger
 * /issues/{id}:
 *   delete:
 *     summary: Delete an existing issue
 *     description: Delete an existing issue with the provided details. Only admins can delete issues.
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the issue to delete
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful issue deletion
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
 *                   example: "Issue deleted successfully"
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
issueRouter.delete("/:id", verifyAuth(), accessControl(["ADMIN"]), deleteIssue);

export default issueRouter;
