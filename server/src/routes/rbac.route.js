import { Router } from "express";
import verifyAuth from "../middleware/auth.middleware.js";
import accessControl from "../middleware/accessControl.middleware.js";
import validateSchema from "../middleware/validateSchema.middleware.js";
import {
  assignPermissionsToRole,
  createPermission,
  createRole,
  deletePermission,
  deleteRole,
  getAllPermissions,
  getAllRoles,
  getPermissionById,
  getPermissionsByRoleId,
  getRoleById,
  removePermissionsFromRole,
  updatePermission,
  updateRole,
} from "../controllers/rbac.controller.js";
import {
  assignPermissionDTO,
  createPermissionDTO,
  createRoleDTO,
  updatePermissionDTO,
  updateRoleDTO,
} from "../dtos/rbac.dto.js";

const rbacRouter = Router();

/**
 * @swagger
 * tags:
 *   name: RBAC
 *   description: RBAC management endpoints
 */

/**
 * @swagger
 * /rbac/permissions:
 *   post:
 *     summary: Create a new permission
 *     description: Create a new permission with the provided details.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               resource:
 *                 type: string
 *                 example: "ticket"
 *               action:
 *                 type: string
 *                 example: "view"
 *     responses:
 *       201:
 *         description: Successful permission creation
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
 *                   example: "Permission created successfully"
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
rbacRouter.post(
  "/permissions",
  verifyAuth(),
  accessControl(["permission.create"]),
  validateSchema(createPermissionDTO),
  createPermission,
);

/**
 * @swagger
 * /rbac/permissions:
 *   get:
 *     summary: Get all permissions
 *     description: Retrieve a list of all permissions.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of permissions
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
 *                   example: "Permissions retrieved successfully"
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
rbacRouter.get("/permissions", verifyAuth(), getAllPermissions);

/**
 * @swagger
 * /rbac/permissions/{id}:
 *   get:
 *     summary: Get permission by ID
 *     description: Retrieve a permission by its ID.
 *     tags: [RBAC]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the permission to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of a permission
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
 *                   example: "Permission retrieved successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       500:
 *         description: Internal server error
 */
rbacRouter.get("/permissions/:id", verifyAuth(), getPermissionById);

/**
 * @swagger
 * /rbac/permissions/{id}:
 *   patch:
 *     summary: Update permission information
 *     description: Update the information of an existing permission.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the permission to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               resource:
 *                 type: string
 *                 example: "ticket"
 *               action:
 *                 type: string
 *                 example: "view"
 *     responses:
 *       200:
 *         description: Successful permission update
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
 *                   example: "Permission updated successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
rbacRouter.patch(
  "/permissions/:id",
  verifyAuth(),
  accessControl(["permission.update"]),
  validateSchema(updatePermissionDTO),
  updatePermission,
);

/**
 * @swagger
 * /rbac/permissions/{id}:
 *   delete:
 *     summary: Delete permission
 *     description: Delete an existing permission.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the permission to delete
 *     responses:
 *       200:
 *         description: Successful permission deletion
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
 *                   example: "Permission deleted successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
rbacRouter.delete(
  "/permissions/:id",
  verifyAuth(),
  accessControl(["permission.delete"]),
  deletePermission,
);

/**
 * @swagger
 * /rbac/roles:
 *   post:
 *     summary: Create a new role
 *     description: Create a new role with the provided details.
 *     tags: [RBAC]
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
 *                 example: "ROLE_NAME"
 *               description:
 *                 type: string
 *                 example: "The description of the role"
 *     responses:
 *       201:
 *         description: Successful role creation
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
 *                   example: "Role created successfully"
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
rbacRouter.post(
  "/roles",
  verifyAuth(),
  accessControl(["role.create"]),
  validateSchema(createRoleDTO),
  createRole,
);

/**
 * @swagger
 * /rbac/roles:
 *   get:
 *     summary: Get all roles
 *     description: Retrieve a list of all roles.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of roles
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
 *                   example: "Roles retrieved successfully"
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
rbacRouter.get("/roles", verifyAuth(), getAllRoles);

/**
 * @swagger
 * /rbac/roles/{id}:
 *   get:
 *     summary: Get role by ID
 *     description: Retrieve a role by its ID.
 *     tags: [RBAC]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the role to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of a role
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
 *                   example: "Permission retrieved successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       500:
 *         description: Internal server error
 */
rbacRouter.get("/roles/:id", verifyAuth(), getRoleById);

/**
 * @swagger
 * /rbac/roles/{id}:
 *   patch:
 *     summary: Update role information
 *     description: Update the information of an existing role.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the role to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "ROLE_NAME"
 *               description:
 *                 type: string
 *                 example: "The description of the role"
 *     responses:
 *       200:
 *         description: Successful role update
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
 *                   example: "Role updated successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
rbacRouter.patch(
  "/roles/:id",
  verifyAuth(),
  accessControl(["role.update"]),
  validateSchema(updateRoleDTO),
  updateRole,
);

/**
 * @swagger
 * /rbac/roles/{id}:
 *   delete:
 *     summary: Delete role
 *     description: Delete an existing role.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the role to delete
 *     responses:
 *       200:
 *         description: Successful role deletion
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
 *                   example: "Role deleted successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
rbacRouter.delete(
  "/roles/:id",
  verifyAuth(),
  accessControl(["role.delete"]),
  deleteRole,
);

/**
 * @swagger
 * /rbac/permissions/role/{roleId}:
 *   get:
 *     summary: Get permissions by role ID
 *     description: Retrieve permissions by role ID.
 *     tags: [RBAC]
 *     parameters:
 *       - in: path
 *         name: roleId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the role to retrieve
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successful retrieval of a role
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
 *                   example: "Permission retrieved successfully"
 *                 result:
 *                   type: object
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       500:
 *         description: Internal server error
 */
rbacRouter.get(
  "/permissions/role/:roleId",
  verifyAuth(),
  getPermissionsByRoleId,
);

/**
 * @swagger
 * /rbac/permissions/assign:
 *   post:
 *     summary: Assign permissions to a role
 *     description: Assign permissions to an existing role.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roleId:
 *                 type: string
 *                 example: "role-1234567890"
 *               permissionIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["permission-19887", "permission-80978978"]
 *     responses:
 *       200:
 *         description: Successful permission assignment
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
 *                   example: "Permissions assigned successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
rbacRouter.post(
  "/permissions/assign",
  verifyAuth(),
  accessControl(["permission.assign"]),
  validateSchema(assignPermissionDTO),
  assignPermissionsToRole,
);

/**
 * @swagger
 * /rbac/permissions/unassign:
 *   post:
 *     summary: Unassign permissions from a role
 *     description: Unassign permissions from an existing role.
 *     tags: [RBAC]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roleId:
 *                 type: string
 *                 example: "role-1234567890"
 *               permissionIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["permission-19887", "permission-80978978"]
 *     responses:
 *       200:
 *         description: Successful permission unassignment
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
 *                   example: "Permissions unassigned successfully"
 *       400:
 *         description: Bad request (e.g., invalid ID or validation errors)
 *       401:
 *         description: Unauthorized (e.g., missing or invalid token)
 *       403:
 *         description: Forbidden (e.g., insufficient permissions)
 *       500:
 *         description: Internal server error
 */
rbacRouter.post(
  "/permissions/unassign",
  verifyAuth(),
  accessControl(["permission.unassign"]),
  validateSchema(assignPermissionDTO),
  removePermissionsFromRole,
);

export default rbacRouter;
