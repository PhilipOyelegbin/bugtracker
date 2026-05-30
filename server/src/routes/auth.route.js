import { Router } from "express";
import {
  forgotPassword,
  loginUser,
  resetPassword,
  logoutUser,
} from "../controllers/auth.controller.js";
import validateSchema from "../middleware/validateSchema.middleware.js";
import {
  forgotPasswordDTO,
  loginDTO,
  logoutDTO,
  resetPasswordDTO,
} from "../dtos/auth.dto.js";

const authRoute = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     description: Authenticate a user and return a JWT token.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john.doe@example.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Successful login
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
 *                   example: "Login successful"
 *                 result:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                       example: "reset_token_here"
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       401:
 *         description: Invalid credentials
 *       500:
 *         description: Internal server error
 *
 * /auth/forgot-password:
 *   post:
 *     summary: Send password reset email
 *     description: Send a password reset email to the user.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john.doe@example.com"
 *     responses:
 *       200:
 *         description: Successfully sent password reset email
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
 *                   example: "Password reset email sent"
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       500:
 *         description: Internal server error
 *
 * /auth/reset-password:
 *   post:
 *     summary: Reset user password
 *     description: Reset the user's password with a new one.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 example: "reset_token_here"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Successful password reset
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
 *                   example: "Password reset successful"
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       500:
 *         description: Internal server error
 *
 * /auth/logout:
 *   post:
 *     summary: User logout
 *     description: Logout the user and invalidate their token.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 example: "jwt_token_here"
 *     responses:
 *       200:
 *         description: Successful logout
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
 *                   example: "Logout successful"
 *       400:
 *         description: Bad request (e.g., validation errors)
 *       500:
 *         description: Internal server error
 */

authRoute.post("/login", validateSchema(loginDTO), loginUser);
authRoute.post(
  "/forgot-password",
  validateSchema(forgotPasswordDTO),
  forgotPassword,
);
authRoute.post(
  "/reset-password",
  validateSchema(resetPasswordDTO),
  resetPassword,
);
authRoute.post("/logout", validateSchema(logoutDTO), logoutUser);

export default authRoute;
