const Joi = require('joi');

const hotelValidationSchema = Joi.object({
  name: Joi.string().required().min(3).max(100).error(new Error('Hotel name is required and must be between 3 and 100 characters')),
  location: Joi.array().items(Joi.number().required()).length(2).required().error(new Error('Location is required and must be an array of [longitude, latitude]')),
  photos: Joi.array().items(Joi.string().uri()).error(new Error('Photos must be an array of valid URLs')),
  defaultPrice: Joi.number().required().min(1).error(new Error('Default price is required and must be a positive number')),
});

const collectHotelValidationSchema = Joi.object({
  latitude: Joi.number().required().error(new Error('Latitude is required and must be a number')),
  longitude: Joi.number().required().error(new Error('Longitude is required and must be a number')),
  startDate: Joi.date().required().error(new Error('Start date is required')),
  endDate: Joi.date().required().error(new Error('End date is required')),
  search: Joi.string().allow('').optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).optional(),
});

module.exports = { hotelValidationSchema, collectHotelValidationSchema };
