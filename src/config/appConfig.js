require('dotenv').config();

module.exports = {
    appPort: process.env.PORT || 3000,
    appUrl: process.env.APP_URL || 'http://localhost:3000',

    jwtSecret: process.env.JWT_SECRET,

    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
};