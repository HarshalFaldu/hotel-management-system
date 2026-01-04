const Joi = require('joi');
const _ = require('lodash');

const validatePayload = (schema) => {
  return (req, res, next) => {
    const data = _.merge(req.body, req.query, req.params);
    const { error } = schema.validate(data);
    req.validatedPayload = data;

    if (error) {
      console.log(error)
      return res.status(400).json({
        message: 'Validation failed',
        detail: error.message
      });
    }
    next();
  };
};

module.exports = { validatePayload };