import { EntitySchema } from "typeorm";

/**
 * @swagger
 * components:
 *   schemas:
 *     Response:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         response:
 *           type: string
 *           example: "This is a sample response"
 *         note:
 *           type: string
 *           example: "This is a sample note"
 *         attachments:
 *           type: array
 *           items:
 *             type: string
 *             example: "https://example.com/attachment1.png"
 *         ticket:
 *           $ref: "#/components/schemas/Ticket"
 *         responder:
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
export const responseEntity = new EntitySchema({
  name: "Response",
  tableName: "responses",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    response: {
      type: "varchar",
      required: true,
    },
    note: {
      type: "varchar",
      nullable: true,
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
    ticket: {
      type: "many-to-one",
      target: "Ticket",
      joinColumn: {
        name: "ticketId",
        referencedColumnName: "id",
      },
    },
    responder: {
      type: "many-to-one",
      target: "User",
      joinColumn: {
        name: "responderId",
        referencedColumnName: "id",
      },
    },
  },
});
