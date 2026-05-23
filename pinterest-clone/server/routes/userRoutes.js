const express = require('express');
const { getProfile, toggleFollow } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:username', getProfile);
router.post('/:username/follow', protect, toggleFollow);

module.exports = router;
