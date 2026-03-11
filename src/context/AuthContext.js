// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { login as firebaseLogin } from '../services/FirebaseService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { role: 'ADMIN' | 'USER', ... }
    const [loading, setLoading] = useState(false);

    // Mock checking for existing session
    useEffect(() => {
        // In real app, check AsyncStorage or Firebase onAuthStateChanged
    }, []);

    const signIn = async (email, password) => {
        setLoading(true);
        try {
            const userData = await firebaseLogin(email, password);
            setUser(userData);
        } catch (error) {
            console.error(error);
            alert('Login Failed');
        } finally {
            setLoading(false);
        }
    };

    const signOut = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
