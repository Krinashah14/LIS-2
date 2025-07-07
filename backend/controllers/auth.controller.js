const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendTempCredentials , sendOtpMail  } = require('../utils/mailer');

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(404).send({ error: 'User not found' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).send({ error: 'Incorrect password' });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

  res.send({
    token,
    user: {
      name: user.fname + ' ' + user.lname,
      email: user.email
    }
  });
};

exports.register = async (req, res) => {
  try {
    const { fname, lname, email, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ error: 'Email already registered' });

    const tempUsername = `LIS${Math.floor(100000 + Math.random() * 900000)}`;
    const tempPassword = Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const user = new User({
      fname,
      lname,
      email,
      phone,
      username: tempUsername,
      password: hashedPassword
    });

    await user.save();

    // Send email
    await sendTempCredentials(email, tempUsername, tempPassword);

    res.status(201).json({ message: 'Temporary username and password sent to your email.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
};

exports.forgotPassword = async (req, res) => {
  const { type, value } = req.body;
  const user = await User.findOne(type === 'email' ? { email: value } : { phone: value });
  if (!user) return res.status(404).send({ error: 'User not found' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.resetOTP = otp;
  user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
  await user.save();

  try {
    if (type === 'email') {
      await sendOtpMail(value, otp);
    }
    res.send({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Failed to send OTP email:', error.message);
    res.status(500).json({ error: 'Failed to send OTP email' });
  }
};

