const express = require('express');
const {
  getPosts,
  getPostById,
  createPost,
  toggleLike,
  toggleSave,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getPosts);
router.get('/:id', getPostById);
router.post('/', protect, upload.single('image'), createPost);
router.post('/:id/like', protect, toggleLike);
router.post('/:id/save', protect, toggleSave);

module.exports = router;
