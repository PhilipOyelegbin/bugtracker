import { AppDataSource } from "../configs/db.config.js";
import { departmentEntity } from "../entities/department.entity.js";

const departmentRepo = AppDataSource.getRepository(departmentEntity);

export const createDepartmentService = async (departmentData) => {
  const existingDepartment = await departmentRepo.findOne({
    where: { name: departmentData.name.toUpperCase() },
  });
  if (existingDepartment) {
    const err = new Error("Department name already exists");
    err.status = 400;
    throw err;
  }

  departmentData.name = departmentData.name.toUpperCase();

  const department = departmentRepo.create(departmentData);
  return await departmentRepo.save(department);
};

export const getAllDepartmentsService = async () => {
  return await departmentRepo.find({});
};

export const getDepartmentByIdService = async (id) => {
  const department = await departmentRepo.findOne({ where: { id } });
  if (!department) {
    const err = new Error("Department not found");
    err.status = 404;
    throw err;
  }
  return department;
};

export const updateDepartmentService = async (id, updateData) => {
  const existingDepartment = await departmentRepo.findOne({ where: { id } });
  if (!existingDepartment) {
    const err = new Error("Department not found");
    err.status = 404;
    throw err;
  }
  if (updateData.name && updateData.name !== existingDepartment.name) {
    const nameExists = await departmentRepo.findOne({
      where: { name: updateData.name.toUpperCase() },
    });
    if (nameExists) {
      const err = new Error("Department name already exists");
      err.status = 400;
      throw err;
    }
  }

  Object.assign(existingDepartment, updateData);
  return await departmentRepo.save(existingDepartment);
};

export const deleteDepartmentService = async (id) => {
  const department = await departmentRepo.findOne({ where: { id } });
  if (!department) {
    const err = new Error("Department not found");
    err.status = 404;
    throw err;
  }
  await departmentRepo.remove(department);
};
