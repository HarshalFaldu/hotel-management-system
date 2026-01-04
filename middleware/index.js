module.exports = {
  ...require('./uploadFiles.middleware'),
  ...require('./validation.middleware'),
  ...require('./errorHandler.middleware'),
  ...require('./auth.middleware'),
};