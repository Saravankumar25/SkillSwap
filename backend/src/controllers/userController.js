const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-__v');

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, { user }, 'Profile fetched successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
exports.updateProfile = async (req, res) => {
  try {
    const {
      displayName,
      profilePicture,
      college,
      department,
      skills,
      interests,
      bio,
    } = req.body;

    const user = await User.findById(req.user.userId);

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    // Update fields if provided
    if (displayName) user.displayName = displayName;
    if (profilePicture !== undefined) user.profilePicture = profilePicture;
    if (college) user.college = college;
    if (department) user.department = department;
    if (skills) user.skills = skills;
    if (interests) user.interests = interests;
    if (bio !== undefined) user.bio = bio;

    await user.save();

    return successResponse(res, { user }, 'Profile updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get user by ID
 * @route   GET /api/users/:userId
 * @access  Private
 */
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select(
      'displayName email profilePicture college department skills interests bio totalPoints collaborationCount createdAt'
    );

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, { user }, 'User fetched successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Search users by skills
 * @route   GET /api/users/search?skills=javascript,react
 * @access  Private
 */
exports.searchUsers = async (req, res) => {
  try {
    const { skills, college, department } = req.query;

    let query = { isActive: true };

    // Search by skills
    if (skills) {
      const skillsArray = skills.split(',').map((s) => s.trim());
      query['skills.name'] = { $in: skillsArray };
    }

    // Filter by college
    if (college) {
      query.college = new RegExp(college, 'i');
    }

    // Filter by department
    if (department) {
      query.department = new RegExp(department, 'i');
    }

    const users = await User.find(query)
      .select(
        'displayName email profilePicture college department skills totalPoints collaborationCount'
      )
      .limit(50)
      .sort({ totalPoints: -1 });

    return successResponse(
      res,
      { users, count: users.length },
      'Users fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
