import cron from "node-cron";
import { sendIssueNotification } from "../services/notification.service.js";

export const notificationTask = cron.schedule(
  "15 * * * * *",
  sendIssueNotification,
  {
    scheduled: true,
    timezone: "Africa/Lagos",
  },
);
