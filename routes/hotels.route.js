const express = require('express');
const { createHotel, collectHotels } = require('../controllers');
const { validatePayload } = require('../middleware/index');
const { upload, checkAuth } = require('../middleware');
const{ hotelValidationSchema, collectHotelValidationSchema } = require('../validators/index');

const router = express.Router();

router.post('/', checkAuth, upload, validatePayload(hotelValidationSchema), createHotel);
router.get('/', validatePayload(collectHotelValidationSchema), collectHotels)

module.exports = router;
