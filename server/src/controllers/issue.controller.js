import log from "../helpers/log.js";
import { uploadToS3 } from "../helpers/fileUpload.js";
import {
  assignIssueService,
  createIssueService,
  deleteIssueService,
  getAllIssuesService,
  getIssueByIdService,
  getMyIssueService,
  unassignIssueService,
  updateIssueService,
} from "../services/issue.service.js";

export const createIssue = async (req, res) => {
  try {
    const issueData = req.body;
    const files = req.files || [];
    if (files.length) {
      issueData.attachments = (await Promise.all(files.map(uploadToS3))).map(
        (file) => file.url,
      );
    }

    const issue = await createIssueService(req.user.sub, issueData);

    log("info", "Issue created successfully", req?.ip);
    res.status(201).json({
      status: true,
      message: "Issue created successfully",
      result: { issue },
    });
  } catch (error) {
    log("error", `${error.message || "Create issue error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const getAllIssues = async (req, res) => {
  try {
    const { page, limit } = req.query;
    const query = {};
    if (req.query.status) {
      query.status = req.query.status;
    }
    if (req.query.priority) {
      query.priority = req.query.priority;
    }
    if (req.query.issueId) {
      query.issueId = req.query.issueId;
    }
    if (req.query.title) {
      query.title = req.query.title;
    }

    const issues = await getAllIssuesService(query, page, limit);
    res.status(200).json({
      status: true,
      message: "Issues retrieved successfully",
      result: { issues, page, limit, total: issues.length },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Get all issues error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const getMyIssues = async (req, res) => {
  try {
    const { page, limit } = req.query;

    const issues = await getMyIssueService(req.user.sub, page, limit);
    res.status(200).json({
      status: true,
      message: "User issues retrieved successfully",
      result: { issues, page, limit, total: issues.length },
    });
  } catch (error) {
    log("error", `${error.message || "Get my issues error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const getIssueById = async (req, res) => {
  try {
    const { id } = req.params;
    const issue = await getIssueByIdService(id);

    res.status(200).json({
      status: true,
      message: "Issue retrieved successfully",
      result: { issue },
    });
  } catch (error) {
    log("error", `${error.message || "Get issue error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const updateIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedIssue = await updateIssueService(id, updateData);

    log("info", "Issue updated successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Issue updated successfully",
      result: { issue: updatedIssue },
    });
  } catch (error) {
    log("error", `${error.message || "Update issue error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const deleteIssue = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteIssueService(id);

    log("info", "Issue deleted successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Issue deleted successfully",
    });
  } catch (error) {
    log("error", `${error.message || "Delete issue error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const assignIssue = async (req, res) => {
  try {
    const { id } = req.params;
    let { assigneeId } = req.body;
    if (!assigneeId) {
      assigneeId = req.user.sub;
    }
    const updatedIssue = await assignIssueService(id, assigneeId);

    log("info", "Issue assigned successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Issue assigned successfully",
      result: { issue: updatedIssue },
    });
  } catch (error) {
    log("error", `${error.message || "Assign issue error occurred"}`, req?.ip);
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};

export const unassignIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedIssue = await unassignIssueService(id);

    log("info", "Issue unassigned successfully", req?.ip);
    res.status(200).json({
      status: true,
      message: "Issue unassigned successfully",
      result: { issue: updatedIssue },
    });
  } catch (error) {
    log(
      "error",
      `${error.message || "Unassign issue error occurred"}`,
      req?.ip,
    );
    res.status(error.status || error.statusCode || 500).json({
      status: false,
      message: error.message,
    });
  }
};
