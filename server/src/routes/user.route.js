import { Router } from "express";
import {
  createUser,
  getAllUsers,
  getProfile,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import verifyAuth from "../middleware/auth.middleware.js";
import accessControl from "../middleware/accessControl.middleware.js";
import { createUserDTO, updateUserDTO } from "../dtos/user.dto.js";
import validateSchema from "../middleware/validateSchema.middleware.js";

const userRoute = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     description: Create a new user with the provided details.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *               password:
 *                 type: string
 *                 example: "securepassword"
 *               roleId:
 *                 type: string
 *                 example: "hkj234h-234h-234h-234h"
 *               departmentId:
 *                 type: string
 *                 example: "hkj234h-234h-234h-234h"
 *     responses:
 *       201:
 *         description: Successful user creation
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
 *                   example: "User created successfully"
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
userRoute.post(
  "/",
  verifyAuth(),
  accessControl(["user.create"]),
  validateSchema(createUserDTO),
  createUser,
);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all users. Accessible by SUPPORT and ADMIN roles.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of all users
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
 *                   example: "Users retrieved successfully"
 *                 result:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
userRoute.get("/", verifyAuth(), getAllUsers);

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get user profile
 *     description: Retrieve the profile of the authenticated user.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of user profile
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
 *                   example: "User profile retrieved successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
userRoute.get("/me", verifyAuth(), getProfile);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     description: Retrieve a user by its ID. Accessible by SUPPORT and ADMIN roles.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of a user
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
 *                   example: "User retrieved successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
userRoute.get("/:id", verifyAuth(), accessControl(["user.read"]), getUserById);

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Update a user
 *     description: Update a user with the provided details. Accessible by ADMIN role only.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID to update
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *               password:
 *                 type: string
 *                 example: "securepassword"
 *               roleId:
 *                 type: string
 *                 example: "hkj234h-234h-234h-234h"
 *               departmentId:
 *                 type: string
 *                 example: "hkj234h-234h-234h-234h"
 *     responses:
 *       200:
 *         description: Successful user update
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
 *                   example: "User updated successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
userRoute.patch(
  "/:id",
  verifyAuth(),
  accessControl(["user.update"]),
  validateSchema(updateUserDTO),
  updateUser,
);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete a user
 *     description: Delete a user by its ID. Accessible by ADMIN role only.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user to delete
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful deletion of a user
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
 *                   example: "User deleted successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
userRoute.delete(
  "/:id",
  verifyAuth(),
  accessControl(["user.delete"]),
  deleteUser,
);

export default userRoute;
