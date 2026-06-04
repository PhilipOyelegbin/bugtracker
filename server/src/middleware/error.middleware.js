import log from "../helpers/log.js";

const errorHandler = (err, req, res, next) => {
  void next;
  const status = err?.statusCode || err?.status || 500;
  log("error", `${err?.message || "Internal Server Error"}`, req?.ip);
  return res.status(status).json({
    status: false,
    message: err?.message || "Internal Server Error",
  });
};

export default errorHandler;
