import axiosInstance from './axios';

const moderatorApi = {
    // Get pending submissions (updated to include profile info)
    getPendingSubmissions: async () => {
        try {
            const response = await axiosInstance.get('/moderator/pending-submissions');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Review submission (approve/reject)
    reviewSubmission: async (reviewData) => {
        try {
            const response = await axiosInstance.post('/moderator/review', reviewData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get submission statistics
    getStats: async () => {
        try {
            const response = await axiosInstance.get('/moderator/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get recent activity
    getRecentActivity: async () => {
        try {
            const response = await axiosInstance.get('/moderator/recent-activity');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get submission by ID (includes profile info)
    getSubmissionById: async (submissionId) => {
        try {
            const response = await axiosInstance.get(`/moderator/submission/${submissionId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Add moderator note
    addNote: async (submissionId, note) => {
        try {
            const response = await axiosInstance.post(`/moderator/submission/${submissionId}/note`, { note });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // ✅ NEW: Verify profile manually
    verifyProfile: async (profileUrl, platform) => {
        try {
            // This would call a backend service that checks if the profile exists
            const response = await axiosInstance.post('/moderator/verify-profile', {
                profileUrl,
                platform
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default moderatorApi;