import log from "../helpers/log.js";
import {
  createUserService,
  getProfileService,
  updateUserService,
  deleteUserService,
  getAllUserService,
  getUserByIdService,
} from "../services/user.service.js";

export async function createUser(req, res) {
  try {
    const { firstName, lastName, email, password, roleId, departmentId } =
      req.body;
    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !roleId ||
      !departmentId
    ) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    const user = await createUserService({
      firstName,
      lastName,
      email,
      password,
      roleId,
      departmentId,
    });

    log("info", `User registered: ${email}`, req?.ip);
    res.status(201).json({
      status: true,
      message: "Email has been sent to the user with their credentials",
      result: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    log("error", `${error.message || "Registration error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function getAllUsers(req, res) {
  try {
    const users = await getAllUserService();
    res.status(200).json({
      status: true,
      message: "Users retrieved successfully",
      result: { users },
    });
  } catch (error) {
    log("error", `${error.message || "Get all users error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function getProfile(req, res) {
  try {
    const user = await getProfileService(req.user.sub);
    res.status(200).json({
      status: true,
      message: "User profile retrieved successfully",
      result: { user },
    });
  } catch (error) {
    log("error", `${error.message || "Get profile error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function getUserById(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ status: false, message: "User ID is required" });
    }

    const user = await getUserByIdService(id);
    res.status(200).json({
      status: true,
      message: "User profile retrieved successfully",
      result: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role?.name,
        department: user.department?.name,
      },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Get user by ID error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function updateUser(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ status: false, message: "User ID is required" });
    }
    const updateData = {};
    if (req.body.firstName) updateData.firstName = req.body.firstName;
    if (req.body.lastName) updateData.lastName = req.body.lastName;
    if (req.body.email) updateData.email = req.body.email;
    if (req.body.password) updateData.password = req.body.password;
    if (req.body.roleId) updateData.roleId = req.body.roleId;
    if (req.body.departmentId) updateData.departmentId = req.body.departmentId;

    const updatedUser = await updateUserService(id, updateData);

    log("info", `User updated: ${updatedUser.email}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "User profile updated successfully",
      result: { updatedUser },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Update profile error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ status: false, message: "User ID is required" });
    }

    const user = await deleteUserService(id);

    log("info", `User deleted: ${user.email}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "User deleted successfully",
      result: { user },
    });
  } catch (error) {
    log("error", `${error.message || "Delete user error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}
