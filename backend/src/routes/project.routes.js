const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { verifyJWT } = require('../middleware/auth');

// All routes are protected
router.post('/', verifyJWT, projectController.createProject);
router.get('/', verifyJWT, projectController.getAllProjects);
router.get('/my-projects', verifyJWT, projectController.getMyProjects);
router.get('/:projectId', verifyJWT, projectController.getProjectById);
router.put('/:projectId', verifyJWT, projectController.updateProject);
router.delete('/:projectId', verifyJWT, projectController.deleteProject);

module.exports = router;
