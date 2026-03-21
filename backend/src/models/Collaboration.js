const mongoose = require('mongoose');

const CollaborationSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
    index: true,
  },
  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // Application Details
  message: {
    type: String,
    maxlength: 500,
    default: '',
  },
  relevantSkills: [String],

  // Status Tracking
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'completed', 'withdrawn'],
    default: 'pending',
    index: true,
  },

  // Points & Rewards
  pointsAwarded: {
    type: Number,
    default: 0,
    min: 0,
  },

  // Timestamps
  appliedAt: {
    type: Date,
    default: Date.now,
  },
  respondedAt: {
    type: Date,
  },
  completedAt: {
    type: Date,
  },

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

// Compound index to prevent duplicate applications
CollaborationSchema.index({ applicantId: 1, projectId: 1 }, { unique: true });

// Update timestamp on save
CollaborationSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Collaboration', CollaborationSchema);
