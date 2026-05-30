const errorHandler = (err, req, res) => {
  console.error(err.stack);
  res
    .status(err.status)
    .json({ error: err.message || "Internal Server Error" });
};

export default errorHandler;
