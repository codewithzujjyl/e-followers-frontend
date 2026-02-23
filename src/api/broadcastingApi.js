import axiosInstance from './axios';

const broadcastingApi = {
    // Get broadcasting config for a plan
    getConfig: async (planId) => {
        try {
            const response = await axiosInstance.get(`/admin/broadcasting/config/${planId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update priority weights
    updateWeights: async (planId, weights) => {
        try {
            const response = await axiosInstance.put(`/admin/broadcasting/config/${planId}/weights`, weights);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update urgency levels
    updateUrgencyLevels: async (planId, levels) => {
        try {
            const response = await axiosInstance.put(`/admin/broadcasting/config/${planId}/urgency`, levels);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update rank multipliers
    updateRankMultipliers: async (planId, multipliers) => {
        try {
            const response = await axiosInstance.put(`/admin/broadcasting/config/${planId}/rank-multipliers`, multipliers);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update platform match scores
    updatePlatformMatch: async (planId, platformMatch) => {
        try {
            const response = await axiosInstance.put(`/admin/broadcasting/config/${planId}/platform-match`, platformMatch);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get default config
    getDefaults: async () => {
        try {
            const response = await axiosInstance.get('/admin/broadcasting/defaults');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Preview weights
    previewWeights: async (weights) => {
        try {
            const response = await axiosInstance.get('/admin/broadcasting/preview', { params: weights });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get all active plans with config
    getActivePlans: async () => {
        try {
            const response = await axiosInstance.get('/admin/broadcasting/active-plans');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default broadcastingApi;