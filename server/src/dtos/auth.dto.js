import zod from "zod";

export const loginDTO = zod.object({
  email: zod.string().email("Invalid email address"),
  password: zod.string().min(6, "Password must be at least 6 characters long"),
});

export const forgotPasswordDTO = zod.object({
  email: zod.string().email("Invalid email address"),
});

export const resetPasswordDTO = zod.object({
  token: zod.string(),
  password: zod.string().min(6, "Password must be at least 6 characters long"),
});

export const logoutDTO = zod.object({
  token: zod.string(),
});
