const Router = require('express').Router; 
const router = Router(); 
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Register a new user
router.post('/register', authController.register);

// Login an existing user
router.post('/login', authController.login);

// Logout a user
router.post('/logout', authMiddleware.authenticate, authController.logout);

// Get current user info
router.get('/me', authMiddleware.authenticate, authController.me);

module.exports = router;