const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { otpLimiter, resendLimiter } = require('../middleware/rateLimiters');

router.post('/register', authController.registerUser);

router.post('/login', authController.login);

router.post('/resend-otp', resendLimiter, authController.resendOtp);

router.post('/verify-otp', otpLimiter, authController.verifyOtp);

module.exports = router;