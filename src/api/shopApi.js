import axiosInstance from './axios';

const shopApi = {
    // Get shop status for current user
    getShopStatus: async () => {
        try {
            const response = await axiosInstance.get('/user/dashboard/shop-status');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Purchase boost
    purchaseBoost: async (planId) => {
        try {
            const response = await axiosInstance.post('/rewards/boost/purchase', { planId });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Purchase extra tasks
    purchaseExtraTasks: async (planId) => {
        try {
            const response = await axiosInstance.post('/rewards/extra-tasks/purchase', { planId });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Purchase penalty removal
    purchasePenaltyRemoval: async (planId) => {
        try {
            const response = await axiosInstance.post('/rewards/penalty-removal/purchase', { planId });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default shopApi;