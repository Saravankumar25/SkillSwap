import { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../config/firebase';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
} from 'firebase/auth';
import * as authService from '../services/authService';
import api from '../services/api';

export const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [jwt, setJwt] = useState(localStorage.getItem('jwt'));
    const [loading, setLoading] = useState(true);

    // Exchange Firebase token for JWT and save user data
    const handleTokenExchange = async (firebaseUser, profileData = null) => {
        try {
            const idToken = await firebaseUser.getIdToken();
            const { token, user: userData } = await authService.exchangeToken(
                idToken,
                profileData
            );

            localStorage.setItem('jwt', token);
            localStorage.setItem('user', JSON.stringify(userData));
            setJwt(token);
            setUser(userData);

            return userData;
        } catch (error) {
            console.error('Token exchange failed:', error);
            throw error;
        }
    };

    // Register with email and password
    const register = async (email, password, profileData) => {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        return handleTokenExchange(userCredential.user, profileData);
    };

    // Login with email and password
    const login = async (email, password) => {
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
        return handleTokenExchange(userCredential.user);
    };

    // Google sign-in
    const loginWithGoogle = async (profileData = null) => {
        const provider = new GoogleAuthProvider();
        const userCredential = await signInWithPopup(auth, provider);
        return handleTokenExchange(userCredential.user, profileData);
    };

    // Logout
    const logout = async () => {
        localStorage.removeItem('jwt');
        localStorage.removeItem('user');
        setJwt(null);
        setUser(null);
        await signOut(auth);
    };

    // Check auth on mount
    useEffect(() => {
        const checkAuth = async () => {
            const storedUser = localStorage.getItem('user');
            const storedJwt = localStorage.getItem('jwt');

            if (storedJwt && storedUser) {
                try {
                    // Verify JWT is still valid by fetching current user
                    const currentUser = await authService.getCurrentUser();
                    setUser(currentUser);
                    setJwt(storedJwt);
                } catch (error) {
                    // JWT invalid - clear storage
                    localStorage.removeItem('jwt');
                    localStorage.removeItem('user');
                    setJwt(null);
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    const value = {
        user,
        jwt,
        loading,
        register,
        login,
        loginWithGoogle,
        logout,
        handleTokenExchange,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
