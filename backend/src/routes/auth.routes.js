const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyJWT } = require('../middleware/auth');

// Public routes
router.post('/exchange-token', authController.exchangeToken);

// Protected routes
router.get('/me', verifyJWT, authController.getCurrentUser);
router.post('/logout', verifyJWT, authController.logout);

module.exports = router;
