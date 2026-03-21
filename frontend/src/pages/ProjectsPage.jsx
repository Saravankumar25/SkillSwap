import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Loader from '../components/common/Loader';
import { useProjects } from '../hooks/useProjects';
import * as projectService from '../services/projectService';
import './ProjectsPage.css';

const ProjectsPage = () => {
    const { projects, loading, error, refetch } = useProjects();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [projectForm, setProjectForm] = useState({
        title: '',
        description: '',
        requiredSkills: '',
        pointsReward: '',
        deadline: ''
    });

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            const projectData = {
                ...projectForm,
                requiredSkills: projectForm.requiredSkills.split(',').map(s => ({
                    skill: s.trim(),
                    experienceLevel: 'intermediate'
                })),
                pointsReward: parseInt(projectForm.pointsReward)
            };
            await projectService.createProject(projectData);
            setShowCreateModal(false);
            setProjectForm({ title: '', description: '', requiredSkills: '', pointsReward: '', deadline: '' });
            refetch();
        } catch (err) {
            alert(err.message || 'Failed to create project');
        }
    };

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="projects-page">
                <div className="container">
                    <div className="page-header">
                        <h1 className="page-title">Browse Projects</h1>
                        <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
                            + Create Project
                        </button>
                    </div>

                    {loading && <div className="text-center p-xl"><Loader /></div>}
                    {error && <div className="alert alert-error">{error}</div>}

                    <div className="projects-grid">
                        {projects.map((project) => (
                            <div key={project._id} className="project-card glass-card">
                                <div className="project-header">
                                    <h3 className="project-title">{project.title}</h3>
                                    <span className={`badge badge-${project.status === 'open' ? 'success' : 'info'}`}>
                                        {project.status}
                                    </span>
                                </div>
                                <p className="project-description">{project.description}</p>
                                <div className="project-skills">
                                    {project.requiredSkills?.map((skill, idx) => (
                                        <span key={idx} className="badge badge-primary">{skill.skill}</span>
                                    ))}
                                </div>
                                <div className="project-footer">
                                    <span className="points-reward">⭐ {project.pointsReward} points</span>
                                    <button className="btn btn-sm btn-outline">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {!loading && projects.length === 0 && (
                        <div className="empty-state">
                            <p>No projects found. Be the first to create one!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Modal */}
            {showCreateModal && (
                <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
                    <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
                        <h2>Create New Project</h2>
                        <form onSubmit={handleCreateProject}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    className="form-input"
                                    value={projectForm.title}
                                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    value={projectForm.description}
                                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Required Skills (comma-separated)</label>
                                <input
                                    className="form-input"
                                    value={projectForm.requiredSkills}
                                    onChange={(e) => setProjectForm({ ...projectForm, requiredSkills: e.target.value })}
                                    placeholder="React, Node.js, MongoDB"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Points Reward</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    value={projectForm.pointsReward}
                                    onChange={(e) => setProjectForm({ ...projectForm, pointsReward: e.target.value })}
                                    required
                                    min="0"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Deadline (optional)</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={projectForm.deadline}
                                    onChange={(e) => setProjectForm({ ...projectForm, deadline: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-sm">
                                <button type="submit" className="btn btn-primary">Create Project</button>
                                <button type="button" onClick={() => setShowCreateModal(false)} className="btn btn-secondary">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default ProjectsPage;
