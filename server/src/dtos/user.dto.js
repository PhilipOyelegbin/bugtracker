import zod from "zod";

export const CreateUserDTO = zod.object({
  username: zod.string().min(2).max(100),
  email: zod.string().email(),
  password: zod.string().min(6),
  department: zod.string(),
  role: zod.string(),
});

export const UpdateUserDTO = zod.object({
  username: zod.string().optional(),
  email: zod.string().email().optional(),
  password: zod.string().min(6).optional(),
  department: zod.string().optional(),
  role: zod.string().optional(),
});
