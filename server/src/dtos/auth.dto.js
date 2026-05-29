import zod from "zod";

export const LoginDTO = zod.object({
  email: zod.string().email(),
  password: zod.string().min(6),
});

export const ForgotPasswordDTO = zod.object({
  email: zod.string().email(),
});

export const ResetPasswordDTO = zod.object({
  token: zod.string(),
  password: zod.string().min(6),
});
