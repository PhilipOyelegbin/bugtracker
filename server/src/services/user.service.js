import { createStaffId } from "../helpers/generateId.js";
import { createToken } from "../helpers/generateToken.js";
import * as argon from "argon2";
import sendMail from "../configs/mail.config.js";
import env from "../configs/env.config.js";
import { departmentRepo, roleRepo, userRepo } from "../repository/index.js";

export const createUserService = async (userData) => {
  const existingUser = await userRepo.findOne({
    where: { email: userData.email.toLowerCase() },
  });
  if (existingUser) {
    const err = new Error("Email already in use");
    err.status = 400;
    throw err;
  }

  const isValidRole = await roleRepo.findOne({
    where: { id: userData.roleId },
  });
  if (!isValidRole) {
    const err = new Error("Invalid role ID");
    err.status = 400;
    throw err;
  }

  const isValidDepartment = await departmentRepo.findOne({
    where: { id: userData.departmentId },
  });
  if (!isValidDepartment) {
    const err = new Error("Invalid department ID");
    err.status = 400;
    throw err;
  }

  const passwordHash = await argon.hash(userData.password);
  const staffId = await createStaffId();

  userData.email = userData.email.toLowerCase();
  const user = userRepo.create({
    ...userData,
    passwordHash,
    staffId,
    role: { id: userData.roleId },
    department: { id: userData.departmentId },
  });

  user.resetToken = await createToken();
  user.resetExpireIn = new Date(Date.now() + 3600000); // 1 hour

  const saved = await userRepo.save(user);

  const message = `
  <p>Dear ${saved.firstName},</p>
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
  let user = await userRepo.find({
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      staffId: true,
    },
    relations: {
      role: {
        rolePermissions: {
          permission: true,
        },
      },
      department: true,
    },
  });

  user = user.filter((u) => u.role.name !== "SUPER_ADMIN");
  return user;
};

export const getUserByIdService = async (id) => {
  const user = await userRepo.findOne({
    where: { id },
    relations: {
      role: {
        rolePermissions: {
          permission: true,
        },
      },
      department: true,
    },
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
    relations: {
      role: {
        rolePermissions: {
          permission: true,
        },
      },
      department: true,
    },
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
    relations: {
      role: {
        rolePermissions: {
          permission: true,
        },
      },
      department: true,
    },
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
    role: updateData.roleId ? { id: updateData.roleId } : existingUser.role,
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
