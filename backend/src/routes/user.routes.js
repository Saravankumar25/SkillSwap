const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyJWT } = require('../middleware/auth');

// All routes are protected
router.get('/profile', verifyJWT, userController.getProfile);
router.put('/profile', verifyJWT, userController.updateProfile);
router.get('/search', verifyJWT, userController.searchUsers);
router.get('/:userId', verifyJWT, userController.getUserById);

module.exports = router;
