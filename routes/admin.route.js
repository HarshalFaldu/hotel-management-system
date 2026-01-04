const express = require('express');
const { loginAdmin } = require('../controllers/admin.controller');
const { validatePayload } = require('../middleware');
const { adminLoginSchema } = require('../validators');

const router = express.Router();

router.post('/login', validatePayload(adminLoginSchema), loginAdmin);

module.exports = router;