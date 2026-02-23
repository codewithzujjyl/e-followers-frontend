import axiosInstance from './axios';

const penaltyApi = {
    // Get all active penalties
    getActivePenalties: async () => {
        try {
            const response = await axiosInstance.get('/admin/penalties/active');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get all penalties (with filters)
    getAllPenalties: async (params = {}) => {
        try {
            const response = await axiosInstance.get('/admin/penalties', { params });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get penalty statistics
    getPenaltyStats: async () => {
        try {
            const response = await axiosInstance.get('/admin/penalties/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get top offenders
    getTopOffenders: async (limit = 10) => {
        try {
            const response = await axiosInstance.get(`/admin/penalties/top-offenders?limit=${limit}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Reduce penalty
    reducePenalty: async (penaltyId, pointsReduction) => {
        try {
            const response = await axiosInstance.post(`/admin/penalties/${penaltyId}/reduce`, {
                pointsReduction
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Remove penalty completely
    removePenalty: async (penaltyId) => {
        try {
            const response = await axiosInstance.delete(`/admin/penalties/${penaltyId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get pending appeals
    getPendingAppeals: async () => {
        try {
            const response = await axiosInstance.get('/admin/penalties/appeals');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Respond to appeal
    respondToAppeal: async (penaltyId, status, response) => {
        try {
            const res = await axiosInstance.post(`/admin/penalties/appeals/${penaltyId}/respond`, {
                status,
                response
            });
            return res.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },
 


    // Add this method to your existing penaltyApi
getUserPenalties: async () => {
    try {
        const response = await axiosInstance.get('/user/penalties');
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
},
};

export default penaltyApi;