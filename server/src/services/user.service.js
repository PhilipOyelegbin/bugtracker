import { AppDataSource } from "../configs/db.config.js";
import { userEntity } from "../entities/user.entity.js";

const userRepo = AppDataSource.getRepository(userEntity);

export const createUserService = async (userData) => {
  const existingUser = await User.findOne({
    email: userData.email.toLowerCase(),
  });
  if (existingUser) {
    throw new Error("Email already in use");
  }

  userData.email = userData.email.toLowerCase();
  const user = new User(userData);
  return await user.save();
};

export const getUserByIdService = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new Error("User not found");
  }

  delete user.password;
  return user;
};

export const getUserByEmailService = async (email) => {
  const user = await userRepo.findOne({
    where: { email: email.toLowerCase() },
    relations: { department: true },
  });
  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

export const updateUserService = async (id, updateData) => {
  const existingUser = await User.findById(id);
  if (!existingUser) {
    throw new Error("User not found");
  }
  if (
    updateData.email &&
    updateData.email.toLowerCase() !== existingUser.email
  ) {
    throw new Error("Email already in use");
  }
  if (updateData.password) {
    existingUser.password = updateData.password;
  }

  return await existingUser.save();
};

export const deleteUserService = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};
