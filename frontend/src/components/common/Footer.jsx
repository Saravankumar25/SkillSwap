import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="brand-icon">⚡</span>
                        <span className="brand-text">SkillSwap</span>
                    </div>
                    <p className="footer-tagline">Campus Collaboration Platform</p>
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} SkillSwap. Built with ❤️ for campus collaboration.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
