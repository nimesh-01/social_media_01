const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fname: {
      type: String,
      trim: true,
    },
    lname: {
      type: String,
      trim: true,
    },
    email_id: {
      type: String,
      unique: true,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      unique: true,
      required: [true, 'Username is required'],
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    profile_img: {
      type: String,
      default: '',
    },
    profile_img_id: {
      type: String,
      default: '',
    },
  },
  { timestamps: true } // Adds createdAt & updatedAt automatically
);

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;
