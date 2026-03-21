const express = require('express');
const router = express.Router();
const leaderboardController = require('../controllers/leaderboardController');
const { verifyJWT } = require('../middleware/auth');

// All routes are protected
router.get('/', verifyJWT, leaderboardController.getLeaderboard);
router.get('/me', verifyJWT, leaderboardController.getMyRank);

module.exports = router;
