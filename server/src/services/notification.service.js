import env from "../configs/env.config.js";
import { consumeMessageQueue } from "../configs/rabbitmq.config.js";
import log from "../helpers/log.js";

export async function sendTicketNotification() {
  const mq = await consumeMessageQueue();
  if (!mq) {
    log("info", "No messages received from the queue.");
    return;
  }

  log(
    "info",
    `Received message from queue: ${mq?.response || mq?.description}`,
  );

  const alert = await fetch(env.SLACK_WEBHOOK_URL, {
    method: "POST",
    signal: AbortSignal.timeout(30000), // 30 seconds timeout
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: `
      :mega: New Ticket Alert\n\n
      Department: ${mq?.department.name}\n\n
      Description: ${mq?.response || mq?.description}
      `,
    }),
  });

  if (!alert.ok) {
    log(
      "error",
      `Failed to send notification to Slack: ${alert.status} - ${alert.statusText}`,
    );
    return;
  }

  log(
    "info",
    `Notification sent to Slack with status: ${alert.status} - ${alert.statusText}`,
  );
}
