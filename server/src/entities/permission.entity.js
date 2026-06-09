import { EntitySchema } from "typeorm";

/**
 * @swagger
 * components:
 *   schemas:
 *     Permission:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         resource:
 *           type: string
 *           example: "tickets"
 *         action:
 *           type: string
 *           example: "create"
 *         key:
 *           type: string
 *           example: "tickets:create"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 */
export const permissionEntity = new EntitySchema({
  name: "Permission",
  tableName: "permissions",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    resource: {
      type: "varchar",
      nullable: false,
    },
    action: {
      type: "varchar",
      nullable: false,
    },
    key: {
      type: "varchar",
      unique: true,
      index: true,
      nullable: false,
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
});
