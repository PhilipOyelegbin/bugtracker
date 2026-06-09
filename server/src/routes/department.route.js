import { Router } from "express";
import {
  createDepartment,
  deleteDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
} from "../controllers/department.controller.js";
import verifyAuth from "../middleware/auth.middleware.js";
import accessControl from "../middleware/accessControl.middleware.js";
import validateSchema from "../middleware/validateSchema.middleware.js";
import {
  createDepartmentDTO,
  updateDepartmentDTO,
} from "../dtos/department.dto.js";

const departmentRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management endpoints
 */

/**
 * @swagger
 * /departments:
 *   post:
 *     summary: Create a new department
 *     description: Create a new department with the provided details.
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "HR"
 *               description:
 *                 type: string
 *                 example: "Human Resources Department"
 *     responses:
 *       201:
 *         description: Successful department creation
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
 *                   example: "Department created successfully"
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
departmentRouter.post(
  "/",
  verifyAuth(),
  accessControl(["department.create"]),
  validateSchema(createDepartmentDTO),
  createDepartment,
);

/**
 * @swagger
 * /departments:
 *   get:
 *     summary: Get all departments
 *     description: Retrieve a list of all departments.
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of departments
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
 *                   example: "Departments retrieved successfully"
 *                 result:
 *                   type: object
 *                   properties:
 *                     departments:
 *                       type: string
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       500:
 *         description: Internal server error
 */
departmentRouter.get("/", verifyAuth(), getAllDepartments);

/**
 * @swagger
 * /departments/{id}:
 *   get:
 *     summary: Get department by ID
 *     description: Retrieve a department by its ID.
 *     tags: [Departments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the department to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of a department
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
 *                   example: "Department retrieved successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       500:
 *         description: Internal server error
 */
departmentRouter.get("/:id", verifyAuth(), getDepartmentById);

/**
 * @swagger
 * /departments/{id}:
 *   patch:
 *     summary: Update department information
 *     description: Update the information of an existing department.
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the department to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "HR"
 *               description:
 *                 type: string
 *                 example: "Human Resources Department"
 *     responses:
 *       200:
 *         description: Successful department update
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
 *                   example: "Department updated successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
departmentRouter.patch(
  "/:id",
  verifyAuth(),
  accessControl(["department.update"]),
  validateSchema(updateDepartmentDTO),
  updateDepartment,
);

/**
 * @swagger
 * /departments/{id}:
 *   delete:
 *     summary: Delete department
 *     description: Delete an existing department.
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the department to delete
 *     responses:
 *       200:
 *         description: Successful department deletion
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
 *                   example: "Department deleted successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
departmentRouter.delete(
  "/:id",
  verifyAuth(),
  accessControl(["department.delete"]),
  deleteDepartment,
);

export default departmentRouter;
