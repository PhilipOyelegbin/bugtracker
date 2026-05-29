import { departmentEntity } from "../entities/department.entity.js";
import { userEntity } from "../entities/user.entity.js";
import { AppDataSource } from "../configs/db.config.js";
import * as argon from "argon2";
import log from "../helpers/log.js";
import { createStaffId } from "../helpers/generateId.js";
import { env } from "../configs/env.config.js";

const departmentRepo = AppDataSource.getRepository(departmentEntity);
const userRepo = AppDataSource.getRepository(userEntity);

async function seed() {
  const existingDepartment = await departmentRepo.findOne({
    where: { name: "EXECUTIVE" },
  });
  const existingUser = await userRepo.findOne({
    where: { email: env.ADMIN_EMAIL.toLowerCase() },
  });
  if (existingDepartment && existingUser) {
    log("warn", "Department and user already exist");
    return;
  }

  await departmentRepo.save(
    departmentRepo.create({
      name: "EXECUTIVE",
      description: "Executive Department",
    }),
  );
  log("info", "Department created successfully");

  const department = await departmentRepo.findOne({
    where: { name: "EXECUTIVE" },
  });

  const passwordHash = await argon.hash(env.ADMIN_PASS);
  await userRepo.save(
    userRepo.create({
      username: env.ADMIN_NAME,
      email: env.ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      role: "ADMIN",
      department: { id: department.id || existingDepartment.id },
      staffId: createStaffId(),
    }),
  );

  log("info", "Admin user created successfully");
  return;
}

export default seed;
