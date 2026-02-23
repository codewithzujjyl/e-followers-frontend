import axiosInstance from './axios';

const taskApi = {
    // Get available tasks
    getAvailableTasks: async () => {
        try {
            const response = await axiosInstance.get('/tasks/available');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get user's tasks
    getUserTasks: async () => {
        try {
            const response = await axiosInstance.get('/tasks/my-tasks');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get task progress
    getTaskProgress: async () => {
        try {
            const response = await axiosInstance.get('/tasks/progress');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Start a task
    startTask: async (taskId) => {
        try {
            const response = await axiosInstance.post(`/tasks/${taskId}/start`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Submit task with screenshot
    submitTask: async (taskId, screenshotFile) => {
        const formData = new FormData();
        formData.append('screenshot', screenshotFile);

        try {
            const response = await axiosInstance.post(
                `/tasks/${taskId}/submit`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Verify follow status
    verifyFollow: async (taskId) => {
        try {
            const response = await axiosInstance.post(`/tasks/${taskId}/verify-follow`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // ===== ADMIN METHODS =====
    
    // Admin: Get all pending submissions
    getPendingSubmissions: async () => {
        try {
            const response = await axiosInstance.get('/tasks/admin/pending');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Review submission
    reviewSubmission: async (reviewData) => {
        try {
            const response = await axiosInstance.post('/tasks/admin/review', reviewData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Get all tasks (for management)
    getAllTasks: async () => {
        try {
            const response = await axiosInstance.get('/tasks/admin/all');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Create new task
    createTask: async (taskData) => {
        try {
            const response = await axiosInstance.post('/tasks/admin', taskData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Update task
    updateTask: async (taskId, taskData) => {
        try {
            const response = await axiosInstance.put(`/tasks/admin/${taskId}`, taskData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Delete task (soft delete)
    deleteTask: async (taskId) => {
        try {
            const response = await axiosInstance.delete(`/tasks/admin/${taskId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Admin: Toggle wildcard status
    toggleWildcard: async (taskId) => {
        try {
            const response = await axiosInstance.post(`/tasks/admin/${taskId}/toggle-wildcard`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

export default taskApi;