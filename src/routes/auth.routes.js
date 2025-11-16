const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const authenticate = require('../middleware/auth.middleware');
const upload = require('../middleware/multer.middleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/verify', authController.emailVerification);
router.get('/profile', authenticate, authController.profile);
router.patch('/upload-avatar', authenticate, upload.single('avatar'), authController.uploadAvatar);
module.exports = router;