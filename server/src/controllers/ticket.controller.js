import log from "../helpers/log.js";
import { uploadToS3 } from "../helpers/fileUpload.js";
import {
  assignTicketService,
  createTicketService,
  deleteTicketService,
  getAllTicketsService,
  getMyTicketsService,
  getTicketByIdService,
  unassignTicketService,
  updateTicketService,
} from "../services/ticket.service.js";

export const createTicket = async (req, res) => {
  try {
    const ticketData = req.body;
    const files = req.files || [];
    if (files.length) {
      ticketData.attachments = (await Promise.all(files.map(uploadToS3))).map(
        (file) => file.url,
      );
    }

    const ticket = await createTicketService(req.user.sub, ticketData);

    log("info", "ticket created successfully", req?.ip);
    res.status(201).json({
      status: true,
      message: "ticket created successfully",
      result: { ticket },
    });
  } catch (error) {
    log("error", `${error.message || "Create ticket error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const getAllTickets = async (req, res) => {
  try {
    const { page, limit } = req.query;
    const query = { department: {} };
    if (req.query.status) {
      query.status = req.query.status;
    }
    if (req.query.priority) {
      query.priority = req.query.priority;
    }
    if (req.query.ticketId) {
      query.ticketId = req.query.ticketId;
    }
    if (req.query.title) {
      query.title = req.query.title;
    }
    if (req.query.departmentId) {
      query.department.id = req.query.departmentId;
    }

    const tickets = await getAllTicketsService(query, page, limit);
    res.status(200).json({
      status: true,
      message: "Tickets retrieved successfully",
      result: { tickets, page, limit, total: tickets.length },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Get all tickets error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const getMyTickets = async (req, res) => {
  try {
    const { page, limit, assigned } = req.query;

    const tickets = await getMyTicketsService(
      req.user.sub,
      page,
      limit,
      assigned,
    );
    res.status(200).json({
      status: true,
      message: "User tickets retrieved successfully",
      result: { tickets, page, limit, total: tickets.length },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Get my tickets error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;
    const ticket = await getTicketByIdService(id);

    res.status(200).json({
      status: true,
      message: "Ticket retrieved successfully",
      result: { ticket },
    });
  } catch (error) {
    log("error", `${error.message || "Get ticket error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedTicket = await updateTicketService(
      req.user.sub,
      id,
      updateData,
    );

    log("info", "Ticket updated successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Ticket updated successfully",
      result: { ticket: updatedTicket },
    });
  } catch (error) {
    log("error", `${error.message || "Update ticket error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteTicketService(id);

    log("info", "Ticket deleted successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    log("error", `${error.message || "Delete ticket error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const assignTicket = async (req, res) => {
  try {
    const { id } = req.params;
    let { assigneeId } = req.body;
    if (!assigneeId) {
      assigneeId = req.user.sub;
    }
    const updatedTicket = await assignTicketService(id, assigneeId);

    log("info", "Ticket assigned successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Ticket assigned successfully",
      result: { ticket: updatedTicket },
    });
  } catch (error) {
    log("error", `${error.message || "Assign ticket error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const unassignTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedTicket = await unassignTicketService(id);

    log("info", "Ticket unassigned successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Ticket unassigned successfully",
      result: { ticket: updatedTicket },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Unassign ticket error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};
