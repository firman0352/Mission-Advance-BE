const { User } = require("../models");
const bcrypt = require("bcrypt");
const { Op } = require("sequelize");
const jwt = require("jsonwebtoken");
const appConfig = require("../config/appConfig");
const crypto = require("crypto");
const transporter = require("../utils").mailTransporter;
const multer = require("multer");

const register = async (userData) => {
  const { fullName, username, email, password } = userData;

  const existingUser = await User.findOne({
    where: { [Op.or]: [{ email }, { username }] },
  });

  if (existingUser) {
    throw new Error("Email or username already in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const token = crypto.randomUUID();

  const newUser = await User.create({
    fullName,
    username,
    email,
    passwordHash: hashedPassword,
    token,
  });

  try {
  await sendVerificationEmail(email, token);
  } catch (error) {
    console.error("Error sending verification email:", error.message, error.response);
    throw error;
  }

  return {
    id: newUser.id,
    fullName: newUser.fullName,
    username: newUser.username,
    email: newUser.email,
    avatar: newUser.avatar,
    isVerified: newUser.isVerified,
    createdAt: newUser.createdAt,
    updatedAt: newUser.updatedAt,
  };
};

const sendVerificationEmail = async (email, token) => {
  const verificationLink = `${appConfig.appUrl}/api/verify?token=${token}`;

  await transporter.sendMail({
    from: appConfig.smtpUser,
    to: email,
    subject: "Verify your email",
    html: `<p>Please verify your email by clicking the following link: <a href="${verificationLink}">${verificationLink}</a></p>`,
  });
};

const emailVerification = async (token) => {
  const user = await User.findOne({ where: { token } });
  if (!user) {
    throw new Error("Invalid verification token");
  }
  user.isVerified = true;
  user.token = null;
  await user.save();
};

const login = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("Email not registered");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error("Incorrect password");
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    appConfig.jwtSecret,
    { expiresIn: "1h" }
  );

  return { token };
};

const profile = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ["passwordHash", "token"] },
  });

  return user;
};

const uploadAvatar = async (userId, file) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new Error("User not found");
  }

  user.avatar = file.path;
  await user.save();
};

module.exports = {
  register,
  login,
  profile,
  emailVerification,
  uploadAvatar,
};
