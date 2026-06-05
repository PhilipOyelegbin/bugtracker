import amqp from "amqplib";
import { env } from "./env.config.js";

export async function createMessageQueue(msg) {
  const connection = await amqp.connect(env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  const queue = "New Issue Alert";

  await channel.assertQueue(queue, {
    durable: true,
    arguments: { "x-queue-type": "quorum" },
  });

  await channel.sendToQueue(queue, Buffer.from(msg));

  setTimeout(function () {
    connection.close();
  }, 500);
}

export async function consumeMessageQueue() {
  let message;
  const connection = await amqp.connect(env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  const queue = "New Issue Alert";

  await channel.assertQueue(queue, {
    durable: true,
    arguments: { "x-queue-type": "quorum" },
  });

  await channel.consume(queue, function (msg) {
    message = JSON.parse(msg.content.toString());
    channel.ack(msg);
  });

  setTimeout(function () {
    connection.close();
  }, 500);

  return message;
}
