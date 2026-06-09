import { EntitySchema } from "typeorm";

/**
 * @swagger
 * components:
 *   schemas:
 *     Role:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         name:
 *           type: string
 *           example: "Admin"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Handles all administrative tasks and projects."
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 */
export const roleEntity = new EntitySchema({
  name: "Role",
  tableName: "roles",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    name: {
      type: "varchar",
      unique: true,
      index: true,
      required: true,
    },
    description: {
      type: "varchar",
      nullable: true,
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
    rolePermissions: {
      type: "one-to-many",
      target: "RolePermission",
      inverseSide: "role",
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
  },
});
