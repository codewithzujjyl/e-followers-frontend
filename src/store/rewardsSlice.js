// src/store/rewardsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock API calls - replace with actual
export const fetchRewards = createAsyncThunk(
  "rewards/fetchRewards",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      points: 2450,
      streak: 7,
      tier: "GOLD",
      nextTier: "PLATINUM",
      pointsToNextTier: 550,
      multipliers: {
        base: 1,
        streak: 1.3,
        tier: 1.5,
        total: 1.95
      }
    };
  }
);

export const fetchAchievements = createAsyncThunk(
  "rewards/fetchAchievements",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return [
      {
        id: 1,
        name: "First Follow",
        description: "Complete your first follow task",
        icon: "🌟",
        requirement: 1,
        progress: 1,
        completed: true,
        reward: 100,
        dateEarned: "2024-02-15"
      },
      {
        id: 2,
        name: "Task Master",
        description: "Complete 10 tasks",
        icon: "🎯",
        requirement: 10,
        progress: 7,
        completed: false,
        reward: 500
      },
      {
        id: 3,
        name: "Streak Starter",
        description: "Maintain 3-day streak",
        icon: "🔥",
        requirement: 3,
        progress: 7,
        completed: true,
        reward: 200,
        dateEarned: "2024-02-18"
      },
      {
        id: 4,
        name: "Social Butterfly",
        description: "Follow 5 different platforms",
        icon: "🦋",
        requirement: 5,
        progress: 3,
        completed: false,
        reward: 300
      },
      {
        id: 5,
        name: "Gold Member",
        description: "Reach Gold rank",
        icon: "🥇",
        requirement: 2000,
        progress: 2450,
        completed: true,
        reward: 1000,
        dateEarned: "2024-02-10"
      },
      {
        id: 6,
        name: "Week Warrior",
        description: "Complete tasks 7 days in a row",
        icon: "⚔️",
        requirement: 7,
        progress: 7,
        completed: true,
        reward: 500,
        dateEarned: "2024-02-20"
      }
    ];
  }
);

export const fetchDailyRewards = createAsyncThunk(
  "rewards/fetchDailyRewards",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      available: true,
      streak: 7,
      todayReward: 200,
      nextReward: 250,
      claimedToday: false,
      rewards: [
        { day: 1, reward: 50, claimed: true },
        { day: 2, reward: 50, claimed: true },
        { day: 3, reward: 75, claimed: true },
        { day: 4, reward: 75, claimed: true },
        { day: 5, reward: 100, claimed: true },
        { day: 6, reward: 150, claimed: true },
        { day: 7, reward: 200, claimed: false }
      ]
    };
  }
);

export const claimDailyReward = createAsyncThunk(
  "rewards/claimDailyReward",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { claimed: true, reward: 200 };
  }
);

export const fetchAvailableRewards = createAsyncThunk(
  "rewards/fetchAvailableRewards",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    return [
      {
        id: 101,
        name: "Points Booster",
        description: "2x points for 24 hours",
        icon: "⚡",
        cost: 500,
        type: "boost",
        duration: "24h",
        popular: true
      },
      {
        id: 102,
        name: "Priority Verification",
        description: "Skip the queue for 1 week",
        icon: "🚀",
        cost: 1000,
        type: "perk",
        duration: "7 days"
      },
      {
        id: 103,
        name: "Exclusive Badge",
        description: "Show off your loyalty",
        icon: "👑",
        cost: 2000,
        type: "badge",
        rarity: "rare"
      },
      {
        id: 104,
        name: "Free Task",
        description: "Complete any task for free",
        icon: "🎫",
        cost: 1500,
        type: "task"
      },
      {
        id: 105,
        name: "Mystery Box",
        description: "Random reward up to 1000 points",
        icon: "📦",
        cost: 800,
        type: "mystery"
      },
      {
        id: 106,
        name: "Double Streak",
        description: "Double streak points for 3 days",
        icon: "🔥",
        cost: 1200,
        type: "boost",
        duration: "3 days"
      }
    ];
  }
);

