const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  // Firebase Authentication
  firebaseUid: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  displayName: {
    type: String,
    required: true,
    trim: true,
  },
  profilePicture: {
    type: String,
    default: '',
  },

  // Profile Information
  college: {
    type: String,
    required: true,
    trim: true,
  },
  department: {
    type: String,
    required: true,
    trim: true,
  },

  // Skills & Interests
  skills: [
    {
      name: {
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
  interests: [String],
  bio: {
    type: String,
    maxlength: 500,
    default: '',
  },

  // Gamification
  totalPoints: {
    type: Number,
    default: 100, // Starting points for new users
    min: 0,
  },
  pointsEarned: {
    type: Number,
    default: 0,
    min: 0,
  },
  pointsSpent: {
    type: Number,
    default: 0,
    min: 0,
  },
  collaborationCount: {
    type: Number,
    default: 0,
    min: 0,
  },

  // Metadata
  role: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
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
UserSchema.index({ email: 1 });
UserSchema.index({ totalPoints: -1 }); // For leaderboard queries
UserSchema.index({ 'skills.name': 1 }); // For skill-based search

// Update timestamp on save
UserSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for full skill names
UserSchema.virtual('skillNames').get(function () {
  return this.skills.map((skill) => skill.name);
});

module.exports = mongoose.model('User', UserSchema);
