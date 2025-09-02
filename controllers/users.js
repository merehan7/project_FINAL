const mongoose = require('mongoose');
const User = require('../models/User');

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({ status: 'success', results: users.length, data: { users } });
  } catch (err) { next(err); }
};

exports.getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid user id' });
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (req.user.role !== 'admin' && String(req.user._id) !== String(user._id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    res.json({ status: 'success', data: { user } });
  } catch (err) { next(err); }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid user id' });
    const isOwner = String(req.user._id) === id;
    const updates = {};
    const allowed = isOwner ? ['name', 'bio'] : ['name', 'bio', 'role'];
    for (const key of allowed) if (key in req.body) updates[key] = req.body[key];
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admin can update other users' });
    }
    const user = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ status: 'success', data: { user } });
  } catch (err) { next(err); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid user id' });
    if (req.user.role !== 'admin' && String(req.user._id) !== id) {
      return res.status(403).json({ message: 'Only admin or owner can delete this user' });
    }
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(204).json({ status: 'success', data: null });
  } catch (err) { next(err); }
};
