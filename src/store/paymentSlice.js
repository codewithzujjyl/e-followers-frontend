// src/store/paymentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock API calls - replace with actual
export const initiateKhaltiPayment = createAsyncThunk(
  "payment/initiateKhalti",
  async ({ amount, orderId, orderName, customerInfo }, { rejectWithValue }) => {
    try {
      // Simulate API call to your backend
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            pidx: "KHALTI_PIDX_" + Date.now(),
            payment_url: `https://test-pay.khalti.com/?pidx=KHALTI_PIDX_${Date.now()}`,
          });
        }, 1000);
      });
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const initiateEsewaPayment = createAsyncThunk(
  "payment/initiateEsewa",
  async ({ amount, orderId, orderName, customerInfo }, { rejectWithValue }) => {
    try {
      // Simulate API call to your backend
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            refId: "ESEWA_REF_" + Date.now(),
            payment_url: `https://uat.esewa.com.np/epay/main?amt=${amount}&txAmt=0&psc=0&pdc=0&tAmt=${amount}&pid=${orderId}&scd=YOUR_MERCHANT_CODE&su=${window.location.origin}/payment-success&fu=${window.location.origin}/payment-failed`,
          });
        }, 1000);
      });
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const verifyKhaltiPayment = createAsyncThunk(
  "payment/verifyKhalti",
  async ({ pidx, amount }, { rejectWithValue }) => {
    try {
      // Simulate verification
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            status: "Completed",
            transactionId: "TXN_" + Date.now(),
          });
        }, 1000);
      });
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const verifyEsewaPayment = createAsyncThunk(
  "payment/verifyEsewa",
  async ({ refId, oid, amount }, { rejectWithValue }) => {
    try {
      // Simulate verification
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            status: "Completed",
            transactionId: "TXN_" + Date.now(),
          });
        }, 1000);
      });
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    currentPayment: null,
    history: [],
    loading: false,
    error: null,
    verificationStatus: null,
  },
  reducers: {
    clearPaymentError: (state) => {
      state.error = null;
    },
    clearVerificationStatus: (state) => {
      state.verificationStatus = null;
    },
    addToHistory: (state, action) => {
      state.history.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // Khalti Initiate
      .addCase(initiateKhaltiPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initiateKhaltiPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPayment = action.payload;
      })
      .addCase(initiateKhaltiPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // eSewa Initiate
      .addCase(initiateEsewaPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initiateEsewaPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPayment = action.payload;
      })
      .addCase(initiateEsewaPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Khalti Verify
      .addCase(verifyKhaltiPayment.pending, (state) => {
        state.loading = true;
        state.verificationStatus = null;
      })
      .addCase(verifyKhaltiPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.verificationStatus = "success";
        state.history.unshift({
          ...action.payload,
          date: new Date().toISOString(),
          method: "khalti",
        });
      })
      .addCase(verifyKhaltiPayment.rejected, (state, action) => {
        state.loading = false;
        state.verificationStatus = "failed";
        state.error = action.payload;
      })
      
      // eSewa Verify
      .addCase(verifyEsewaPayment.pending, (state) => {
        state.loading = true;
        state.verificationStatus = null;
      })
      .addCase(verifyEsewaPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.verificationStatus = "success";
        state.history.unshift({
          ...action.payload,
          date: new Date().toISOString(),
          method: "esewa",
        });
      })
      .addCase(verifyEsewaPayment.rejected, (state, action) => {
        state.loading = false;
        state.verificationStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearPaymentError, clearVerificationStatus, addToHistory } = paymentSlice.actions;
export default paymentSlice.reducer;