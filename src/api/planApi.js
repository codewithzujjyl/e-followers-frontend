// src/api/planApi.js
import axiosInstance from './axios';

const planApi = {
    // Get all active plans (for users)
    getAllPlans: async () => {
        try {
            const response = await axiosInstance.get('/plans');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get popular plans
    getPopularPlans: async () => {
        try {
            const response = await axiosInstance.get('/plans/popular');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get plan by ID
    getPlanById: async (planId) => {
        try {
            const response = await axiosInstance.get(`/plans/${planId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // ✅ NEW: Get all plans for admin (including deleted)
    getAllPlansForAdmin: async () => {
        try {
            const response = await axiosInstance.get('/admin/plans');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // ✅ NEW: Get deleted plans
    getDeletedPlans: async () => {
        try {
            const response = await axiosInstance.get('/admin/plans/deleted');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // ✅ NEW: Restore plan
    restorePlan: async (planId) => {
        try {
            const response = await axiosInstance.post(`/admin/plans/${planId}/restore`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Create new plan
    createPlan: async (planData) => {
        try {
            const response = await axiosInstance.post('/admin/plans', planData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Update plan
    updatePlan: async (planId, planData) => {
        try {
            const response = await axiosInstance.put(`/admin/plans/${planId}`, planData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // ✅ UPDATED: Delete plan (soft delete - users keep benefits)
    deletePlan: async (planId) => {
        try {
            const response = await axiosInstance.delete(`/admin/plans/${planId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Get plan stats
    getPlanStats: async () => {
        try {
            const response = await axiosInstance.get('/admin/plans/stats');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default planApi;