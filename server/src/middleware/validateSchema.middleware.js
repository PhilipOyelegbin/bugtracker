import * as zod from "zod";

const validateSchema = (schema) => {
  return async (req, res, next) => {
    try {
      const validatedData = await schema.parseAsync(req.body);

      req.body = validatedData;
      next();
    } catch (error) {
      if (error instanceof zod.ZodError) {
        const errors = error.issues?.map((issue) => ({
          path: issue.path,
          message: issue.message,
        }));
        return res.status(400).json({ status: false, errors });
      }
      next(error);
    }
  };
};

export default validateSchema;

// Alternative simpler version without async/await, but less detailed error messages

// const validateSchema = (schema) => {
//   return (req, res, next) => {
//     const validate = schema.safeParse(req.body);
//     let msgs = [];

//     if (!validate.success) {
//       for (const msg of JSON.parse(validate.error?.message) || []) {
//         msgs.push(msg.message);
//       }
//       return res.status(400).json({
//         status: false,
//         errors: msgs,
//         message: `Schema validation error: ${msgs[0]}`,
//       });
//     }

//     next();
//   };
// };

// export default validateSchema;
