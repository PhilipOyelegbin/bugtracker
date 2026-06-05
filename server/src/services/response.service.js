import { responseEntity } from "../entities/response.entity.js";
import { userEntity } from "../entities/user.entity.js";
import { issueEntity } from "../entities/issue.entity.js";
import { AppDataSource } from "../configs/db.config.js";
import { createMessageQueue } from "../configs/rabbitmq.config.js";

const responseRepo = AppDataSource.getRepository(responseEntity);
const userRepo = AppDataSource.getRepository(userEntity);
const issueRepo = AppDataSource.getRepository(issueEntity);

export async function createResponseService(userId, bodyData) {
  const existingIssue = await issueRepo.findOne({
    where: { id: bodyData.issueId },
  });
  if (!existingIssue) {
    let error = new Error("Issue does not exist");
    error.status = 404;
    throw error;
  }

  const newResponse = responseRepo.create({
    ...bodyData,
    issue: { id: bodyData.issueId },
    responder: { id: userId },
  });

  const user = await userRepo.findOne({ where: { id: userId } });
  if (user && user.role === "USER") {
    await issueRepo.save({
      ...existingIssue,
      status: "USER_REPLY",
    });
    await createMessageQueue(JSON.stringify(newResponse));
  } else {
    await issueRepo.save({
      ...existingIssue,
      status: "ANSWERED",
    });
  }

  return await responseRepo.save(newResponse);
}

export async function getResponseService(issueId) {
  return await responseRepo.find({
    where: { issue: { id: issueId } },
    loadEagerRelations: true,
    relations: { issue: true, responder: true },
  });
}
