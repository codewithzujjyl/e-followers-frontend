// src/api/paymentApi.js
import axiosInstance from './axios';

const paymentApi = {
    // Initiate payment
    initiatePayment: async (paymentData) => {
        try {
            const response = await axiosInstance.post('/payments/initiate', paymentData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Verify Khalti payment
    verifyKhalti: async (verificationData) => {
        try {
            const response = await axiosInstance.post('/payments/khalti/verify', verificationData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Verify eSewa payment
    verifyEsewa: async (verificationData) => {
        try {
            const response = await axiosInstance.post('/payments/esewa/verify', verificationData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get payment status
    getPaymentStatus: async (orderId) => {
        try {
            const response = await axiosInstance.get(`/payments/status/${orderId}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    
};

export default paymentApi;