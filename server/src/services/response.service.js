import { createMessageQueue } from "../configs/rabbitmq.config.js";
import { responseRepo, ticketRepo, userRepo } from "../repository/index.js";

export async function createResponseService(userId, bodyData) {
  const existingTicket = await ticketRepo.findOne({
    where: { id: bodyData.ticketId },
    relations: { department: true },
  });
  if (!existingTicket) {
    let error = new Error("Ticket does not exist");
    error.status = 404;
    throw error;
  }

  const newResponse = responseRepo.create({
    ...bodyData,
    ticket: { id: bodyData.ticketId },
    responder: { id: userId },
  });

  const user = await userRepo.findOne({
    where: { id: userId },
    relations: { role: true, department: true },
  });
  if (user && user.department.id !== existingTicket.department.id) {
    let error = new Error(
      "Ticket is not in your department, you cannot respond to it",
    );
    error.status = 403;
    throw error;
  }
  if (user && user.role.name === "EMPLOYEE") {
    await ticketRepo.save({
      ...existingTicket,
      status: "USER_REPLY",
    });
    await createMessageQueue(JSON.stringify(newResponse));
  } else {
    await ticketRepo.save({
      ...existingTicket,
      status: "ANSWERED",
    });
  }

  return await responseRepo.save(newResponse);
}

export async function getResponseService(ticketId) {
  return await responseRepo.find({
    where: { ticket: { id: ticketId } },
    loadEagerRelations: true,
    relations: { ticket: { department: true }, responder: true },
  });
}
