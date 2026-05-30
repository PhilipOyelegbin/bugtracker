const validateSchema = (schema) => {
  return (req, res, next) => {
    const validate = schema.safeParse(req.body);

    if (!validate.success) {
      return res.status(400).json({
        status: validate.success,
        message: "Schema validation error",
        errors: JSON.parse(validate.error.message),
      });
    }

    next();
  };
};

export default validateSchema;
