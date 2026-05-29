import { createHash } from "crypto";

export const createToken = () => {
  const data = `${Date.now()}-${Math.random()}`;
  const hash = createHash("sha256").update(data).digest("hex");

  return hash;
};
