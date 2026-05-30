import { AppDataSource } from "../configs/db.config.js";
import { userEntity } from "../entities/user.entity.js";

const userRepo = AppDataSource.getRepository(userEntity);

const accessControl = (allowedRoles) => {
  return async (req, res, next) => {
    if (!req.user || !req.user.sub) {
      return res
        .status(401)
        .json({ message: "Unauthorized: user not authenticated" });
    }

    const user = await userRepo.findOne({ where: { id: req.user.sub } });

    if (allowedRoles.includes(user.role)) {
      next();
    } else {
      res
        .status(403)
        .json({ message: "Access denied: insufficient permissions" });
    }
  };
};

export default accessControl;
