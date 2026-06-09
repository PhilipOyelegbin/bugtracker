import zod from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
  "video/mp4",
  "video/quicktime",
];

export const createResponseDTO = zod.object({
  response: zod.string().min(2).max(250),
  ticketId: zod.string().min(2).max(100),
  note: zod.string().max(100).optional(),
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
