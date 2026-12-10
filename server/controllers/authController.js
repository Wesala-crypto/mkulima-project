
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generate authentication token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// REGISTER A NEW FARMER
const registerUser = async (req, res) => {
  try {
    const {
      fullName,
      name,
      email,
      phone,
      county,
      farmName,
      produce,
      password
    } = req.body;

    // Support both fullName and name from the frontend
    const farmerName = (fullName || name || '').trim();

    // Check required fields
    if (!farmerName || !email || !phone || !county || !password) {
      return res.status(400).json({
        message: 'Please fill in all required fields.'
      });
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters.'
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'An account with this email already exists.'
      });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create farmer account
    const user = await User.create({
      fullName: farmerName,
      email: normalizedEmail,
      phone: phone.trim(),
      county: county.trim(),
      farmName: (farmName || '').trim(),
      produce: (produce || '').trim(),
      password: hashedPassword,
      role: 'farmer'
    });

    // Generate login token
    const token = generateToken(user._id);

    return res.status(201).json({
      message: 'Farmer account created successfully!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        county: user.county,
        farmName: user.farmName,
        produce: user.produce,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Registration error:', error);

    return res.status(500).json({
      message: 'Unable to create account. Please try again.'
    });
  }
};

// LOGIN EXISTING USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required.'
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    // Compare entered password with stored hash
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password.'
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        county: user.county,
        farmName: user.farmName,
        produce: user.produce,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Login error:', error);

    return res.status(500).json({
      message: 'Unable to log in. Please try again.'
    });
  }
};

module.exports = {
  registerUser,
  loginUser
};
