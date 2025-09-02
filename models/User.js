const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    bio: { type: String },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // 👈 عشان ما يرجعش الباسورد في queries
    },
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },
  },
  { timestamps: true }
);

// 🔑 تشفير الباسورد قبل الحفظ
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next(); // لو الباسورد ما اتغيرش
  this.password = await bcrypt.hash(this.password, 12); // 12 rounds
  next();
});

// 🔑 مقارنة الباسورد وقت الـ login
userSchema.methods.correctPassword = async function (
  candidatePassword,
  userPassword
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = mongoose.model('User', userSchema);
