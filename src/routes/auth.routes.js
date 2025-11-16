const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const authenticate = require('../middleware/auth.middleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/verify', authController.emailVerification);
router.get('/profile', authenticate, authController.profile);
module.exports = router;