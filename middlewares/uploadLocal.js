const multer = require('multer');
const path = require('path');
const fs = require('fs');

const root = path.join(process.cwd(), 'uploads', 'posts');
if (!fs.existsSync(path.join(process.cwd(), 'uploads'))) fs.mkdirSync(path.join(process.cwd(), 'uploads'));
if (!fs.existsSync(root)) fs.mkdirSync(root, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, root),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `post-${Date.now()}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) return cb(null, true);
  cb(new Error('Only images are allowed'));
};

exports.uploadPostImage = multer({ storage, fileFilter }).single('image');
