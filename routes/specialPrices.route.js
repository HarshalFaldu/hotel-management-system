const express = require('express');
const { createSpecialPrice } = require('../controllers');
const { checkAuth, validatePayload } = require('../middleware');
const { specialPricesValidationSchema } = require('../validators/');

const router = express.Router();

router.post('/', checkAuth, validatePayload(specialPricesValidationSchema), createSpecialPrice);

module.exports = router;
