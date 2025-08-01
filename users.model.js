const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' }, // e.g., 'user' or 'admin'
}, { timestamps: true });

const user = mongoose.model('User', UserSchema);
module.exports = user;