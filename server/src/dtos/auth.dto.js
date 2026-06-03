import zod from "zod";

export const loginDTO = zod.object({
  email: zod.string().email("Invalid email address"),
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()-_=+[\]{};':",.<>?\\|])\S{6,}$/,
      "Password must contain at least one uppercase, one lowercase, one number, one special character, and no spaces",
    ),
});

export const forgotPasswordDTO = zod.object({
  email: zod.string().email("Invalid email address"),
});

export const resetPasswordDTO = zod.object({
  token: zod.string(),
  password: zod
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()-_=+[\]{};':",.<>?\\|])\S{6,}$/,
      "Password must contain at least one uppercase, one lowercase, one number, one special character, and no spaces",
    ),
});
