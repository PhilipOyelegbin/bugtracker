import { userEntity } from "../entities/user.entity.js";
import * as argon from "argon2";
import { generateToken } from "../configs/jwt.config.js";
import { createToken } from "../helpers/generateToken.js";
import { AppDataSource } from "../configs/db.config.js";
import sendMail from "../configs/mail.config.js";
import { env } from "../configs/env.config.js";
import { MoreThan } from "typeorm";
import client from "../configs/redis.config.js";
import log from "../helpers/log.js";

const userRepo = AppDataSource.getRepository(userEntity);

export async function loginUserService(userData) {
  const { email, password } = userData;
  const existingUser = await userRepo.findOne({ where: { email } });
  if (!existingUser) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const isPasswordValid = await argon.verify(
    existingUser.passwordHash,
    password,
  );
  if (!isPasswordValid) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const token = generateToken({
    sub: existingUser.id,
    email: existingUser.email,
  });
  return { token };
}

export async function forgotPasswordService(email) {
  const existingUser = await userRepo.findOne({ where: { email } });
  if (!existingUser) {
    // behave idempotently to avoid email enumeration
    return;
  }

  existingUser.resetToken = createToken();
  existingUser.resetExpireIn = new Date(Date.now() + 1800000); // 30 minutes

  const message = `
  <p>Dear ${existingUser.username},</p>
  <p>You have requested to reset your password. Please click the link below to reset your password:</p>
  <p><a href="${env.APP_URL}/reset-password?token=${existingUser.resetToken}">Reset Password</a></p>
  <p>This link will expire in 30 minutes.</p>
  <p>If you did not request a password reset, please ignore this email.</p>
  <p>Best regards</p>
  `;

  await sendMail(existingUser.email, "Password Reset Request", message);
  return await userRepo.save(existingUser);
}

export async function resetPasswordService(userData) {
  const { token, password } = userData;
  const existingUser = await userRepo.findOne({
    where: {
      resetToken: token,
      resetExpireIn: MoreThan(new Date()),
    },
  });
  if (!existingUser) {
    const err = new Error("Invalid or expired reset token");
    err.status = 400;
    throw err;
  }

  const passwordHash = await argon.hash(password);
  existingUser.passwordHash = passwordHash;
  existingUser.resetToken = null;
  existingUser.resetExpireIn = null;
  return await userRepo.save(existingUser);
}

export async function logoutUserService(token, userId) {
  const isBlacklisted = await client.get(`blacklist:${token}`);
  if (isBlacklisted) {
    const err = new Error("Token is already blacklisted");
    err.status = 400;
    throw err;
  }

  while (true) {
    try {
      await client.set(`blacklist:${token}`, userId, {
        EX: env.REDIS_EXPIRES_IN,
        condition: "NX",
      }); // set if not exists
      break; // exit loop if successful
    } catch (err) {
      log(
        "error",
        `Failed to blacklist token (attempt failed): ${err.message || err}`,
      );
      // wait before retrying to avoid tight loop
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
}
