import log from "../helpers/log.js";
import {
  loginUserService,
  forgotPasswordService,
  resetPasswordService,
  logoutUserService,
} from "../services/auth.service.js";

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ status: false, message: "Email and password are required" });
    }

    const { token } = await loginUserService({ email, password });

    log("info", `User logged in: ${email}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Login successful",
      result: { token },
    });
  } catch (error) {
    log("error", `${error?.message || "Login error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error?.message,
    });
  }
}

export async function forgotPassword(req, res) {
  try {
    if (!req.body.email) {
      return res
        .status(400)
        .json({ status: false, message: "Email is required" });
    }

    await forgotPasswordService(req.body.email);

    log("info", `Forgot password requested for: ${req.body.email}`, req?.ip);
    res.status(200).json({
      status: true,
      message:
        "If the email exists, password reset instructions have been sent",
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Forgot password error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function resetPassword(req, res) {
  try {
    const { token, password } = req.body;
    if (!token || !password) {
      return res.status(400).json({
        status: false,
        message: "Token and new password are required",
      });
    }

    await resetPasswordService({ token, password });

    log("info", `Password reset successful for: ${req.body.email}`, req?.ip);
    res
      .status(200)
      .json({ status: true, message: "Password reset successful" });
  } catch (error) {
    log(
      "error",
      `${error.message || "Reset password error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function logoutUser(req, res) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res
        .status(400)
        .json({ status: false, message: "Token is required for logout" });
    }

    await logoutUserService(token, req.user.sub);

    log("info", `User logged out: ${req.user.email}`, req?.ip);
    res.status(200).json({ status: true, message: "Logout successful" });
  } catch (error) {
    log("error", `Logout error occurred: ${error.message}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}
