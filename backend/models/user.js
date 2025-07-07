const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fname: String,
  lname: String,
  email: { type: String, unique: true },
  phone: String,
  username: { type: String, unique: true },
  password: String,
  resetOTP: String,
  otpExpires: Date
});

module.exports = mongoose.model('User', userSchema);