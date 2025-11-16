const nodemailer = require("nodemailer");
const appConfig = require("../config/appConfig");

const transporter = nodemailer.createTransport({
  host: appConfig.smtpHost,
  port: appConfig.smtpPort,
  secure: false,
  auth: {
    user: appConfig.smtpUser,
    pass: appConfig.smtpPass,
  },
});

module.exports = transporter;