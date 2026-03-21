import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useAuth } from '../hooks/useAuth';
import './DashboardPage.css';

const DashboardPage = () => {
    const { user } = useAuth();

    const quickActions = [
        { icon: '➕', title: 'Create Project', description: 'Start a new collaboration', link: '/my-projects?create=true' },
        { icon: '🔍', title: 'Browse Projects', description: 'Find projects to join', link: '/projects' },
        { icon: '🏆', title: 'View Leaderboard', description: 'See top contributors', link: '/leaderboard' },
        { icon: '👤', title: 'Edit Profile', description: 'Update your information', link: '/profile' }
    ];

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="dashboard-page">
                <div className="container">
                    {/* Welcome Section */}
                    <div className="welcome-section animate-fade-in">
                        <h1 className="welcome-title">
                            Welcome back, <span className="gradient-text">{user?.displayName}!</span>
                        </h1>
                        <p className="welcome-subtitle">{user?.college} • {user?.department}</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="stats-grid">
                        <div className="stat-card glass-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="stat-icon">⭐</div>
                            <div className="stat-content">
                                <h3 className="stat-value">{user?.totalPoints || 0}</h3>
                                <p className="stat-label">Total Points</p>
                            </div>
                        </div>

                        <div className="stat-card glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="stat-icon">🤝</div>
                            <div className="stat-content">
                                <h3 className="stat-value">{user?.collaborationCount || 0}</h3>
                                <p className="stat-label">Collaborations</p>
                            </div>
                        </div>

                        <div className="stat-card glass-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
                            <div className="stat-icon">🚀</div>
                            <div className="stat-content">
                                <h3 className="stat-value">{user?.skills?.length || 0}</h3>
                                <p className="stat-label">Skills</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="quick-actions-section">
                        <h2 className="section-title">Quick Actions</h2>
                        <div className="quick-actions-grid">
                            {quickActions.map((action, index) => (
                                <Link
                                    key={index}
                                    to={action.link}
                                    className="action-card glass-card"
                                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                                >
                                    <div className="action-icon">{action.icon}</div>
                                    <h3 className="action-title">{action.title}</h3>
                                    <p className="action-description">{action.description}</p>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Skills Section */}
                    {user?.skills && user.skills.length > 0 && (
                        <div className="skills-section">
                            <h2 className="section-title">Your Skills</h2>
                            <div className="skills-list">
                                {user.skills.map((skill, index) => (
                                    <span key={index} className="badge badge-primary">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default DashboardPage;
