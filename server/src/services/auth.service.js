import { userEntity } from "../entities/user.entity.js";
import * as argon from "argon2";
import { generateToken } from "../configs/jwt.config.js";
import { createToken } from "../helpers/generateToken.js";
import { AppDataSource } from "../configs/db.config.js";

const userRepo = AppDataSource.getRepository(userEntity);

export async function loginUserService(userData) {
  const { email, password } = userData;
  const existingUser = await userRepo.findOne({ where: { email } });
  if (!existingUser) {
    throw new Error("Invalid email or password", { status: 401 });
  }

  const isPasswordValid = await argon.verify(
    existingUser.passwordHash,
    password,
  );
  if (!isPasswordValid) {
    throw new Error("Invalid email or password", { status: 401 });
  }

  const token = generateToken({
    sub: existingUser.id,
    email: existingUser.email,
  });
  return { token };
}

export async function forgotPasswordService(email) {
  const existingUser = await userRepo.findOne({ where: { email } });
  existingUser.resetToken = createToken();
  existingUser.resetTokenExpireIn = new Date(Date.now() + 3600000);

  return await existingUser.save();
}

export async function resetPasswordService(userData) {
  const { token, password } = userData;
  const existingUser = await userRepo.findOne({
    where: {
      resetToken: token,
      resetTokenExpireIn: { $gt: new Date() },
    },
  });
  if (!existingUser) {
    throw new Error("Invalid or expired reset token", { status: 400 });
  }

  const passwordHash = await argon.hash(password);
  existingUser.passwordHash = passwordHash;
  existingUser.resetToken = null;
  existingUser.resetTokenExpireIn = null;
  return await userRepo.save(existingUser);
}

export async function logoutUserService(userId) {
  console.log(`User with ID ${userId} logged out`);
  // Implement token invalidation logic if using a token blacklist or similar approach
  return true;
}
