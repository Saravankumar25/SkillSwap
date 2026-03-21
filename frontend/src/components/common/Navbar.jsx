import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <Link to={user ? '/dashboard' : '/'} className="navbar-brand">
                        <span className="brand-icon">⚡</span>
                        <span className="brand-text">SkillSwap</span>
                    </Link>

                    {/* Desktop Navigation */}
                    {user && (
                        <>
                            <div className="navbar-links">
                                <Link
                                    to="/dashboard"
                                    className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    to="/projects"
                                    className={`nav-link ${isActive('/projects') ? 'active' : ''}`}
                                >
                                    Projects
                                </Link>
                                <Link
                                    to="/leaderboard"
                                    className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}
                                >
                                    Leaderboard
                                </Link>
                                <Link
                                    to="/profile"
                                    className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
                                >
                                    Profile
                                </Link>
                            </div>

                            <div className="navbar-actions">
                                <div className="points-badge">
                                    <span className="points-icon">⭐</span>
                                    <span className="points-value">{user.totalPoints || 0}</span>
                                </div>
                                <div className="user-menu">
                                    <div className="user-info">
                                        <span className="user-name">{user.displayName}</span>
                                    </div>
                                    <button onClick={handleLogout} className="btn btn-sm btn-secondary">
                                        Logout
                                    </button>
                                </div>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                className="mobile-menu-btn"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                <span></span>
                                <span></span>
                                <span></span>
                            </button>
                        </>
                    )}

                    {!user && (
                        <div className="navbar-actions">
                            <Link to="/login" className="btn btn-secondary btn-sm">
                                Login
                            </Link>
                            <Link to="/signup" className="btn btn-primary btn-sm">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu */}
                {user && mobileMenuOpen && (
                    <div className="mobile-menu">
                        <Link to="/dashboard" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Dashboard
                        </Link>
                        <Link to="/projects" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Projects
                        </Link>
                        <Link to="/leaderboard" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Leaderboard
                        </Link>
                        <Link to="/profile" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                            Profile
                        </Link>
                        <div className="mobile-points">
                            Points: {user.totalPoints || 0} ⭐
                        </div>
                        <button onClick={handleLogout} className="btn btn-danger btn-sm" style={{ width: '100%' }}>
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
