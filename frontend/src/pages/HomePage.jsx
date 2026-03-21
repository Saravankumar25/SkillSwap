import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
    const features = [
        {
            icon: '🔐',
            title: 'Secure Authentication',
            description: 'Firebase-powered authentication with Google sign-in support'
        },
        {
            icon: '🚀',
            title: 'Project Collaboration',
            description: 'Create and collaborate on exciting campus projects'
        },
        {
            icon: '⭐',
            title: 'Points System',
            description: 'Earn points through collaborations and build your reputation'
        },
        {
            icon: '🏆',
            title: 'Leaderboard',
            description: 'Compete with peers and showcase your skills'
        },
        {
            icon: '🎯',
            title: 'Skill Matching',
            description: 'Find teammates with complementary skills'
        },
        {
            icon: '📊',
            title: 'Track Progress',
            description: 'Monitor your growth and collaboration journey'
        }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content animate-fade-in">
                        <h1 className="hero-title">
                            Welcome to <span className="gradient-text">SkillSwap</span>
                        </h1>
                        <p className="hero-subtitle">
                            Campus Collaboration Platform Where Students Connect, Create, and Grow Together
                        </p>
                        <div className="hero-actions">
                            <Link to="/signup" className="btn btn-primary btn-lg">
                                Get Started
                            </Link>
                            <Link to="/login" className="btn btn-outline btn-lg">
                                Login
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title text-center">Why SkillSwap?</h2>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card glass-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card glass-card">
                        <h2 className="cta-title">Ready to Start Collaborating?</h2>
                        <p className="cta-text">
                            Join thousands of students already building amazing projects together
                        </p>
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            Create Your Account
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
