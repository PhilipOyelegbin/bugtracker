import { createMessageQueue } from "../configs/rabbitmq.config.js";
import { createTicketId } from "../helpers/generateId.js";
import paginate from "../helpers/pagination.js";
import { departmentRepo, ticketRepo, userRepo } from "../repository/index.js";

export const createTicketService = async (userId, data) => {
  const existingDept = await departmentRepo.findOne({
    where: { id: data.departmentId },
  });
  if (!existingDept) {
    const err = new Error("Invalid department ID");
    err.status = 400;
    throw err;
  }

  const ticketId = await createTicketId();
  const ticket = ticketRepo.create({
    ...data,
    ticketId,
    reporter: { id: userId },
    department: existingDept,
  });

  await createMessageQueue(JSON.stringify(ticket));
  return await ticketRepo.save(ticket);
};

export const getAllTicketsService = async (query, page, limit) => {
  return await paginate(
    ticketRepo,
    query,
    { page, limit },
    {
      relations: { reporter: true, assignee: true, department: true },
    },
  );
};

export const getMyTicketsService = async (userId, page, limit, assigned) => {
  const query = { reporter: {}, assignee: {} };
  if (assigned === "true") {
    query.assignee = { id: userId };
  } else {
    query.reporter = { id: userId };
  }

  const ticket = await paginate(
    ticketRepo,
    query,
    { page, limit },
    {
      relations: { reporter: true, assignee: true, department: true },
    },
  );
  if (!ticket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }

  return ticket;
};

export const getTicketByIdService = async (id) => {
  const ticket = await ticketRepo.findOne({
    where: { id },
    relations: { reporter: true, assignee: true, department: true },
  });
  if (!ticket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }
  return ticket;
};

export const updateTicketService = async (userId, id, updateData) => {
  const user = await userRepo.findOne({
    where: { id: userId },
    relations: { department: true },
  });
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }

  const existingTicket = await ticketRepo.findOne({
    where: { id },
    relations: { department: true, assignee: true },
  });
  if (!existingTicket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }
  if (existingTicket.department.id !== user.department.id) {
    const err = new Error("You can only update tickets within your department");
    err.status = 403;
    throw err;
  }

  if (updateData.departmentId) {
    existingTicket.department = { id: updateData.departmentId };
  }

  Object.assign(existingTicket, { ...updateData });
  return await ticketRepo.save(existingTicket);
};

export const assignTicketService = async (id, assigneeId) => {
  const existingTicket = await ticketRepo.findOne({
    where: { id },
    relations: { department: true },
  });
  if (!existingTicket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }

  Object.assign(existingTicket, { assignee: { id: assigneeId } });
  return await ticketRepo.save(existingTicket);
};

export const unassignTicketService = async (id) => {
  const existingTicket = await ticketRepo.findOne({ where: { id } });
  if (!existingTicket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }

  Object.assign(existingTicket, { assignee: { id: null } });
  return await ticketRepo.save(existingTicket);
};

export const deleteTicketService = async (id) => {
  const ticket = await ticketRepo.findOne({ where: { id } });
  if (!ticket) {
    const err = new Error("Ticket not found");
    err.status = 404;
    throw err;
  }
  await ticketRepo.remove(ticket);
  return true;
};
