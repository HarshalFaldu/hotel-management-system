const Joi = require('joi');

const adminLoginSchema = Joi.object({
  email: Joi.string().email().required().error(new Error('Email is required')),
  password: Joi.string().required().error(new Error('Password is required'))
});

module.exports = { adminLoginSchema };