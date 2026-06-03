import zod from "zod";

export const createUserDTO = zod.object({
  username: zod
    .string()
    .min(2, "Username must be at least 2 characters long")
    .max(100, "Username must be at most 100 characters long"),
  email: zod.string().email("Invalid email address"),
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()-_=+[\]{};':",.<>?\\|])\S{6,}$/,
      "Password must contain at least one uppercase, one lowercase, one number, one special character, and no spaces",
    ),
  departmentId: zod.string(),
  role: zod
    .enum(["USER", "SUPPORT", "ADMIN"], "Role must be either USER or SUPPORT.")
    .default("USER"),
});

export const updateUserDTO = zod.object({
  username: zod.string().optional(),
  email: zod.string().email("Invalid email address").optional(),
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()-_=+[\]{};':",.<>?\\|])\S{6,}$/,
      "Password must contain at least one uppercase, one lowercase, one number, one special character, and no spaces",
    )
    .optional(),
  departmentId: zod.string().optional(),
  role: zod
    .enum(["USER", "SUPPORT", "ADMIN"], "Role must be either USER or SUPPORT.")
    .optional(),
});
