const Joi = require('joi');

const specialPricesValidationSchema = Joi.object({
  hotelId: Joi.string().required().error(new Error('Hotel ID is required')),
  startDate: Joi.date().required().error(new Error('Start date is required')),
  endDate: Joi.date().required().error(new Error('End date is required')),
  specialPrice: Joi.number().required().min(1).error(new Error('Special price must be a positive number')),
});

module.exports = { specialPricesValidationSchema };
