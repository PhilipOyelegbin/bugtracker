import multer from "multer";
import s3Client from "../configs/s3.config.js";
import { env } from "../configs/env.config.js";
import { PutObjectCommand } from "@aws-sdk/client-s3";

export const fileUpload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
    files: 5, // Maximum of 5 files
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "video/mp4",
      "video/mpeg",
      "video/quicktime",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only image and video files are allowed"));
    }
    cb(null, true);
  },
});

export async function uploadToS3(file) {
  const randomString = Date.now();
  //   const fileContent = fs.readFileSync(file.path);

  await s3Client.send(
    new PutObjectCommand({
      Bucket: env.BUCKET_NAME,
      Key: `attachments/${randomString}-${file.originalname}`,
      Body: file.buffer,
      ContentType: file.mimetype,
    }),
  );
  return {
    url: `${env.BUCKET_PUBLIC_ENDPOINT}/attachments/${randomString}-${file.originalname}`,
  };
}
