import { Router } from "express";
import {
  createDepartment,
  deleteDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
} from "../controllers/department.controller.js";

const departmentRouter = Router();

departmentRouter.post("/", createDepartment);
departmentRouter.get("/", getAllDepartments);
departmentRouter.get("/:id", getDepartmentById);
departmentRouter.put("/:id", updateDepartment);
departmentRouter.delete("/:id", deleteDepartment);

export default departmentRouter;
