import { EntitySchema } from "typeorm";

export const departmentEntity = new EntitySchema({
  name: "Department",
  tableName: "departments",

  columns: {
    id: {
      primary: true,
      type: "uuid",
      generated: "uuid",
    },
    name: {
      type: "varchar",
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
});
