import zod from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
  "video/mp4",
  "video/quicktime",
];

export const createTicketDTO = zod.object({
  title: zod.string().min(2).max(100),
  description: zod.string().min(2).max(200),
  status: zod
    .enum([
      "OPEN",
      "IN_PROGRESS",
      "AWAITING_USER_FEEDBACK",
      "USER_REPLY",
      "ON_HOLD",
      "ESCALATED",
      "ANSWERED",
      "RESOLVED",
      "CLOSED",
    ])
    .default("OPEN"),
  priority: zod.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  departmentId: zod.string().min(2).max(200),
  attachments: zod
    .array(
      zod
        .object({
          size: zod.number(),
          mimetype: zod.string(),
        })
        .refine(
          (file) => file.size <= MAX_FILE_SIZE,
          "Each file must be smaller than 10 MB",
        )
        .refine(
          (file) => ALLOWED_TYPES.includes(file.mimetype),
          "Invalid file type",
        ),
    )
    .max(5, "You can upload at most 5 files")
    .optional(),
});

export const updateTicketDTO = zod.object({
  title: zod.string().min(2).max(100).optional(),
  description: zod.string().min(2).max(200).optional(),
  status: zod
    .enum([
      "OPEN",
      "IN_PROGRESS",
      "AWAITING_USER_FEEDBACK",
      "USER_REPLY",
      "ON_HOLD",
      "ESCALATED",
      "ANSWERED",
      "RESOLVED",
      "CLOSED",
    ])
    .optional(),
  departmentId: zod.string().min(2).max(200).optional(),
  priority: zod.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
});

export const assignTicketDTO = zod.object({
  assigneeId: zod.string().min(2).max(200).optional(),
});
