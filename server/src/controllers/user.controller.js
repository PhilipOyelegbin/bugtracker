import {
  createUserService,
  getUserByEmailService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
} from "../services/user.service.js";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Username, email, and password are required" });
    }

    const user = await createUserService({ username, email, password });
    res.status(201).json({
      message: "User registered successfully",
      result: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function getProfile(req, res) {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await getUserByIdService(req.user._id);
    res.status(200).json({
      message: "User profile retrieved successfully",
      result: { user },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function getProfileByEmail(req, res) {
  try {
    const { email } = req.params;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await getUserByEmailService(email);
    res.status(200).json({
      message: "User profile retrieved successfully",
      result: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        department: user.department.name,
      },
    });
  } catch (error) {
    console.error("Get profile by email error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function updateProfile(req, res) {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const updateData = {};
    if (req.body.username) updateData.username = req.body.username;
    if (req.body.email) updateData.email = req.body.email;
    if (req.body.password) updateData.password = req.body.password;
    if (req.body.role) updateData.role = req.body.role;

    const updatedUser = await updateUserService(req.user._id, updateData);
    res.status(200).json({
      message: "User profile updated successfully",
      result: { updateData },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await deleteUserService(id);
    res.status(200).json({
      message: "User deleted successfully",
      result: { user },
    });
  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).json({ message: error.message });
  }
}
