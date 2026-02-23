import axiosInstance from './axios';

const userApi = {
    // Find user by email or ID
    findUser: async (identifier) => {
        try {
            const response = await axiosInstance.get(`/admin/users/search?q=${identifier}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get user's active penalty
    getActivePenalty: async () => {
        try {
            const response = await axiosInstance.get('/user/penalties/active');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get user's penalties
    getUserPenalties: async () => {
        try {
            const response = await axiosInstance.get('/user/penalties');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update user profile
    updateProfile: async (profileData) => {
        try {
            const response = await axiosInstance.put('/user/profile', profileData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get user statistics
    getUserStats: async () => {
        try {
            const response = await axiosInstance.get('/user/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default userApi;