export const purchaseReward = createAsyncThunk(
  "rewards/purchaseReward",
  async (rewardId, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return rewardId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const rewardsSlice = createSlice({
  name: "rewards",
  initialState: {
    points: 0,
    streak: 0,
    tier: "BRONZE",
    nextTier: "SILVER",
    pointsToNextTier: 1000,
    multipliers: {
      base: 1,
      streak: 1,
      tier: 1,
      total: 1
    },
    achievements: [],
    dailyRewards: null,
    availableRewards: [],
    loading: false,
    error: null,
    history: []
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addPoints: (state, action) => {
      state.points += action.payload;
      // Check for tier upgrade
      if (state.points >= 10000 && state.tier !== "PLATINUM") {
        state.tier = "PLATINUM";
        state.multipliers.tier = 2;
      } else if (state.points >= 5000 && state.tier !== "GOLD") {
        state.tier = "GOLD";
        state.multipliers.tier = 1.5;
      } else if (state.points >= 2000 && state.tier !== "SILVER") {
        state.tier = "SILVER";
        state.multipliers.tier = 1.2;
      }
      
      // Update total multiplier
      state.multipliers.total = state.multipliers.base * state.multipliers.streak * state.multipliers.tier;
      
      // Update next tier info
      if (state.tier === "BRONZE") {
        state.nextTier = "SILVER";
        state.pointsToNextTier = 2000 - state.points;
      } else if (state.tier === "SILVER") {
        state.nextTier = "GOLD";
        state.pointsToNextTier = 5000 - state.points;
      } else if (state.tier === "GOLD") {
        state.nextTier = "PLATINUM";
        state.pointsToNextTier = 10000 - state.points;
      } else {
        state.nextTier = "MAX";
        state.pointsToNextTier = 0;
      }
    },
    updateStreak: (state, action) => {
      state.streak = action.payload;
      state.multipliers.streak = 1 + Math.min(state.streak * 0.1, 2);
      state.multipliers.total = state.multipliers.base * state.multipliers.streak * state.multipliers.tier;
    },
    addToHistory: (state, action) => {
      state.history.unshift(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Rewards
      .addCase(fetchRewards.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRewards.fulfilled, (state, action) => {
        state.loading = false;
        state.points = action.payload.points;
        state.streak = action.payload.streak;
        state.tier = action.payload.tier;
        state.nextTier = action.payload.nextTier;
        state.pointsToNextTier = action.payload.pointsToNextTier;
        state.multipliers = action.payload.multipliers;
      })
      .addCase(fetchRewards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      
      // Fetch Achievements
      .addCase(fetchAchievements.fulfilled, (state, action) => {
        state.achievements = action.payload;
      })
      
      // Fetch Daily Rewards
      .addCase(fetchDailyRewards.fulfilled, (state, action) => {
        state.dailyRewards = action.payload;
      })
      
      // Claim Daily Reward
      .addCase(claimDailyReward.pending, (state) => {
        state.loading = true;
      })
      .addCase(claimDailyReward.fulfilled, (state, action) => {
        state.loading = false;
        if (state.dailyRewards) {
          state.dailyRewards.claimedToday = true;
          state.points += action.payload.reward;
          state.dailyRewards.rewards[state.dailyRewards.streak - 1].claimed = true;
        }
      })
      .addCase(claimDailyReward.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch Available Rewards
      .addCase(fetchAvailableRewards.fulfilled, (state, action) => {
        state.availableRewards = action.payload;
      })
      
      // Purchase Reward
      .addCase(purchaseReward.pending, (state) => {
        state.loading = true;
      })
      .addCase(purchaseReward.fulfilled, (state, action) => {
        state.loading = false;
        const reward = state.availableRewards.find(r => r.id === action.payload);
        if (reward) {
          state.points -= reward.cost;
          state.history.unshift({
            type: "purchase",
            reward: reward.name,
            cost: reward.cost,
            date: new Date().toISOString()
          });
        }
      })
      .addCase(purchaseReward.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, addPoints, updateStreak, addToHistory } = rewardsSlice.actions;
export default rewardsSlice.reducer;