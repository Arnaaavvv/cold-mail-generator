const { rateLimit } = require('express-rate-limit');

const perIp = (limit) => rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { message: 'Too many requests, please try again in 15 minutes' }
});

exports.otpLimiter = perIp(10);
exports.resendLimiter = perIp(3);