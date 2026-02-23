import axiosInstance from './axios';

const appealApi = {
    // Get user's appeals
    getUserAppeals: async () => {
        try {
            const response = await axiosInstance.get('/user/appeals');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Submit an appeal for a penalty
    submitAppeal: async (penaltyId, reason) => {
        try {
            const response = await axiosInstance.post(`/api/admin/fraud/appeal/${penaltyId}`, {
                reason
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get appeal status
    getAppealStatus: async (appealId) => {
        try {
            const response = await axiosInstance.get(`/user/appeals/${appealId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Cancel appeal (if still pending)
    cancelAppeal: async (appealId) => {
        try {
            const response = await axiosInstance.delete(`/user/appeals/${appealId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default appealApi;