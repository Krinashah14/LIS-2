const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

async function sendTempCredentials(toEmail, username, password) {
  const mailOptions = {
    from: `LIS System <${process.env.MAIL_USER}>`,
    to: toEmail,
    subject: "Your Temporary LIS Login",
    text: `Here are your login details:\nUsername: ${username}\nPassword: ${password}`,
  };

  return transporter.sendMail(mailOptions);
}

exports.sendTempCredentials = sendTempCredentials;

exports.sendOtpMail = async (email, otp) => {
  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: "LIS - Password Reset OTP",
    html: `
      <p>Hello,</p>
      <p>Your OTP for resetting your password is:</p>
      <h2>${otp}</h2>
      <p>This OTP is valid for 5 minutes.</p>
    `,
  });
};
