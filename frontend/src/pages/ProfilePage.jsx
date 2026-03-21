import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Loader from '../components/common/Loader';
import { useAuth } from '../hooks/useAuth';
import * as userService from '../services/userService';
import './ProfilePage.css';

const ProfilePage = () => {
    const { user, handleTokenExchange } = useAuth();
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        displayName: '',
        college: '',
        department: '',
        bio: '',
        skills: '',
        interests: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                displayName: user.displayName || '',
                college: user.college || '',
                department: user.department || '',
                bio: user.bio || '',
                skills: user.skills?.map(s => s.name).join(', ') || '',
                interests: user.interests?.join(', ') || ''
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const updateData = {
                ...formData,
                skills: formData.skills.split(',').map(s => ({
                    name: s.trim(),
                    experienceLevel: 'intermediate'
                })).filter(s => s.name),
                interests: formData.interests.split(',').map(i => i.trim()).filter(i => i)
            };

            await userService.updateProfile(updateData);
            window.location.reload(); // Simple reload to refresh user data
        } catch (err) {
            alert(err.message || 'Failed to update profile');
        } finally {
            setLoading(false);
            setEditing(false);
        }
    };

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="profile-page">
                <div className="container">
                    <div className="profile-container">
                        <div className="profile-header glass-card">
                            <div className="profile-avatar">
                                {user?.displayName?.charAt(0).toUpperCase() || '?'}
                            </div>
                            <div className="profile-info">
                                <h1>{user?.displayName}</h1>
                                <p>{user?.email}</p>
                                <p className="college-info">{user?.college} • {user?.department}</p>
                            </div>
                            <div className="profile-stats">
                                <div className="stat-item">
                                    <div className="stat-value">⭐ {user?.totalPoints || 0}</div>
                                    <div className="stat-label">Points</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-value">🤝 {user?.collaborationCount || 0}</div>
                                    <div className="stat-label">Collaborations</div>
                                </div>
                            </div>
                        </div>

                        <div className="profile-content glass-card">
                            <div className="section-header">
                                <h2>Profile Information</h2>
                                {!editing && (
                                    <button onClick={() => setEditing(true)} className="btn btn-primary btn-sm">
                                        Edit Profile
                                    </button>
                                )}
                            </div>

                            {editing ? (
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Display Name</label>
                                        <input
                                            className="form-input"
                                            value={formData.displayName}
                                            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">College</label>
                                            <input
                                                className="form-input"
                                                value={formData.college}
                                                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Department</label>
                                            <input
                                                className="form-input"
                                                value={formData.department}
                                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Bio</label>
                                        <textarea
                                            className="form-textarea"
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            placeholder="Tell us about yourself..."
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Skills (comma-separated)</label>
                                        <input
                                            className="form-input"
                                            value={formData.skills}
                                            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                            placeholder="React, Node.js, Python"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Interests (comma-separated)</label>
                                        <input
                                            className="form-input"
                                            value={formData.interests}
                                            onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                                            placeholder="Web Development, AI, Mobile Apps"
                                        />
                                    </div>
                                    <div className="flex gap-sm">
                                        <button type="submit" className="btn btn-primary" disabled={loading}>
                                            {loading ? <Loader size="sm" /> : 'Save Changes'}
                                        </button>
                                        <button type="button" onClick={() => setEditing(false)} className="btn btn-secondary">
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div>
                                    {user?.bio && (
                                        <div className="info-section">
                                            <h3>Bio</h3>
                                            <p>{user.bio}</p>
                                        </div>
                                    )}

                                    {user?.skills && user.skills.length > 0 && (
                                        <div className="info-section">
                                            <h3>Skills</h3>
                                            <div className="tags-list">
                                                {user.skills.map((skill, idx) => (
                                                    <span key={idx} className="badge badge-primary">{skill.name}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {user?.interests && user.interests.length > 0 && (
                                        <div className="info-section">
                                            <h3>Interests</h3>
                                            <div className="tags-list">
                                                {user.interests.map((interest, idx) => (
                                                    <span key={idx} className="badge badge-info">{interest}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProfilePage;
