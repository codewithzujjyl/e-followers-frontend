// src/store/rankSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchLeaderboard = createAsyncThunk(
  "rank/fetchLeaderboard",
  async (_, { rejectWithValue }) => {
    try {
      // Mock data
      const users = [
        { id: 1, name: "John Doe", email: "john@example.com", rank: "GOLD", rankScore: 2450, avatar: "https://i.pravatar.cc/150?img=1" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", rank: "SILVER", rankScore: 1800, avatar: "https://i.pravatar.cc/150?img=2" },
        { id: 3, name: "Bob Johnson", email: "bob@example.com", rank: "BRONZE", rankScore: 1200, avatar: "https://i.pravatar.cc/150?img=3" },
        { id: 4, name: "Alice Williams", email: "alice@example.com", rank: "PLATINUM", rankScore: 3200, avatar: "https://i.pravatar.cc/150?img=4" },
        { id: 5, name: "Charlie Brown", email: "charlie@example.com", rank: "GOLD", rankScore: 2100, avatar: "https://i.pravatar.cc/150?img=5" },
      ];
      return users;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateUserRank = createAsyncThunk(
  "rank/update",
  async (userId, { rejectWithValue }) => {
    try {
      // Mock rank update
      await new Promise(resolve => setTimeout(resolve, 500));
      return { userId, newRank: "PLATINUM" };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const rankSlice = createSlice({
  name: "rank",
  initialState: {
    leaderboard: [],
    userRank: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearRankError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaderboard.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        state.loading = false;
        state.leaderboard = action.payload;
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateUserRank.fulfilled, (state, action) => {
        const { userId, newRank } = action.payload;
        const user = state.leaderboard.find(u => u.id === userId);
        if (user) user.rank = newRank;
      });
  },
});

export const { clearRankError } = rankSlice.actions;
export default rankSlice.reducer;