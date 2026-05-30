import { EntitySchema } from "typeorm";

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         username:
 *           type: string
 *           example: "John Doe"
 *         email:
 *           type: string
 *           format: email
 *           example: "john.doe@example.com"
 *         role:
 *           type: string
 *           enum: ["USER", "SUPPORT", "ADMIN"]
 *           default: "USER"
 *         staffId:
 *           type: string
 *           example: "STF-001"
 *         resetToken:
 *           type: string
 *           nullable: true
 *           example: "abcdef123456"
 *         resetExpireIn:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           example: "2023-01-01T00:00:00.000Z"
 *         department:
 *           $ref: "#/components/schemas/Department"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 */
export const userEntity = new EntitySchema({
  name: "User",
  tableName: "users",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    username: {
      type: "varchar",
      required: true,
    },
    email: {
      type: "varchar",
      unique: true,
      index: true,
      required: true,
    },
    passwordHash: {
      type: "varchar",
      required: true,
    },
    resetToken: {
      type: "varchar",
      nullable: true,
    },
    resetExpireIn: {
      type: "timestamp",
      nullable: true,
    },
    staffId: {
      type: "varchar",
      unique: true,
      index: true,
      required: true,
    },
    role: {
      type: "enum",
      enum: ["USER", "SUPPORT", "ADMIN"],
      default: "USER",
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
    department: {
      type: "many-to-one",
      target: "Department",
      joinColumn: {
        name: "departmentId",
        referencedColumnName: "id",
      },
    },
  },
});
