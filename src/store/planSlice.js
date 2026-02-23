// src/store/planSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock API call - replace with actual
export const fetchPlans = createAsyncThunk(
  "plan/fetchPlans",
  async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return [
      {
        id: 1,
        name: "Starter",
        amount: 1000,
        tasksRequired: 5,
        icon: "🌱",
        color: "green",
        features: [
          "5 follow tasks",
          "Basic support",
          "30 days validity",
          "Standard ranking",
          "Email support"
        ],
        popular: false
      },
      {
        id: 2,
        name: "Premium",
        amount: 10000,
        tasksRequired: 5,
        icon: "⭐",
        color: "purple",
        features: [
          "5 follow tasks",
          "Priority support",
          "90 days validity",
          "Rank boost",
          "Priority approval",
          "2x points",
          "Dedicated manager"
        ],
        popular: true
      },
      {
        id: 3,
        name: "Growth",
        amount: 5000,
        tasksRequired: 5,
        icon: "🚀",
        color: "blue",
        features: [
          "5 follow tasks",
          "Fast approval",
          "60 days validity",
          "Rank points boost",
          "Analytics dashboard",
          "Priority queue"
        ],
        popular: false
      }
    ];
  }
);

// Load selected plan from localStorage
const savedPlan = localStorage.getItem("selectedPlan");

const initialState = {
  availablePlans: [],
  selectedPlan: savedPlan ? JSON.parse(savedPlan) : null,
  userPlans: [],
  loading: false,
  error: null,
};

const planSlice = createSlice({
  name: "plan",
  initialState,
  reducers: {
    setSelectedPlan: (state, action) => {
      state.selectedPlan = action.payload;
      localStorage.setItem("selectedPlan", JSON.stringify(action.payload));
    },
    clearSelectedPlan: (state) => {
      state.selectedPlan = null;
      localStorage.removeItem("selectedPlan");
    },
    addUserPlan: (state, action) => {
      state.userPlans.push(action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
    // Add these missing exports that usePlan.js is looking for
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.availablePlans = action.payload;
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { 
  setSelectedPlan, 
  clearSelectedPlan, 
  addUserPlan, 
  clearError,
  setLoading,
  setError  // Now this is exported
} = planSlice.actions;

export default planSlice.reducer;