import {
  createDepartmentService,
  getAllDepartmentsService,
  getDepartmentByIdService,
  updateDepartmentService,
  deleteDepartmentService,
} from "../services/department.service.js";

export async function createDepartment(req, res) {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Department name is required" });
    }

    const department = await createDepartmentService({ name });
    res.status(201).json({
      message: "Department created successfully",
      result: { department },
    });
  } catch (error) {
    console.error("Create department error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function getAllDepartments(req, res) {
  try {
    const departments = await getAllDepartmentsService();
    res.status(200).json({
      message: "Departments retrieved successfully",
      result: { departments },
    });
  } catch (error) {
    console.error("Get all departments error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function getDepartmentById(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Department ID is required" });
    }

    const department = await getDepartmentByIdService(id);
    res.status(200).json({
      message: "Department retrieved successfully",
      result: { department },
    });
  } catch (error) {
    console.error("Get department by ID error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function updateDepartment(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Department ID is required" });
    }

    const updateData = {};
    if (req.body.name) updateData.name = req.body.name;

    const updatedDepartment = await updateDepartmentService(id, updateData);
    res.status(200).json({
      message: "Department updated successfully",
      result: { department: updatedDepartment },
    });
  } catch (error) {
    console.error("Update department error:", error);
    res.status(500).json({ message: error.message });
  }
}

export async function deleteDepartment(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Department ID is required" });
    }

    await deleteDepartmentService(id);
    res.status(200).json({
      message: "Department deleted successfully",
    });
  } catch (error) {
    console.error("Delete department error:", error);
    res.status(500).json({ message: error.message });
  }
}
