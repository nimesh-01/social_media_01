const ImageKit = require("imagekit");
const dotenv = require("dotenv");

dotenv.config();

if (
  !process.env.IMAGEKIT_PUBLIC_KEY ||
  !process.env.IMAGEKIT_PRIVATE_KEY ||
  !process.env.IMAGEKIT_URL_ENDPOINTS
) {
  throw new Error("❌ ImageKit environment variables are missing");
}

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINTS,
});

/**
 * Upload a file to ImageKit
 * @param {Buffer|string} fileBuffer - File buffer or Base64 string
 * @param {string} originalname - Original file name
 * @param {string} folder - Folder name in ImageKit
 */
const uploadFile = (fileBuffer, originalname = "image.jpg", folder = "posts") => {
  return new Promise((resolve, reject) => {
    imagekit.upload(
      {
        file: fileBuffer,
        fileName: originalname,
        folder,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
  });
};

const uploadProfile = (fileBuffer, originalname = "image.jpg") => {
  return uploadFile(fileBuffer, originalname, "Profile");
};

const deleteFile = (fileId) => {
  return new Promise((resolve, reject) => {
    imagekit.deleteFile(fileId, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
  });
};

module.exports = {
  uploadProfile,
  uploadFile,
  deleteProfileImage: deleteFile,
  deletePost: deleteFile,
};
