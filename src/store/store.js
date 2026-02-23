// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import planReducer from "./planSlice";
import formReducer from "./formSlice";
import paymentReducer from "./paymentSlice";
import followReducer from "./followSlice";
import leaderboardReducer from "./leaderboardSlice";
import adminReducer from "./adminSlice";
import rewardsReducer from "./rewardsSlice"; // Phase 6

export const store = configureStore({
  reducer: {
    auth: authReducer,
    plan: planReducer,
    form: formReducer,
    payment: paymentReducer,
    follow: followReducer,
    leaderboard: leaderboardReducer,
    admin: adminReducer,
    rewards: rewardsReducer, // Add this
  },
});