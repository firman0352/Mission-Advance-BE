const authService = require('../services/auth.service');

const register = async (req, res) => {
    try {
        const userData = req.body;
        if (!userData.fullName || !userData.username || !userData.email || !userData.password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const newUser = await authService.register(userData);
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const emailVerification = async (req, res) => {
    try {
        const { token } = req.query;
        await authService.emailVerification(token);
        res.status(200).json({ message: 'Email verified successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        const { token } = await authService.login(email, password);
        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const profile = async (req, res) => {
    try {
        const userId = req.user.id;
        const userProfile = await authService.profile(userId);
        res.status(200).json({ user: userProfile });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const uploadAvatar = async (req, res) => {
    try {
        const userId = req.user.id;
        const file = req.file;
        if (!file) {
            return res.status(400).json({ error: "No file uploaded" });
        }
        await authService.uploadAvatar(userId, file);
        res.status(200).json({ message: "Avatar uploaded successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    register,
    login,
    profile,
    emailVerification,
    uploadAvatar,
};