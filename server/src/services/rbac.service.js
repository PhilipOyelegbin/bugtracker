import { In } from "typeorm";
import {
  roleRepo,
  permissionRepo,
  rolePermissionRepo,
} from "../repository/index.js";

// Permission Services
export async function createPermissionService(permissionData) {
  const permissionResource = permissionData.resource.toLowerCase();
  const permissionAction = permissionData.action.toLowerCase();

  const existingPermission = await permissionRepo.findOne({
    where: { key: `${permissionResource}.${permissionAction}` },
  });
  if (existingPermission) {
    const err = new Error("Permission key already exists");
    err.status = 400;
    throw err;
  }

  permissionData.resource = permissionResource;
  permissionData.action = permissionAction;
  permissionData.key = `${permissionResource}.${permissionAction}`;

  const permission = permissionRepo.create(permissionData);
  return await permissionRepo.save(permission);
}

export async function getAllPermissionsService() {
  return await permissionRepo.find({});
}

export async function getPermissionsByRoleIdService(roleId) {
  const role = await roleRepo.findOne({
    where: { id: roleId },
    relations: {
      rolePermissions: {
        permission: true,
      },
    },
  });
  if (!role) {
    const err = new Error("Role not found");
    err.status = 404;
    throw err;
  }

  return role.rolePermissions.map((rp) => rp.permission);
}

export async function getPermissionByIdService(id) {
  const permission = await permissionRepo.findOne({ where: { id } });
  if (!permission) {
    const err = new Error("Permission not found");
    err.status = 404;
    throw err;
  }
  return permission;
}

export async function updatePermissionService(id, updateData) {
  const existingPermission = await permissionRepo.findOne({ where: { id } });
  if (!existingPermission) {
    const err = new Error("Permission not found");
    err.status = 404;
    throw err;
  }
  if (
    (updateData.resource &&
      updateData.resource.toLowerCase() !== existingPermission.resource) ||
    (updateData.action &&
      updateData.action.toLowerCase() !== existingPermission.action)
  ) {
    const resource = updateData.resource
      ? updateData.resource.toLowerCase()
      : existingPermission.resource;
    const action = updateData.action
      ? updateData.action.toLowerCase()
      : existingPermission.action;
    const keyExists = await permissionRepo.findOne({
      where: { key: `${resource}.${action}` },
    });
    if (keyExists) {
      const err = new Error("Permission key already exists");
      err.status = 400;
      throw err;
    }
    existingPermission.key = `${resource}.${action}`;
  }

  Object.assign(existingPermission, updateData);
  return await permissionRepo.save(existingPermission);
}

export async function deletePermissionService(id) {
  const permission = await permissionRepo.findOne({ where: { id } });
  if (!permission) {
    const err = new Error("Permission not found");
    err.status = 404;
    throw err;
  }

  await permissionRepo.remove(permission);
}

// Role Services
export async function createRoleService(roleData) {
  const existingRole = await roleRepo.findOne({
    where: { name: roleData.name.toUpperCase() },
  });
  if (existingRole) {
    const err = new Error("Role name already exists");
    err.status = 400;
    throw err;
  }

  roleData.name = roleData.name.toUpperCase();

  const role = roleRepo.create(roleData);
  return await roleRepo.save(role);
}

export async function getAllRolesService() {
  let roles = await roleRepo.find({});
  roles = roles.filter((role) => role.name !== "SUPER_ADMIN");
  return roles;
}

export async function getRoleByIdService(id) {
  const role = await roleRepo.findOne({ where: { id } });
  if (!role) {
    const err = new Error("Role not found");
    err.status = 404;
    throw err;
  }
  return role;
}

export async function updateRoleService(id, updateData) {
  const existingRole = await roleRepo.findOne({ where: { id } });
  if (!existingRole) {
    const err = new Error("Role not found");
    err.status = 404;
    throw err;
  }
  if (updateData.name && updateData.name !== existingRole.name) {
    const nameExists = await roleRepo.findOne({
      where: { name: updateData.name.toUpperCase() },
    });
    if (nameExists) {
      const err = new Error("Role name already exists");
      err.status = 400;
      throw err;
    }
  }

  Object.assign(existingRole, updateData);
  return await roleRepo.save(existingRole);
}

export async function deleteRoleService(id) {
  const role = await roleRepo.findOne({ where: { id } });
  if (!role) {
    const err = new Error("Role not found");
    err.status = 404;
    throw err;
  }

  await roleRepo.remove(role);
}

export async function assignPermissionsToRoleService(roleId, permissionIds) {
  const role = await roleRepo.findOne({
    where: { id: roleId },
    relations: { rolePermissions: { permission: true } },
  });
  if (!role) {
    const err = new Error("Role not found");
    err.status = 404;
    throw err;
  }

  const existingPermissionIds = new Set(
    role.rolePermissions.map((rp) => rp.permission.id),
  );

  const permissions = await permissionRepo.findBy({ id: In(permissionIds) });
  if (permissions.length !== permissionIds.length) {
    const err = new Error("One or more permissions not found");
    err.status = 404;
    throw err;
  }

  const rolePermissions = permissions
    .filter((permission) => !existingPermissionIds.has(permission.id))
    .map((permission) =>
      rolePermissionRepo.create({
        role,
        permission,
      }),
    );
  return await rolePermissionRepo.save(rolePermissions);
}

export async function removePermissionsFromRoleService(roleId, permissionIds) {
  const role = await roleRepo.findOne({
    where: { id: roleId },
    relations: { rolePermissions: { permission: true } },
  });
  if (!role) {
    const err = new Error("Role not found");
    err.status = 404;
    throw err;
  }

  role.rolePermissions = role.rolePermissions.filter(
    (rp) => !permissionIds.includes(rp.permission.id),
  );
  return await roleRepo.save(role);
}
