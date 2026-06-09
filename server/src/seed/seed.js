import { AppDataSource } from "../configs/db.config.js";
import * as argon from "argon2";
import log from "../helpers/log.js";
import { createStaffId } from "../helpers/generateId.js";
import env from "../configs/env.config.js";
import {
  permissionRepo,
  rolePermissionRepo,
  roleRepo,
  userRepo,
} from "../repository/index.js";

const permissions = [
  {
    resource: "role",
    action: "create",
    key: "role.create",
  },
  {
    resource: "role",
    action: "update",
    key: "role.update",
  },
  {
    resource: "role",
    action: "delete",
    key: "role.delete",
  },
  {
    resource: "permission",
    action: "create",
    key: "permission.create",
  },
  {
    resource: "permission",
    action: "update",
    key: "permission.update",
  },
  {
    resource: "permission",
    action: "assign",
    key: "permission.delete",
  },
  {
    resource: "permission",
    action: "assign",
    key: "permission.assign",
  },
  {
    resource: "department",
    action: "create",
    key: "department.create",
  },
  {
    resource: "department",
    action: "update",
    key: "department.update",
  },
  {
    resource: "department",
    action: "delete",
    key: "department.delete",
  },
  {
    resource: "user",
    action: "create",
    key: "user.create",
  },
  {
    resource: "user",
    action: "read",
    key: "user.read",
  },
  {
    resource: "user",
    action: "update",
    key: "user.update",
  },
  {
    resource: "user",
    action: "delete",
    key: "user.delete",
  },
  {
    resource: "ticket",
    action: "create",
    key: "ticket.create",
  },
  {
    resource: "ticket",
    action: "read",
    key: "ticket.read",
  },
  {
    resource: "ticket",
    action: "update",
    key: "ticket.update",
  },
  {
    resource: "ticket",
    action: "assign",
    key: "ticket.assign",
  },
  {
    resource: "ticket",
    action: "close",
    key: "ticket.close",
  },
];

async function seed() {
  await AppDataSource.transaction(async () => {
    const existingPermissions = await permissionRepo.find();
    const existingKeys = new Set(existingPermissions.map((p) => p.key));
    const newPermissions = permissions.filter((p) => !existingKeys.has(p.key));
    if (newPermissions.length) {
      await permissionRepo.save(permissionRepo.create(newPermissions));
      log("info", `${newPermissions.length} permissions created`);
    }

    let role = await roleRepo.findOne({
      where: { name: "SUPER_ADMIN" },
    });

    if (!role) {
      role = await roleRepo.save({
        name: "SUPER_ADMIN",
        description: "Super Administrator",
      });

      log("info", "SUPER_ADMIN role created");
    }

    const allPermissions = await permissionRepo.find();

    for (const permission of allPermissions) {
      const exists = await rolePermissionRepo.findOne({
        where: {
          role: {
            id: role.id,
          },
          permission: {
            id: permission.id,
          },
        },
      });

      if (!exists) {
        await rolePermissionRepo.save({
          role,
          permission,
        });
      }
    }

    const user = await userRepo.findOne({
      where: {
        email: env.ADMIN_EMAIL.toLowerCase(),
      },
    });

    if (!user) {
      const passwordHash = await argon.hash(env.ADMIN_PASS);

      await userRepo.save({
        firstName: env.ADMIN_FNAME,
        lastName: env.ADMIN_LNAME,
        email: env.ADMIN_EMAIL.toLowerCase(),
        passwordHash,
        role,
        staffId: createStaffId(),
      });

      log("info", "SUPER_ADMIN user created");
    }
  });
}

export default seed;
