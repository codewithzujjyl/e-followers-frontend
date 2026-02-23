import axiosInstance from './axios';

const distributionApi = {
    // Check user capacity
    checkUserCapacity: async (userId) => {
        try {
            const response = await axiosInstance.get(`/admin/distribution/check-user/${userId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Simulate purchase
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
    }
};

export default distributionApi;