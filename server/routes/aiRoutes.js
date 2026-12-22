const express = require('express');
const router = express.Router();
const authenticateUser = require('../middleware/authMiddleware');
const aiController = require('../controllers/aiController');

router.post('/generate-email', authenticateUser, aiController.generateEmail);
router.get('/history',authenticateUser,aiController.getHistory);

module.exports = router;