// src/api/adminApi.js
import axiosInstance from './axios';

const adminApi = {
    // Get dashboard stats
    getDashboardStats: async () => {
        try {
            const response = await axiosInstance.get('/admin/dashboard/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get revenue stats
    getRevenueStats: async (period = 'month') => {
        try {
            const response = await axiosInstance.get(`/admin/revenue/${period}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get user growth stats
    getUserGrowthStats: async (period = 'month') => {
        try {
            const response = await axiosInstance.get(`/admin/users/growth/${period}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get top users
    getTopUsers: async (limit = 10) => {
        try {
            const response = await axiosInstance.get(`/admin/users/top?limit=${limit}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get recent activities
    getRecentActivities: async (limit = 20) => {
        try {
            const response = await axiosInstance.get(`/admin/activities/recent?limit=${limit}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get pending submissions
    getPendingSubmissions: async () => {
        try {
            const response = await axiosInstance.get('/tasks/admin/pending');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Review submission
    reviewSubmission: async (reviewData) => {
        try {
            const response = await axiosInstance.post('/tasks/admin/review', reviewData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get distribution statistics
    getDistributionStats: async () => {
        try {
            const response = await axiosInstance.get('/admin/distribution/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get oversubscribed users
    getOversubscribedUsers: async () => {
        try {
            const response = await axiosInstance.get('/admin/distribution/oversubscribed');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Check user capacity
    checkUserCapacity: async (userId) => {
        try {
            const response = await axiosInstance.get(`/admin/distribution/check-user/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Simulate purchase check
    simulatePurchase: async (userId, tasksRequired) => {
        try {
            const response = await axiosInstance.post(`/admin/distribution/simulate-purchase/${userId}`, {
                tasksRequired
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get available capacity
    getAvailableCapacity: async () => {
        try {
            const response = await axiosInstance.get('/admin/distribution/available-capacity');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

};

export default adminApi;