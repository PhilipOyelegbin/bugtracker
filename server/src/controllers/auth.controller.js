import {
  loginUserService,
  forgotPasswordService,
  resetPasswordService,
} from "../services/auth.service.js";

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const { token } = await loginUserService({ email, password });
    res.status(201).json({
      message: "Login successful",
      result: { token },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function forgotPassword(req, res) {
  try {
    if (!req.body.email) {
      return res.status(400).json({ message: "Email is required" });
    }

    await forgotPasswordService(req.body.email);
    res.status(200).json({
      message:
        "If the email exists, password reset instructions have been sent",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function resetPassword(req, res) {
  try {
    const { token, password } = req.body;
    if (!token || !password) {
      return res
        .status(400)
        .json({ message: "Token and new password are required" });
    }

    await resetPasswordService({ token, password });
    res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function logout(req, res) {
  // Implementation for logout
}
