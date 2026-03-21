const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000,
  },

  // Owner Information
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },

  // Project Requirements
  requiredSkills: [
    {
      skill: {
        type: String,
        required: true,
      },
      experienceLevel: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'beginner',
      },
    },
  ],
  maxCollaborators: {
    type: Number,
    default: 5,
    min: 1,
    max: 20,
  },

  // Rewards
  pointsReward: {
    type: Number,
    required: true,
    min: 0,
  },

  // Status & Timeline
  status: {
    type: String,
    enum: ['open', 'in-progress', 'completed', 'cancelled'],
    default: 'open',
    index: true,
  },
  deadline: {
    type: Date,
  },

  // Collaborators
  collaborators: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending',
      },
      appliedAt: {
        type: Date,
        default: Date.now,
      },
      acceptedAt: {
        type: Date,
      },
      pointsAwarded: {
        type: Number,
        default: 0,
      },
    },
  ],

  // Categories & Tags
  category: {
    type: String,
    default: 'General',
  },
  tags: [String],

  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes for performance
ProjectSchema.index({ ownerId: 1 });
ProjectSchema.index({ status: 1 });
ProjectSchema.index({ 'requiredSkills.skill': 1 });
ProjectSchema.index({ createdAt: -1 });
ProjectSchema.index({ category: 1 });

// Update timestamp on save
ProjectSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for accepted collaborators count
ProjectSchema.virtual('acceptedCollaboratorsCount').get(function () {
  return this.collaborators.filter((c) => c.status === 'accepted').length;
});

// Virtual for checking if project is full
ProjectSchema.virtual('isFull').get(function () {
  return this.acceptedCollaboratorsCount >= this.maxCollaborators;
});

module.exports = mongoose.model('Project', ProjectSchema);
