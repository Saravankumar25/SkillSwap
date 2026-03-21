const Collaboration = require('../models/Collaboration');
const Project = require('../models/Project');
const User = require('../models/User');
const pointsService = require('../services/pointsService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Apply to collaborate on a project
 * @route   POST /api/collaborations/apply
 * @access  Private
 */
exports.applyToProject = async (req, res) => {
  try {
    const { projectId, message, relevantSkills } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    // Check if project is still open
    if (project.status !== 'open') {
      return errorResponse(res, 'Project is not accepting applications', 400);
    }

    // Check if user is the owner
    if (project.ownerId.toString() === req.user.userId) {
      return errorResponse(res, 'Cannot apply to your own project', 400);
    }

    // Check if project is full
    const acceptedCount = project.collaborators.filter(
      (c) => c.status === 'accepted'
    ).length;

    if (acceptedCount >= project.maxCollaborators) {
      return errorResponse(res, 'Project has reached maximum collaborators', 400);
    }

    // Check if user already applied
    const existingApplication = await Collaboration.findOne({
      projectId,
      applicantId: req.user.userId,
    });

    if (existingApplication) {
      return errorResponse(res, 'You have already applied to this project', 400);
    }

    const collaboration = await Collaboration.create({
      projectId,
      applicantId: req.user.userId,
      ownerId: project.ownerId,
      message: message || '',
      relevantSkills: relevantSkills || [],
    });

    await collaboration.populate('applicantId', 'displayName email profilePicture skills college');

    return successResponse(
      res,
      { collaboration },
      'Application submitted successfully',
      201
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get all applications for a project (owner only)
 * @route   GET /api/collaborations/project/:projectId
 * @access  Private (Owner only)
 */
exports.getProjectApplications = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    // Check if user is the owner
    if (project.ownerId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized to view applications', 403);
    }

    const collaborations = await Collaboration.find({
      projectId: req.params.projectId,
    })
      .populate('applicantId', 'displayName email profilePicture skills college department')
      .sort({ appliedAt: -1 });

    return successResponse(
      res,
      { collaborations, count: collaborations.length },
      'Applications fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get user's own applications
 * @route   GET /api/collaborations/my-applications
 * @access  Private
 */
exports.getMyApplications = async (req, res) => {
  try {
    const collaborations = await Collaboration.find({
      applicantId: req.user.userId,
    })
      .populate('projectId')
      .populate('ownerId', 'displayName email')
      .sort({ appliedAt: -1 });

    return successResponse(
      res,
      { collaborations, count: collaborations.length },
      'Applications fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Accept collaboration (owner only)
 * @route   PUT /api/collaborations/:collaborationId/accept
 * @access  Private (Owner only)
 */
exports.acceptCollaboration = async (req, res) => {
  try {
    const collaboration = await Collaboration.findById(req.params.collaborationId);

    if (!collaboration) {
      return errorResponse(res, 'Collaboration not found', 404);
    }

    // Check if user is the owner
    if (collaboration.ownerId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized', 403);
    }

    if (collaboration.status !== 'pending') {
      return errorResponse(res, 'Collaboration already processed', 400);
    }

    const project = await Project.findById(collaboration.projectId);

    // Check if project is full
    const acceptedCount = project.collaborators.filter(
      (c) => c.status === 'accepted'
    ).length;

    if (acceptedCount >= project.maxCollaborators) {
      return errorResponse(res, 'Project has reached maximum collaborators', 400);
    }

    collaboration.status = 'accepted';
    collaboration.respondedAt = new Date();
    await collaboration.save();

    // Update project status to in-progress
    if (project.status === 'open') {
      project.status = 'in-progress';
      await project.save();
    }

    await collaboration.populate('applicantId', 'displayName email profilePicture');

    return successResponse(res, { collaboration }, 'Collaboration accepted');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Reject collaboration (owner only)
 * @route   PUT /api/collaborations/:collaborationId/reject
 * @access  Private (Owner only)
 */
exports.rejectCollaboration = async (req, res) => {
  try {
    const collaboration = await Collaboration.findById(req.params.collaborationId);

    if (!collaboration) {
      return errorResponse(res, 'Collaboration not found', 404);
    }

    // Check if user is the owner
    if (collaboration.ownerId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized', 403);
    }

    if (collaboration.status !== 'pending') {
      return errorResponse(res, 'Collaboration already processed', 400);
    }

    collaboration.status = 'rejected';
    collaboration.respondedAt = new Date();
    await collaboration.save();

    await collaboration.populate('applicantId', 'displayName email profilePicture');

    return successResponse(res, { collaboration }, 'Collaboration rejected');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Award points and mark collaboration as complete (owner only)
 * @route   POST /api/collaborations/:collaborationId/award-points
 * @access  Private (Owner only)
 */
exports.awardPointsToCollaborator = async (req, res) => {
  try {
    const { points } = req.body;

    if (!points || points <= 0) {
      return errorResponse(res, 'Valid points amount required', 400);
    }

    const collaboration = await Collaboration.findById(req.params.collaborationId);

    if (!collaboration) {
      return errorResponse(res, 'Collaboration not found', 404);
    }

    // Check if user is the owner
    if (collaboration.ownerId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized', 403);
    }

    if (collaboration.status !== 'accepted') {
      return errorResponse(res, 'Collaboration must be accepted first', 400);
    }

    // Award points using transaction
    const result = await pointsService.awardPoints(
      collaboration._id.toString(),
      points
    );

    await result.collaboration.populate('applicantId', 'displayName email totalPoints');

    return successResponse(
      res,
      { collaboration: result.collaboration },
      'Points awarded successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Withdraw application (applicant only)
 * @route   PUT /api/collaborations/:collaborationId/withdraw
 * @access  Private (Applicant only)
 */
exports.withdrawApplication = async (req, res) => {
  try {
    const collaboration = await Collaboration.findById(req.params.collaborationId);

    if (!collaboration) {
      return errorResponse(res, 'Collaboration not found', 404);
    }

    // Check if user is the applicant
    if (collaboration.applicantId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized', 403);
    }

    if (collaboration.status === 'completed') {
      return errorResponse(res, 'Cannot withdraw completed collaboration', 400);
    }

    collaboration.status = 'withdrawn';
    await collaboration.save();

    return successResponse(res, { collaboration }, 'Application withdrawn');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
