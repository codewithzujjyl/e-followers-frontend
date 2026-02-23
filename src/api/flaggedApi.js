import axiosInstance from './axios';

const flaggedApi = {
    // Get flagged users
    getFlaggedUsers: async () => {
        try {
            const response = await axiosInstance.get('/admin/fraud/flagged-users');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get flagged tasks/submissions
    getFlaggedTasks: async () => {
        try {
            const response = await axiosInstance.get('/admin/fraud/flagged-tasks');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Review flagged user
    reviewUser: async (userId, action, reason) => {
        try {
            const response = await axiosInstance.post(`/admin/fraud/review/${userId}`, {
                action,
                reason
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Clear user flag
    clearUserFlag: async (userId) => {
        try {
            const response = await axiosInstance.post(`/admin/fraud/clear-flag/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Review flagged task
    reviewTask: async (taskId, action, reason) => {
        try {
            const response = await axiosInstance.post(`/admin/fraud/review-task/${taskId}`, {
                action,
                reason
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get fraud statistics
    getFraudStats: async () => {
        try {
            const response = await axiosInstance.get('/admin/fraud/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default flaggedApi;