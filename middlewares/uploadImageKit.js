const ImageKit = require('imagekit');
const path = require('path');
const fs = require('fs');

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

/**
 * Upload a single file from multer.memory to ImageKit.
 * Sets req.imageUrl on success.
 */
const uploadImageKit = () => {
  return async (req, res, next) => {
    try {
      if (!req.file) return next(); // image optional

      if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
        return next(new Error('ImageKit credentials are missing in .env'));
      }

      const result = await imagekit.upload({
        file: req.file.buffer,
        fileName: `${Date.now()}-${req.file.originalname}`,
        folder: '/uploads'
      });

      req.imageUrl = result.url;
      return next();
    } catch (err) {
      return next(err);
    }
  };
};

module.exports = uploadImageKit;
