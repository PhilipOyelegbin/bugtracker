import { Client } from "postmark";
import { env } from "./env.config.js";

const client = new Client(`${env.POSTMARK_API_KEY}`);

async function sendMail(recipient, subject, message) {
  const mailResponse = await client.sendEmail({
    From: `${env.EMAIL}`,
    To: recipient,
    Subject: subject,
    HtmlBody: message,
  });
  if (mailResponse.ErrorCode !== 0) {
    throw new Error(`Error sending email: ${mailResponse.Message}`);
  }

  return {
    message: "Email sent successfully",
    messageID: mailResponse.MessageID,
    recipient: mailResponse.To,
    submittedAt: mailResponse.SubmittedAt,
  };
}

export default sendMail;
