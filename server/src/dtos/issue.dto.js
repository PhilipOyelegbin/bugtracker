import zod from "zod";

export const CreateIssueDTO = zod.object({
  title: zod.string().min(2).max(100),
  description: zod.string().min(2).max(200),
  status: zod
    .string()
    .enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"])
    .default("OPEN"),
  priority: zod.string().enum(["LOW", "MEDIUM", "HIGH"]).default("LOW"),
  attachments: zod.file().optional(),
});

export const UpdateIssueDTO = zod.object({
  title: zod.string().min(2).max(100).optional(),
  description: zod.string().min(2).max(200).optional(),
  status: zod
    .string()
    .enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"])
    .default("OPEN")
    .optional(),
  priority: zod
    .string()
    .enum(["LOW", "MEDIUM", "HIGH"])
    .default("LOW")
    .optional(),
  attachments: zod.file().optional(),
});
