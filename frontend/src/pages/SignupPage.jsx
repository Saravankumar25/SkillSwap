import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import SignupForm from '../components/auth/SignupForm';
import './AuthPages.css';

const SignupPage = () => {
    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="auth-page">
                <div className="container">
                    <SignupForm />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default SignupPage;
