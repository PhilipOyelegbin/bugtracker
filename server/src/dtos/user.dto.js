import zod from "zod";

export const createUserDTO = zod.object({
  firstName: zod
    .string()
    .min(2, "First name must be at least 2 characters long")
    .max(100, "First name must be at most 100 characters long"),
  lastName: zod
    .string()
    .min(2, "Last name must be at least 2 characters long")
    .max(100, "Last name must be at most 100 characters long"),
  email: zod.string().email("Invalid email address"),
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()-_=+[\]{};':",.<>?\\|])\S{6,}$/,
      "Password must contain at least one uppercase, one lowercase, one number, one special character, and no spaces",
    ),
  roleId: zod.string(),
  departmentId: zod.string(),
});

export const updateUserDTO = zod.object({
  firstName: zod.string().optional(),
  lastName: zod.string().optional(),
  email: zod.string().email("Invalid email address").optional(),
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()-_=+[\]{};':",.<>?\\|])\S{6,}$/,
      "Password must contain at least one uppercase, one lowercase, one number, one special character, and no spaces",
    )
    .optional(),
  roleId: zod.string().optional(),
  departmentId: zod.string().optional(),
});
