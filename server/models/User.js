const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    county: {
      type: String,
      required: true,
      trim: true
    },

    farmName: {
      type: String,
      trim: true,
      default: ''
    },

    produce: {
      type: String,
      trim: true,
      default: ''
    },

    password: {
      type: String,
      required: true,
      minlength: 8
    },

    role: {
      type: String,
      enum: ['farmer', 'buyer', 'admin'],
      default: 'farmer'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('User', userSchema);