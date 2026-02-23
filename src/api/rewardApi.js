// src/api/rewardApi.js
import axiosInstance from './axios';

const rewardApi = {
    // Get user rewards overview
    getRewardsOverview: async () => {
        try {
            const response = await axiosInstance.get('/rewards/overview');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get user achievements
    getUserAchievements: async (limit = 10) => {
        try {
            const response = await axiosInstance.get(`/rewards/achievements?limit=${limit}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get available rewards
    getAvailableRewards: async () => {
        try {
            const response = await axiosInstance.get('/rewards/available');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Purchase reward
    purchaseReward: async (rewardId) => {
        try {
            const response = await axiosInstance.post(`/rewards/purchase/${rewardId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Claim daily reward
    claimDailyReward: async () => {
        try {
            const response = await axiosInstance.post('/rewards/daily-claim');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default rewardApi;