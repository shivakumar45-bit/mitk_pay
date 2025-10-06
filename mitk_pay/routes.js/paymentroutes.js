const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/paymentController');

router.post('/razorpay', createOrder);

module.exports = router;
