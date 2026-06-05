import { AppDataSource } from "../configs/db.config.js";
import { createMessageQueue } from "../configs/rabbitmq.config.js";
import { issueEntity } from "../entities/issue.entity.js";
import { createIssueId } from "../helpers/generateId.js";
import paginate from "../helpers/pagination.js";

const issueRepo = AppDataSource.getRepository(issueEntity);

export const createIssueService = async (userId, data) => {
  const issueId = createIssueId();
  const issue = issueRepo.create({
    ...data,
    issueId,
    reporter: { id: userId },
  });

  await createMessageQueue(JSON.stringify(issue));

  return await issueRepo.save(issue);
};

export const getAllIssuesService = async (query, page, limit) => {
  return await paginate(
    issueRepo,
    query,
    { page, limit },
    {
      relations: { reporter: true, assignee: true },
    },
  );
};

export const getMyIssueService = async (userId, page, limit) => {
  const issue = await paginate(
    issueRepo,
    { reporter: { id: userId } },
    { page, limit },
    {
      relations: { reporter: true, assignee: true },
    },
  );
  if (!issue) {
    const err = new Error("Issue not found");
    err.status = 404;
    throw err;
  }
  return issue;
};

export const getIssueByIdService = async (id) => {
  const issue = await issueRepo.findOne({
    where: { id },
    relations: { reporter: true, assignee: true },
  });
  if (!issue) {
    const err = new Error("Issue not found");
    err.status = 404;
    throw err;
  }
  return issue;
};

export const updateIssueService = async (id, updateData) => {
  const existingIssue = await issueRepo.findOne({ where: { id } });
  if (!existingIssue) {
    const err = new Error("Issue not found");
    err.status = 404;
    throw err;
  }

  Object.assign(existingIssue, { ...updateData });
  return await issueRepo.save(existingIssue);
};

export const assignIssueService = async (id, assigneeId) => {
  const existingIssue = await issueRepo.findOne({ where: { id } });
  if (!existingIssue) {
    const err = new Error("Issue not found");
    err.status = 404;
    throw err;
  }

  Object.assign(existingIssue, { assignee: { id: assigneeId } });
  return await issueRepo.save(existingIssue);
};

export const unassignIssueService = async (id) => {
  const existingIssue = await issueRepo.findOne({ where: { id } });
  if (!existingIssue) {
    const err = new Error("Issue not found");
    err.status = 404;
    throw err;
  }

  Object.assign(existingIssue, { assignee: { id: null } });
  return await issueRepo.save(existingIssue);
};

export const deleteIssueService = async (id) => {
  const issue = await issueRepo.findOne({ where: { id } });
  if (!issue) {
    const err = new Error("Issue not found");
    err.status = 404;
    throw err;
  }
  await issueRepo.remove(issue);
  return true;
};
