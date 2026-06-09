import { ticketRepo, userRepo } from "../repository/index.js";

export const createStaffId = async () => {
  const sequence = (await userRepo.count()) + 1;
  const result = `OPERYN-${String(sequence).padStart(6, "0")}`;
  return result;
};

export const createTicketId = async () => {
  const sequence = (await ticketRepo.count()) + 1;
  const result = `TCK-${String(sequence).padStart(6, "0")}`;
  return result;
};
