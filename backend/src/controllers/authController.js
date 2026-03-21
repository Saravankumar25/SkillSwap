const authService = require('../services/authService');
const jwtService = require('../services/jwtService');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Exchange Firebase ID token for JWT
 * @route   POST /api/auth/exchange-token
 * @access  Public
 */
exports.exchangeToken = async (req, res) => {
  try {
    const { idToken, profileData } = req.body;

    if (!idToken) {
      return errorResponse(res, 'Firebase ID token is required', 400);
    }

    // Verify Firebase ID token
    const firebaseUser = await authService.verifyFirebaseToken(idToken);
    const { uid, email } = firebaseUser;

    // Find or create user
    let user = await User.findOne({ firebaseUid: uid });

    if (!user) {
      // New user - create profile
      if (!profileData) {
        return errorResponse(
          res,
          'Profile data required for new users',
          400
        );
      }

      user = await User.create({
        firebaseUid: uid,
        email: email,
        displayName: profileData.displayName || firebaseUser.name || 'User',
        profilePicture: firebaseUser.picture || '',
        college: profileData.college,
        department: profileData.department,
        skills: profileData.skills || [],
        interests: profileData.interests || [],
        bio: profileData.bio || '',
      });

      console.log(`✅ New user created: ${email}`);
    }

    // Generate JWT
    const jwt = jwtService.generateToken({
      userId: user._id.toString(),
      firebaseUid: user.firebaseUid,
      email: user.email,
      role: user.role,
    });

    return successResponse(
      res,
      {
        token: jwt,
        user: {
          id: user._id,
          email: user.email,
          displayName: user.displayName,
          profilePicture: user.profilePicture,
          role: user.role,
          college: user.college,
          department: user.department,
          totalPoints: user.totalPoints,
          skills: user.skills,
          interests: user.interests,
        },
      },
      'Authentication successful',
      200
    );
  } catch (error) {
    console.error('Token exchange error:', error);
    return errorResponse(res, error.message, 401);
  }
};

/**
 * @desc    Get current authenticated user
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-__v');

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, { user }, 'User fetched successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Logout (client-side only, JWT stateless)
 * @route   POST /api/auth/logout
 * @access  Private
 */
exports.logout = async (req, res) => {
  // JWT is stateless, so logout is client-side only
  // Client should remove the token from storage
  return successResponse(res, null, 'Logged out successfully');
};
