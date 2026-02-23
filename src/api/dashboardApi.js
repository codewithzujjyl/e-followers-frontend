import axiosInstance from './axios';

const dashboardApi = {
    // Get complete dashboard stats
    getDashboardStats: async () => {
        try {
            const response = await axiosInstance.get('/user/dashboard/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get timeline data
    getTimeline: async () => {
        try {
            const response = await axiosInstance.get('/user/dashboard/timeline');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get specific plan progress
    getPlanProgress: async (planId) => {
        try {
            const response = await axiosInstance.get(`/user/dashboard/plan/${planId}/progress`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get penalty status
    getPenaltyStatus: async () => {
        try {
            const response = await axiosInstance.get('/user/dashboard/penalty-status');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get shop status
    getShopStatus: async () => {
        try {
            const response = await axiosInstance.get('/user/dashboard/shop-status');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default dashboardApi;