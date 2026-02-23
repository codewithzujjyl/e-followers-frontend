import axiosInstance from './axios';

const authApi = {
    // Register new user
    register: async (userData) => {
        try {
            const response = await axiosInstance.post('/auth/register', userData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Login user
    login: async (credentials) => {
        try {
            const response = await axiosInstance.post('/auth/login', credentials);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('refreshToken', response.data.refreshToken);
                localStorage.setItem('user', JSON.stringify(response.data));
            }
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Send OTP
    sendOtp: async (contactInfo) => {
        try {
            const response = await axiosInstance.post('/auth/send-otp', contactInfo);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Verify OTP
    verifyOtp: async (otpData) => {
        try {
            const response = await axiosInstance.post('/auth/verify-otp', otpData);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('refreshToken', response.data.refreshToken);
                localStorage.setItem('user', JSON.stringify(response.data));
            }
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Refresh token
    refreshToken: async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            const response = await axiosInstance.post('/auth/refresh-token', {}, {
                headers: { Authorization: `Bearer ${refreshToken}` }
            });
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Logout
    logout: async () => {
        try {
            const token = localStorage.getItem('token');
            await axiosInstance.post('/auth/logout', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
        }
    },

    // 🔴 NEW: Forgot password - send reset code
    forgotPassword: async (data) => {
        try {
            const response = await axiosInstance.post('/auth/forgot-password', data);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // 🔴 NEW: Verify reset OTP
    verifyResetOtp: async (data) => {
        try {
            const response = await axiosInstance.post('/auth/verify-reset-otp', data);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // 🔴 NEW: Reset password with token
    resetPassword: async (data) => {
        try {
            const response = await axiosInstance.post('/auth/reset-password', data);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default authApi;