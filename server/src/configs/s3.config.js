import { S3Client } from "@aws-sdk/client-s3";
import { env } from "./env.config.js";

const s3Client = new S3Client({
  region: env.BUCKET_REGION,
  endpoint: env.BUCKET_PRIVATE_ENDPOINT,
  credentials: {
    accessKeyId: env.BUCKET_ACCESS_KEY,
    secretAccessKey: env.BUCKET_SECRET_KEY,
  },
});

export default s3Client;
