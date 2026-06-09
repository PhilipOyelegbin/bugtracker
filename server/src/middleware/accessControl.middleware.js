import { userRepo } from "../repository/index.js";

const accessControl = (requiredPermissions = []) => {
  return async (req, res, next) => {
    if (!req.user?.sub) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized",
      });
    }

    const user = await userRepo.findOne({
      where: { id: req.user.sub },
      relations: {
        role: {
          rolePermissions: {
            permission: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "User not found",
      });
    }

    const permissions =
      user.role?.rolePermissions?.map((rp) => rp.permission.key) ?? [];

    const hasPermission = requiredPermissions.every((permission) =>
      permissions.includes(permission),
    );

    if (!hasPermission) {
      return res.status(403).json({
        status: false,
        message: "Access denied",
      });
    }

    next();
  };
};

export default accessControl;
