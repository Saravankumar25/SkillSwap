const Project = require('../models/Project');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Create new project
 * @route   POST /api/projects
 * @access  Private
 */
exports.createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      requiredSkills,
      maxCollaborators,
      pointsReward,
      deadline,
      category,
      tags,
    } = req.body;

    // Verify user has enough points
    const user = await User.findById(req.user.userId);
    
    if (user.totalPoints < pointsReward) {
      return errorResponse(
        res,
        `Insufficient points. You have ${user.totalPoints} points but need ${pointsReward}`,
        400
      );
    }

    const project = await Project.create({
      title,
      description,
      ownerId: req.user.userId,
      requiredSkills: requiredSkills || [],
      maxCollaborators: maxCollaborators || 5,
      pointsReward,
      deadline: deadline ? new Date(deadline) : undefined,
      category: category || 'General',
      tags: tags || [],
    });

    await project.populate('ownerId', 'displayName email profilePicture college');

    return successResponse(
      res,
      { project },
      'Project created successfully',
      201
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get all projects with filters
 * @route   GET /api/projects?status=open&skills=javascript&category=Web
 * @access  Private
 */
exports.getAllProjects = async (req, res) => {
  try {
    const { status, skills, category, search, page = 1, limit = 20 } = req.query;

    let query = {};

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by required skills
    if (skills) {
      const skillsArray = skills.split(',').map((s) => s.trim());
      query['requiredSkills.skill'] = { $in: skillsArray };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Search by title or description
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
      ];
    }

    const projects = await Project.find(query)
      .populate('ownerId', 'displayName email profilePicture college department')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Project.countDocuments(query);

    return successResponse(
      res,
      {
        projects,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
      'Projects fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get project by ID
 * @route   GET /api/projects/:projectId
 * @access  Private
 */
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId)
      .populate('ownerId', 'displayName email profilePicture college department')
      .populate('collaborators.userId', 'displayName email profilePicture college department skills');

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    return successResponse(res, { project }, 'Project fetched successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Update project
 * @route   PUT /api/projects/:projectId
 * @access  Private (Owner only)
 */
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    // Check if user is the owner
    if (project.ownerId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized to update this project', 403);
    }

    const {
      title,
      description,
      requiredSkills,
      maxCollaborators,
      deadline,
      category,
      tags,
      status,
    } = req.body;

    // Update fields if provided
    if (title) project.title = title;
    if (description) project.description = description;
    if (requiredSkills) project.requiredSkills = requiredSkills;
    if (maxCollaborators) project.maxCollaborators = maxCollaborators;
    if (deadline) project.deadline = new Date(deadline);
    if (category) project.category = category;
    if (tags) project.tags = tags;
    if (status) project.status = status;

    await project.save();
    await project.populate('ownerId', 'displayName email profilePicture');

    return successResponse(res, { project }, 'Project updated successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Delete project
 * @route   DELETE /api/projects/:projectId
 * @access  Private (Owner only)
 */
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return errorResponse(res, 'Project not found', 404);
    }

    // Check if user is the owner
    if (project.ownerId.toString() !== req.user.userId) {
      return errorResponse(res, 'Not authorized to delete this project', 403);
    }

    // Don't allow deletion if project has accepted collaborators
    if (project.status === 'in-progress') {
      return errorResponse(
        res,
        'Cannot delete project with accepted collaborators',
        400
      );
    }

    await Project.findByIdAndDelete(req.params.projectId);

    return successResponse(res, null, 'Project deleted successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

/**
 * @desc    Get user's own projects
 * @route   GET /api/projects/my-projects
 * @access  Private
 */
exports.getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({ ownerId: req.user.userId })
      .populate('collaborators.userId', 'displayName email profilePicture')
      .sort({ createdAt: -1 });

    return successResponse(
      res,
      { projects, count: projects.length },
      'Projects fetched successfully'
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
