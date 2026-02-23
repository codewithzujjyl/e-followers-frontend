// src/store/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load user from localStorage if exists
const storedUser = localStorage.getItem("user");

// 🔴 TEST USER WITH ACTIVE PENALTY - Change role to "USER" to test normal user
const testUser = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  role: "ADMIN", // Keep as USER/MODERATOR/ADMIN to test normal user with penalty
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  phone: "+977 9841234567",
  address: "Kathmandu, Nepal",
  rank: "PLATINUM",
  rankScore: 2450,
  totalTasks: 47,
  completedTasks: 42,
  successRate: "89%",
  createdAt: "2024-01-15T10:30:00.000Z",
  
  // 🔴 ACTIVE PENALTY - This will trigger the penalty tab in sidebar
  penalties: [
    {
      id: "pen_123456",
      type: "BAN_24H", // 24 hour ban
      reason: "Unfollow violation - 2nd offense",
      pointsDeducted: 200,
      appliedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      banUntil: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(), // 22 hours left
      offenseCount: 2
    }
  ]
};

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : testUser,
  loading: false,
  error: null,
  isAuthenticated: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    updateUserProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("user", JSON.stringify(state.user));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user");
    },
    clearError: (state) => {
      state.error = null;
    },
    // Add test penalty (if you need to add more)
    addTestPenalty: (state) => {
      if (!state.user.penalties) {
        state.user.penalties = [];
      }
      
      const newPenalty = {
        id: "pen_" + Date.now(),
        type: "BAN_24H",
        reason: "Test penalty - unfollow detected",
        pointsDeducted: 200,
        appliedAt: new Date().toISOString(),
        banUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        offenseCount: (state.user.penalties?.length || 0) + 1
      };
      
      state.user.penalties.push(newPenalty);
      localStorage.setItem("user", JSON.stringify(state.user));
    },
    // Remove all penalties
    clearTestPenalties: (state) => {
      state.user.penalties = [];
      localStorage.setItem("user", JSON.stringify(state.user));
    }
  },
});

export const { 
  setUser, 
  updateUserProfile, 
  logout, 
  clearError, 
  addTestPenalty, 
  clearTestPenalties 
} = authSlice.actions;

export default authSlice.reducer;