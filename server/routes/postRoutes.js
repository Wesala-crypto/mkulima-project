
const express = require('express');
const router = express.Router();

// Import product post controllers
const {
  createPost,
  getPosts,
  getMyPosts,
  updatePost,
  deletePost
} = require('../controllers/postController');

// Import authentication middleware
const { protect } = require('../middleware/authMiddleware');

// Import image upload middleware
const upload = require('../config/upload');

// Get all active product posts
router.get('/', getPosts);

// Get posts belonging to logged-in farmer
router.get('/my-posts', protect, getMyPosts);

// Create a product post with an image
router.post('/', protect, upload.single('image'), createPost);

// Update an existing product post
router.put('/:id', protect, updatePost);

// Delete an existing product post
router.delete('/:id', protect, deletePost);

module.exports = router;
