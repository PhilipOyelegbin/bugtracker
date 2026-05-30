import { AppDataSource } from "../configs/db.config.js";
import { departmentEntity } from "../entities/department.entity.js";

const departmentRepo = AppDataSource.getRepository(departmentEntity);

export const createDepartmentService = async (departmentData) => {
  const existingDepartment = await departmentRepo.findOne({
    where: { name: departmentData.name.toUpperCase() },
  });
  if (existingDepartment) {
    throw new Error("Department name already exists");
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
    throw new Error("Department not found");
  }
  return department;
};

export const updateDepartmentService = async (id, updateData) => {
  const existingDepartment = await departmentRepo.findOne({ where: { id } });
  if (!existingDepartment) {
    throw new Error("Department not found");
  }
  if (updateData.name && updateData.name !== existingDepartment.name) {
    const nameExists = await departmentRepo.findOne({
      where: { name: updateData.name.toUpperCase() },
    });
    if (nameExists) {
      throw new Error("Department name already exists");
    }
  }

  Object.assign(existingDepartment, updateData);
  return await departmentRepo.save(existingDepartment);
};

export const deleteDepartmentService = async (id) => {
  const department = await departmentRepo.findOne({ where: { id } });
  if (!department) {
    throw new Error("Department not found");
  }
  await departmentRepo.remove(department);
};
