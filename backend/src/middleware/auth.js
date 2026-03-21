const jwtService = require('../services/jwtService');
const { errorResponse } = require('../utils/apiResponse');

/**
 * Middleware to verify JWT token
 * Attaches user data to req.user if valid
 */
const verifyJWT = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 'No token provided', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwtService.verifyToken(token);

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      firebaseUid: decoded.firebaseUid,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    return errorResponse(res, 'Invalid or expired token', 401);
  }
};

/**
 * Middleware to check if user is admin
 * Must be used after verifyJWT middleware
 */
const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return errorResponse(res, 'Authentication required', 401);
  }

  if (req.user.role !== 'admin') {
    return errorResponse(res, 'Admin access required', 403);
  }

  next();
};

module.exports = {
  verifyJWT,
  requireAdmin,
};
