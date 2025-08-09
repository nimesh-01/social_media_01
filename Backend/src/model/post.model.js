const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    caption: {
      type: String,
      default: '',
      trim: true,
    },
    image_id: {
      type: String,
      required: [true, 'Image ID is required'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Must match the user model name exactly
      required: true,
    },
  },
  { timestamps: true }
);

const postModel = mongoose.model('Post', postSchema);

module.exports = postModel;
