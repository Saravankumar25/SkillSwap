const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Get leaderboard (top users by points)
 * @route   GET /api/leaderboard?limit=100
 * @access  Private
 */
exports.getLeaderboard = async (req, res) => {
  try {
    const { limit = 100, college, department } = req.query;

    let query = { isActive: true };

    if (college) {
      query.college = new RegExp(college, 'i');
    }

    if (department) {
      query.department = new RegExp(department, 'i');
    }

    const users = await User.find(query)
      .select(
        'displayName profilePicture college department totalPoints pointsEarned collaborationCount createdAt'
      )
      .sort({ totalPoints: -1, collaborationCount: -1 })
      .limit(parseInt(limit));

    // Add rank to each user
    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      user,
    }));

    return successResponse(
      res,
      { leaderboard, count: leaderboard.length },
      'Leaderboard fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get current user's rank
 * @route   GET /api/leaderboard/me
 * @access  Private
 */
exports.getMyRank = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    // Count users with higher points
    const higherRankedCount = await User.countDocuments({
      isActive: true,
      $or: [
        { totalPoints: { $gt: user.totalPoints } },
        {
          totalPoints: user.totalPoints,
          collaborationCount: { $gt: user.collaborationCount },
        },
        {
          totalPoints: user.totalPoints,
          collaborationCount: user.collaborationCount,
          createdAt: { $lt: user.createdAt },
        },
      ],
    });

    const rank = higherRankedCount + 1;

    // Get total active users
    const totalUsers = await User.countDocuments({ isActive: true });

    return successResponse(
      res,
      {
        rank,
        totalUsers,
        user: {
          displayName: user.displayName,
          profilePicture: user.profilePicture,
          college: user.college,
          totalPoints: user.totalPoints,
          pointsEarned: user.pointsEarned,
          collaborationCount: user.collaborationCount,
        },
      },
      'Rank fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
