import axiosInstance from './axios';

const rankApi = {
    // Get leaderboard
    getLeaderboard: async () => {
        try {
            const response = await axiosInstance.get('/ranks/leaderboard');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get visible profile data
    getVisibleProfile: async (targetId) => {
        try {
            const response = await axiosInstance.get(`/ranks/profile/${targetId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get view permissions
    getViewPermissions: async (targetId) => {
        try {
            const response = await axiosInstance.get(`/ranks/permissions/${targetId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get all users (admin only)
    getAllUsers: async () => {
        try {
            const response = await axiosInstance.get('/admin/users'); // Use existing admin endpoint
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get verified users
    getVerifiedUsers: async () => {
        try {
            const response = await axiosInstance.get('/ranks/verified');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Assign verified badge
    assignVerifiedBadge: async (userId) => {
        try {
            const response = await axiosInstance.post(`/ranks/admin/verify/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Remove verified badge
    removeVerifiedBadge: async (userId) => {
        try {
            const response = await axiosInstance.delete(`/ranks/admin/verify/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default rankApi;