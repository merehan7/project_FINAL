const jwt = require('jsonwebtoken');
const User = require('../models/User');

// دالة لتوليد التوكن
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// -----------------------------
// 🔹 Signup
// -----------------------------
exports.signup = async (req, res, next) => {
  try {
    const { name, email, password, bio, role } = req.body;

    // نتأكد الايميل مش مكرر
    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: 'Email already in use' });

    // نعمل اليوزر (الباسورد هيتشفر تلقائيًا من الـ model)
    const user = await User.create({ name, email, password, bio, role });

    const token = signToken(user._id);
    res.status(201).json({ status: 'success', token, data: { user } });
  } catch (err) {
    next(err);
  }
};

// -----------------------------
// 🔹 Login
// -----------------------------
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: 'Provide email and password' });

    // نجيب اليوزر + الباسورد المشفر
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.correctPassword(password, user.password))) {
      return res
        .status(401)
        .json({ message: 'Incorrect email or password' });
    }

    const token = signToken(user._id);
    res.json({ status: 'success', token, data: { user } });
  } catch (err) {
    next(err);
  }
};

// -----------------------------
// 🔹 Get Current User
// -----------------------------
exports.me = async (req, res) => {
  res.json({ status: 'success', data: { user: req.user } });
};

// -----------------------------
// 🔹 Seed Admin (أول ادمين)
// -----------------------------
exports.seedAdmin = async (req, res, next) => {
  try {
    const key = req.headers['x-admin-seed-key'];
    if (!key || key !== process.env.ADMIN_SEED_KEY) {
      return res
        .status(403)
        .json({ message: 'Invalid or missing seed key' });
    }

    const exists = await User.findOne({ role: 'admin' });
    if (exists)
      return res.status(400).json({ message: 'Admin already exists' });

    const user = await User.create({
      name: process.env.ADMIN_NAME || 'Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin',
    });

    res.status(201).json({ status: 'success', data: { admin: user } });
  } catch (err) {
    next(err);
  }
};
