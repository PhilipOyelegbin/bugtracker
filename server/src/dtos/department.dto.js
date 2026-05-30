import zod from "zod";

export const createDepartmentDTO = zod.object({
  name: zod.string().min(1, "Department name is required"),
  description: zod.string().optional(),
});

export const updateDepartmentDTO = zod.object({
  name: zod.string().min(1, "Department name is required").optional(),
  description: zod.string().optional(),
});
