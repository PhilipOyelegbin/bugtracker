import cron from "node-cron";
import { sendTicketNotification } from "../services/notification.service.js";

export const notificationTask = cron.schedule(
  "15 * * * * *",
  sendTicketNotification,
  {
    scheduled: true,
    timezone: "Africa/Lagos",
  },
);
