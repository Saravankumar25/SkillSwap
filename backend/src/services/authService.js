const { admin } = require('../config/firebase');

/**
 * Verify Firebase ID token
 * @param {String} idToken - Firebase ID token from client
 * @returns {Object} Decoded token with user info
 */
const verifyFirebaseToken = async (idToken) => {
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    return {
      uid: decodedToken.uid,
      email: decodedToken.email,
      emailVerified: decodedToken.email_verified,
      name: decodedToken.name,
      picture: decodedToken.picture,
    };
  } catch (error) {
    throw new Error(`Firebase token verification failed: ${error.message}`);
  }
};

/**
 * Get user by UID from Firebase
 * @param {String} uid - Firebase user UID
 * @returns {Object} Firebase user data
 */
const getFirebaseUser = async (uid) => {
  try {
    const userRecord = await admin.auth().getUser(uid);
    return userRecord;
  } catch (error) {
    throw new Error(`Failed to get Firebase user: ${error.message}`);
  }
};

module.exports = {
  verifyFirebaseToken,
  getFirebaseUser,
};
