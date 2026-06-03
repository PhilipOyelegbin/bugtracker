import zod from "zod";

export const createResponseDTO = zod.object({
  response: zod.string().min(2).max(250),
  attachments: zod.array(zod.string().url()).optional(),
  note: zod.string().min(2).max(100).optional(),
});
