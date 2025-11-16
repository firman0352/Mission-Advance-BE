const { User } = require("../models");
const bcrypt = require("bcrypt");
const { Op } = require("sequelize");
const jwt = require("jsonwebtoken");
const appConfig = require("../config/appConfig");

const register = async (userData) => {
  const { fullName, username, email, password } = userData;

  const existingUser = await User.findOne({
    where: { [Op.or]: [{ email }, { username }] },
  });

  if (existingUser) {
    throw new Error("Email or username already in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    fullName,
    username,
    email,
    passwordHash: hashedPassword,
  });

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

module.exports = {
  register,
  login,
  profile,
};
