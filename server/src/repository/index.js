import { AppDataSource } from "../configs/db.config.js";

export const permissionRepo = AppDataSource.getRepository("Permission");
export const roleRepo = AppDataSource.getRepository("Role");
export const rolePermissionRepo = AppDataSource.getRepository("RolePermission");
export const departmentRepo = AppDataSource.getRepository("Department");
export const userRepo = AppDataSource.getRepository("User");
export const ticketRepo = AppDataSource.getRepository("Ticket");
export const responseRepo = AppDataSource.getRepository("Response");
