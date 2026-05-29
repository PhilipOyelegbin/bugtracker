import zod from "zod";

export const CreateCommentDTO = zod.object({
  comment: zod.string().min(2).max(200),
  attachments: zod.file().optional(),
  note: zod.string().min(2).max(100).optional(),
});
