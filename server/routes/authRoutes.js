const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Register a new farmer
router.post('/register', registerUser);

// Login an existing user
router.post('/login', loginUser);

// Get currently logged-in user's details
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    user: req.user
  });
});

module.exports = router;