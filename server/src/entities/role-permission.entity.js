import { EntitySchema } from "typeorm";

/**
 * @swagger
 * components:
 *   schemas:
 *     RolePermission:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         role:
 *           $ref: '#/components/schemas/Role'
 *         permission:
 *           $ref: '#/components/schemas/Permission'
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 */
export const rolePermissionEntity = new EntitySchema({
  name: "RolePermission",
  tableName: "role_permissions",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },

  relations: {
    role: {
      type: "many-to-one",
      target: "Role",
      joinColumn: true,
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    permission: {
      type: "many-to-one",
      target: "Permission",
      joinColumn: true,
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
  },
});
