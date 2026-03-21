const express = require('express');
const router = express.Router();
const collaborationController = require('../controllers/collaborationController');
const { verifyJWT } = require('../middleware/auth');

// All routes are protected
router.post('/apply', verifyJWT, collaborationController.applyToProject);
router.get('/project/:projectId', verifyJWT, collaborationController.getProjectApplications);
router.get('/my-applications', verifyJWT, collaborationController.getMyApplications);
router.put('/:collaborationId/accept', verifyJWT, collaborationController.acceptCollaboration);
router.put('/:collaborationId/reject', verifyJWT, collaborationController.rejectCollaboration);
router.post('/:collaborationId/award-points', verifyJWT, collaborationController.awardPointsToCollaborator);
router.put('/:collaborationId/withdraw', verifyJWT, collaborationController.withdrawApplication);

module.exports = router;
