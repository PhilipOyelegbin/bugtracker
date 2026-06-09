import log from "../helpers/log.js";
import {
  assignPermissionsToRoleService,
  createPermissionService,
  createRoleService,
  deletePermissionService,
  deleteRoleService,
  getAllPermissionsService,
  getAllRolesService,
  getPermissionByIdService,
  getPermissionsByRoleIdService,
  getRoleByIdService,
  removePermissionsFromRoleService,
  updatePermissionService,
  updateRoleService,
} from "../services/rbac.service.js";

// Permission controllers
export async function createPermission(req, res) {
  try {
    const { resource, action } = req.body;
    if (!resource || !action) {
      return res
        .status(400)
        .json({ error: "Resource and action are required" });
    }

    const permission = await createPermissionService({ resource, action });

    log("info", `Permission created: ${permission.key}`, req?.ip);
    res.status(201).json({
      status: true,
      message: "Permission created successfully",
      result: permission,
    });
  } catch (err) {
    log("error", `Error creating permission: ${err.message}`, req?.ip);
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function getAllPermissions(req, res) {
  try {
    const permissions = await getAllPermissionsService();
    res.status(200).json({
      status: true,
      message: "Permissions retrieved successfully",
      result: permissions,
    });
  } catch (err) {
    log("error", `Error fetching permissions: ${err.message}`, req?.ip);
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function getPermissionById(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Permission ID is required" });
    }

    const permission = await getPermissionByIdService(id);
    res.status(200).json({
      status: true,
      message: "Permission retrieved successfully",
      result: permission,
    });
  } catch (err) {
    log(
      "error",
      `Error fetching permission ${req.params.id}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function updatePermission(req, res) {
  try {
    const { id } = req.params;
    const { resource, action } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Permission ID is required" });
    }

    if (!resource && !action) {
      return res
        .status(400)
        .json({ error: "At least one of resource or action is required" });
    }

    const updateData = {};
    if (resource) updateData.resource = resource;
    if (action) updateData.action = action;

    const updatedPermission = await updatePermissionService(id, updateData);

    log("info", `Permission updated: ${updatedPermission.key}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Permission updated successfully",
      result: updatedPermission,
    });
  } catch (err) {
    log(
      "error",
      `Error updating permission ${req.params.id}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function deletePermission(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Permission ID is required" });
    }

    await deletePermissionService(id);

    log("info", `Permission deleted: ${id}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Permission deleted successfully",
    });
  } catch (err) {
    log(
      "error",
      `Error deleting permission ${req.params.id}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

// Role controllers
export async function createRole(req, res) {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: "Role name is required" });
    }

    const role = await createRoleService({ name, description });

    log("info", `Role created: ${role.name}`, req?.ip);
    res.status(201).json({
      status: true,
      message: "Role created successfully",
      result: role,
    });
  } catch (err) {
    log("error", `Error creating role: ${err.message}`, req?.ip);
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function getAllRoles(req, res) {
  try {
    const roles = await getAllRolesService();
    res.status(200).json({
      status: true,
      message: "Roles retrieved successfully",
      result: roles,
    });
  } catch (err) {
    log("error", `Error fetching roles: ${err.message}`, req?.ip);
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function getRoleById(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Role ID is required" });
    }

    const role = await getRoleByIdService(id);
    res.status(200).json({
      status: true,
      message: "Role retrieved successfully",
      result: role,
    });
  } catch (err) {
    log(
      "error",
      `Error fetching role ${req.params.id}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function updateRole(req, res) {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Role ID is required" });
    }

    if (!name && !description) {
      return res
        .status(400)
        .json({ error: "At least one of name or description is required" });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;

    const updatedRole = await updateRoleService(id, updateData);

    log("info", `Role updated: ${updatedRole.name}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Role updated successfully",
      result: updatedRole,
    });
  } catch (err) {
    log(
      "error",
      `Error updating role ${req.params.id}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function deleteRole(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Role ID is required" });
    }

    await deleteRoleService(id);

    log("info", `Role deleted: ${id}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Role deleted successfully",
    });
  } catch (err) {
    log(
      "error",
      `Error deleting role ${req.params.id}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

// Additional RBAC controllers can be added here as needed
export async function getPermissionsByRoleId(req, res) {
  try {
    const { roleId } = req.params;
    if (!roleId) {
      return res.status(400).json({ error: "Role ID is required" });
    }

    const permissions = await getPermissionsByRoleIdService(roleId);
    res.status(200).json({
      status: true,
      message: "Permissions retrieved successfully",
      result: permissions,
    });
  } catch (err) {
    log(
      "error",
      `Error fetching permissions for role ${req.params.roleId}: ${err.message}`,
      req?.ip,
    );
    res.status(err.status || 500).json({ status: false, message: err.message });
  }
}

export async function assignPermissionsToRole(req, res) {
  try {
    const { roleId, permissionIds } = req.body;
    if (!roleId || !permissionIds || !Array.isArray(permissionIds)) {
      return res
        .status(400)
        .json({ error: "Role ID and permission IDs array are required" });
    }

    const updatedRole = await assignPermissionsToRoleService(
      roleId,
      permissionIds,
    );

    log("info", `Permissions assigned to role ${updatedRole.name}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Permissions assigned to role successfully",
      result: updatedRole,
    });
  } catch (error) {
    log(
      "error",
      `Error assigning permissions to role ${req.params.roleId}: ${error.message}`,
      req?.ip,
    );
    res
      .status(error.status || 500)
      .json({ status: false, message: error.message });
  }
}

export async function removePermissionsFromRole(req, res) {
  try {
    const { roleId, permissionIds } = req.body;
    if (!roleId || !permissionIds || !Array.isArray(permissionIds)) {
      return res
        .status(400)
        .json({ error: "Role ID and permission IDs array are required" });
    }

    const updatedRole = await removePermissionsFromRoleService(
      roleId,
      permissionIds,
    );

    log("info", `Permissions removed from role ${updatedRole.name}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Permissions removed from role successfully",
      result: updatedRole,
    });
  } catch (error) {
    log(
      "error",
      `Error removing permissions from role ${req.params.roleId}: ${error.message}`,
      req?.ip,
    );
    res
      .status(error.status || 500)
      .json({ status: false, message: error.message });
  }
}
