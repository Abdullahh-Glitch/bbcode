// src/middlewares/validateSchema.js
// Universal Joi validator middleware

const ApiError = require('../utils/ApiError');

const validateSchema = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property], { abortEarly: false });

    if (error) {
      const formattedErrors = error.details.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      return next(new ApiError(400, 'Validation Error', formattedErrors));
    }

    next();
  };
};

module.exports = validateSchema;
