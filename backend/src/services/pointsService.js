const User = require('../models/User');
const Project = require('../models/Project');
const Collaboration = require('../models/Collaboration');
const mongoose = require('mongoose');

/**
 * Award points to a collaborator (with transaction support)
 * @param {String} collaborationId - Collaboration ID
 * @param {Number} pointsToAward - Points to award
 * @returns {Object} Updated collaboration, owner, and collaborator
 */
const awardPoints = async (collaborationId, pointsToAward) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const collaboration = await Collaboration.findById(collaborationId).session(session);
    
    if (!collaboration) {
      throw new Error('Collaboration not found');
    }

    if (collaboration.status === 'completed') {
      throw new Error('Points already awarded for this collaboration');
    }

    const project = await Project.findById(collaboration.projectId).session(session);
    const owner = await User.findById(project.ownerId).session(session);
    const collaborator = await User.findById(collaboration.applicantId).session(session);

    // Validate owner has enough points
    if (owner.totalPoints < pointsToAward) {
      throw new Error('Insufficient points');
    }

    // Transfer points
    owner.totalPoints -= pointsToAward;
    owner.pointsSpent += pointsToAward;

    collaborator.totalPoints += pointsToAward;
    collaborator.pointsEarned += pointsToAward;
    collaborator.collaborationCount += 1;

    // Update collaboration
    collaboration.pointsAwarded = pointsToAward;
    collaboration.status = 'completed';
    collaboration.completedAt = new Date();

    // Save all changes
    await owner.save({ session });
    await collaborator.save({ session });
    await collaboration.save({ session });

    await session.commitTransaction();

    return { owner, collaborator, collaboration };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

/**
 * Deduct points from user (for project creation)
 * @param {String} userId - User ID
 * @param {Number} points - Points to deduct
 * @returns {Object} Updated user
 */
const deductPoints = async (userId, points) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  if (user.totalPoints < points) {
    throw new Error('Insufficient points');
  }

  user.totalPoints -= points;
  user.pointsSpent += points;
  await user.save();

  return user;
};

/**
 * Refund points to user (if project is cancelled)
 * @param {String} userId - User ID
 * @param {Number} points - Points to refund
 * @returns {Object} Updated user
 */
const refundPoints = async (userId, points) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  user.totalPoints += points;
  user.pointsSpent -= points;
  await user.save();

  return user;
};

module.exports = {
  awardPoints,
  deductPoints,
  refundPoints,
};
