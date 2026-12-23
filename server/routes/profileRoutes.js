const router = require('express').Router();
const authenticateUser = require('../middleware/authMiddleware');
const { getProfile, saveProfile } = require('../controllers/profileController');

router.use(authenticateUser);
router.get('/', getProfile);
router.put('/', saveProfile);

module.exports = router;