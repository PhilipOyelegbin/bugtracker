import { EntitySchema } from "typeorm";

/**
 * @swagger
 * components:
 *   schemas:
 *     Ticket:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         title:
 *           type: string
 *           example: "Sample Issue"
 *         description:
 *           type: string
 *           example: "This is a sample issue"
 *         ticketId:
 *           type: string
 *           example: "TCK-123456"
 *         priority:
 *           type: string
 *           enum: ["LOW", "MEDIUM", "HIGH"]
 *           default: "MEDIUM"
 *         status:
 *           type: string
 *           enum: ["OPEN", "IN_PROGRESS", "AWAITING_USER_FEEDBACK", "ON_HOLD", "ESCALATED", "ANSWERED", "RESOLVED", "CLOSED"]
 *           default: "OPEN"
 *         attachments:
 *           type: array
 *           items:
 *             type: string
 *             example: "https://example.com/attachment1.png"
 *         department:
 *           $ref: "#/components/schemas/Department"
 *         reporter:
 *           $ref: "#/components/schemas/User"
 *         assignee:
 *           $ref: "#/components/schemas/User"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2023-01-01T00:00:00.000Z"
 */
export const ticketEntity = new EntitySchema({
  name: "Ticket",
  tableName: "tickets",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    title: {
      type: "varchar",
      required: true,
    },
    description: {
      type: "varchar",
      required: true,
    },
    ticketId: {
      type: "varchar",
      unique: true,
      required: true,
    },
    priority: {
      type: "enum",
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },
    status: {
      type: "enum",
      enum: [
        "OPEN",
        "IN_PROGRESS",
        "AWAITING_USER_FEEDBACK",
        "USER_REPLY",
        "ON_HOLD",
        "ESCALATED",
        "ANSWERED",
        "RESOLVED",
        "CLOSED",
      ],
      default: "OPEN",
    },
    attachments: {
      type: "simple-array",
      nullable: true,
      items: {
        type: "string",
      },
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
      onUpdate: "CASCADE",
    },
    reporter: {
      type: "many-to-one",
      target: "User",
      joinColumn: {
        name: "reporterId",
        referencedColumnName: "id",
      },
    },
    assignee: {
      type: "many-to-one",
      target: "User",
      joinColumn: {
        name: "assigneeId",
        referencedColumnName: "id",
      },
      onUpdate: "CASCADE",
    },
  },
});
