import { AppDataSource } from "../configs/db.config.js";
import { userEntity } from "../entities/user.entity.js";
import { createStaffId } from "../helpers/generateId.js";
import { createToken } from "../helpers/generateToken.js";
import * as argon from "argon2";
import sendMail from "../configs/mail.config.js";
import { env } from "../configs/env.config.js";

const userRepo = AppDataSource.getRepository(userEntity);

export const createUserService = async (userData) => {
  const existingUser = await userRepo.findOne({
    where: { email: userData.email.toLowerCase() },
  });
  if (existingUser) {
    const err = new Error("Email already in use");
    err.status = 400;
    throw err;
  }
  const passwordHash = await argon.hash(userData.password);
  const staffId = createStaffId();

  userData.email = userData.email.toLowerCase();
  const user = userRepo.create({
    ...userData,
    passwordHash,
    staffId,
    department: { id: userData.departmentId },
  });

  // create a one-time token for user to set their password (avoid sending plaintext password)
  user.resetToken = createToken();
  user.resetExpireIn = new Date(Date.now() + 3600000); // 1 hour

  const saved = await userRepo.save(user);

  const message = `
  <p>Dear ${saved.username},</p>
  <p>Welcome to the team!</p>
  <p>Your account has been created successfully.</p>
  <p>Please set your password using the link below:</p>
  <p><a href="${env.APP_URL}/set-password?token=${saved.resetToken}">Set Password</a></p>
  <p>This link expires in 1 hour.</p>
  <p>Best regards</p>
  `;

  await sendMail(saved.email, "Onboarding Mail", message);
  return saved;
};

export const getAllUserService = async () => {
  const user = await userRepo.find();
  return user;
};

export const getUserByIdService = async (id) => {
  const user = await userRepo.findOne({
    where: { id },
    relations: { department: true },
  });
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  return user;
};

export const getProfileService = async (id) => {
  const user = await userRepo.findOne({
    where: { id },
    relations: { department: true },
  });
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  return user;
};

export const updateUserService = async (id, updateData) => {
  const existingUser = await userRepo.findOne({
    where: { id },
    relations: { department: true },
  });
  if (!existingUser) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  if (updateData.email) {
    existingUser.email = updateData.email.toLowerCase();
  }

  let passwordHash;
  if (updateData.password) {
    passwordHash = await argon.hash(updateData.password);
  }

  const updatedUser = {
    ...existingUser,
    ...updateData,
    passwordHash,
    department: updateData.departmentId
      ? { id: updateData.departmentId }
      : existingUser.department,
  };
  return await userRepo.save(updatedUser);
};

export const deleteUserService = async (id) => {
  const user = await userRepo.findOne({ where: { id } });
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  return await userRepo.remove(user);
};
