import { uploadToS3 } from "../helpers/fileUpload.js";
import log from "../helpers/log.js";
import {
  createResponseService,
  getResponseService,
} from "../services/response.service.js";

export async function createResponse(req, res) {
  try {
    const replyData = req.body;
    const files = req.files || [];
    if (files.length) {
      replyData.attachments = (await Promise.all(files.map(uploadToS3))).map(
        (file) => file.url,
      );
    }

    const reply = await createResponseService(req.user.sub, replyData);

    log("info", "Reply created successfully", req?.ip);
    res.status(201).json({
      status: true,
      message: "Reply created successfully",
      result: { reply },
    });
  } catch (error) {
    log("error", `${error.message || "Create reply error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}

export async function getResponse(req, res) {
  try {
    const { ticketId } = req.params;
    if (!ticketId) {
      return res
        .status(400)
        .json({ status: false, message: "Ticket ID is required" });
    }
    const replies = await getResponseService(ticketId);

    res.status(200).json({
      status: true,
      message: "Replies retrieved successfully",
      result: replies,
    });
  } catch (error) {
    log("error", `${error.message || "Get replies error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
}
