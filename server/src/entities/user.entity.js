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
 *         firstName:
 *           type: string
 *           example: "John"
 *         lastName:
 *           type: string
 *           example: "Doe"
 *         email:
 *           type: string
 *           format: email
 *           example: "john.doe@example.com"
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
 *         role:
 *           $ref: "#/components/schemas/Role"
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
    firstName: {
      type: "varchar",
      required: true,
    },
    lastName: {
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
      joinColumn: {
        name: "roleId",
        referencedColumnName: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    department: {
      type: "many-to-one",
      target: "Department",
      joinColumn: {
        name: "departmentId",
        referencedColumnName: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
  },
});
