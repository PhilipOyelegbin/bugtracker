import { AppDataSource } from "../configs/db.config.js";
import { userEntity } from "../entities/user.entity.js";

const userRepo = AppDataSource.getRepository(userEntity);

const accessControl = (allowedRoles) => {
  return async (req, res, next) => {
    if (!req.user || !req.user.sub) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: user not authenticated",
      });
    }

    const user = await userRepo.findOne({ where: { id: req.user.sub } });
    if (!user) {
      return res
        .status(401)
        .json({ status: false, message: "Unauthorized: user not found" });
    }

    if (!user.role) {
      return res
        .status(403)
        .json({ status: false, message: "Access denied: no role assigned" });
    }

    if (allowedRoles.includes(user.role)) {
      return next();
    }

    return res.status(403).json({
      status: false,
      message: "Access denied: insufficient permissions",
    });
  };
};

export default accessControl;
