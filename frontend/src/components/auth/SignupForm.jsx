import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';
import './AuthForms.css';

const SignupForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        displayName: '',
        college: '',
        department: '',
        skills: '',
        interests: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            // Parse skills and interests
            const profileData = {
                displayName: formData.displayName,
                college: formData.college,
                department: formData.department,
                skills: formData.skills.split(',').map(s => ({
                    name: s.trim(),
                    experienceLevel: 'beginner'
                })).filter(s => s.name),
                interests: formData.interests.split(',').map(i => i.trim()).filter(i => i)
            };

            await register(formData.email, formData.password, profileData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        setError('');
        setLoading(true);

        try {
            await loginWithGoogle();
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to sign up with Google');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-form glass-card">
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Join SkillSwap and start collaborating</p>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@college.edu"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-input"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="form-input"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                        type="text"
                        name="displayName"
                        className="form-input"
                        value={formData.displayName}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">College</label>
                        <input
                            type="text"
                            name="college"
                            className="form-input"
                            value={formData.college}
                            onChange={handleChange}
                            required
                            placeholder="Your College Name"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Department</label>
                        <input
                            type="text"
                            name="department"
                            className="form-input"
                            value={formData.department}
                            onChange={handleChange}
                            required
                            placeholder="Computer Science"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Skills (comma-separated)</label>
                    <input
                        type="text"
                        name="skills"
                        className="form-input"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="React, Node.js, Python"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Interests (comma-separated)</label>
                    <input
                        type="text"
                        name="interests"
                        className="form-input"
                        value={formData.interests}
                        onChange={handleChange}
                        placeholder="Web Development, AI, Mobile Apps"
                    />
                </div>

                <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                    {loading ? <Loader size="sm" /> : 'Create Account'}
                </button>
            </form>

            <div className="divider">
                <span>OR</span>
            </div>

            <button onClick={handleGoogleSignup} className="btn btn-outline w-full" disabled={loading}>
                <svg width="18" height="18" viewBox="0 0 18 18">
                    <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z" />
                    <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z" />
                    <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z" />
                    <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z" />
                </svg>
                Sign Up with Google
            </button>

            <p className="auth-footer">
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
};

export default SignupForm;
