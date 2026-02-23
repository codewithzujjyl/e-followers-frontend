// src/hooks/useAuth.js
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import authApi from '../api/authApi';
import { setUser, logout as logoutAction } from '../store/authSlice';

export const useAuth = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const login = async (credentials) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authApi.login(credentials);
            dispatch(setUser({
                id: response.id,
                name: response.name,
                email: response.email,
                role: response.role,
                avatar: response.avatar,
                rank: response.rank,
                rankScore: response.rankScore
            }));
            navigate('/dashboard');
            return response;
        } catch (err) {
            setError(err.message || 'Login failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authApi.register(userData);
            return response;
        } catch (err) {
            setError(err.message || 'Registration failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const sendOtp = async (contactInfo) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authApi.sendOtp(contactInfo);
            return response;
        } catch (err) {
            setError(err.message || 'Failed to send OTP');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const verifyOtp = async (otpData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authApi.verifyOtp(otpData);
            dispatch(setUser({
                id: response.id,
                name: response.name,
                email: response.email,
                role: response.role,
                avatar: response.avatar
            }));
            return response;
        } catch (err) {
            setError(err.message || 'OTP verification failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await authApi.logout();
            dispatch(logoutAction());
            navigate('/login');
        } catch (err) {
            console.error('Logout error:', err);
            // Still logout locally even if API fails
            dispatch(logoutAction());
            navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    const refreshToken = async () => {
        try {
            const response = await authApi.refreshToken();
            return response;
        } catch (err) {
            console.error('Token refresh failed:', err);
            throw err;
        }
    };

    return {
        user,
        isAuthenticated,
        loading,
        error,
        login,
        register,
        sendOtp,
        verifyOtp,
        logout,
        refreshToken
    };
};