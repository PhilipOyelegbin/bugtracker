import log from "../helpers/log.js";
import {
  createDepartmentService,
  getAllDepartmentsService,
  getDepartmentByIdService,
  updateDepartmentService,
  deleteDepartmentService,
} from "../services/department.service.js";

export async function createDepartment(req, res) {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res
        .status(400)
        .json({ status: false, message: "Department name is required" });
    }

    const department = await createDepartmentService({ name, description });

    log("info", `Department created: ${department.name}`, req?.ip);
    res.status(201).json({
      status: true,
      message: "Department created successfully",
      result: { department },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Create department error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function getAllDepartments(req, res) {
  try {
    const departments = await getAllDepartmentsService();
    res.status(200).json({
      status: true,
      message: "Departments retrieved successfully",
      result: { departments },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Get all departments error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function getDepartmentById(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ status: false, message: "Department ID is required" });
    }

    const department = await getDepartmentByIdService(id);
    res.status(200).json({
      status: true,
      message: "Department retrieved successfully",
      result: { department },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Get department by ID error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function updateDepartment(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ status: false, message: "Department ID is required" });
    }

    const updateData = {};
    if (req.body.name) updateData.name = req.body.name.toUpperCase();
    if (req.body.description) updateData.description = req.body.description;

    const updatedDepartment = await updateDepartmentService(id, updateData);

    log("info", `Department updated: ${updatedDepartment.name}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Department updated successfully",
      result: { department: updatedDepartment },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Update department error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function deleteDepartment(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ status: false, message: "Department ID is required" });
    }

    await deleteDepartmentService(id);

    log("info", `Department deleted: ${id}`, req?.ip);
    res.status(200).json({
      status: true,
      message: "Department deleted successfully",
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Delete department error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}
