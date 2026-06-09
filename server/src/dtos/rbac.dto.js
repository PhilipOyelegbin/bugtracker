import zod from "zod";

export const createPermissionDTO = zod.object({
  resource: zod.string(),
  action: zod.string(),
});

export const updatePermissionDTO = zod.object({
  resource: zod.string().optional(),
  action: zod.string().optional(),
});

export const createRoleDTO = zod.object({
  name: zod.string(),
  description: zod.string().optional(),
});

export const updateRoleDTO = zod.object({
  name: zod.string().optional(),
  description: zod.string().optional(),
});

export const assignPermissionDTO = zod.object({
  roleId: zod.string(),
  permissionIds: zod.array(zod.string()),
});
