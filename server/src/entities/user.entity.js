import { EntitySchema } from "typeorm";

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
