import { AppDataSource } from "../configs/db.config.js";
import { userEntity } from "../entities/user.entity.js";
import { createStaffId } from "../helpers/generateId.js";
import * as argon from "argon2";

const userRepo = AppDataSource.getRepository(userEntity);

export const createUserService = async (userData) => {
  const existingUser = await userRepo.findOne({
    where: { email: userData.email.toLowerCase() },
  });
  if (existingUser) {
    throw new Error("Email already in use", { status: 400 });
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
  return await userRepo.save(user);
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
    throw new Error("User not found", { status: 404 });
  }

  return user;
};

export const getProfileService = async (id) => {
  const user = await userRepo.findOne({
    where: { id },
    relations: { department: true },
  });
  if (!user) {
    throw new Error("User not found", { status: 404 });
  }

  return user;
};

export const updateUserService = async (id, updateData) => {
  const existingUser = await userRepo.findOne({
    where: { id },
    relations: { department: true },
  });
  if (!existingUser) {
    throw new Error("User not found", { status: 404 });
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
    throw new Error("User not found", { status: 404 });
  }

  return await userRepo.remove(user);
};
