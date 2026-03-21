import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import LoginForm from '../components/auth/LoginForm';
import './AuthPages.css';

const LoginPage = () => {
    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="auth-page">
                <div className="container">
                    <LoginForm />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default LoginPage;
