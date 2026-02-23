// src/store/followSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock API calls - replace with actual
export const fetchTasks = createAsyncThunk(
  "follow/fetchTasks",
  async (planId, { rejectWithValue }) => {
    try {
      const tasks = [
        {
          id: 1,
          name: "Tech World",
          platform: "Instagram",
          profileImage: "https://i.pravatar.cc/150?img=1",
          followLink: "https://instagram.com/techworld",
          category: "Technology",
          followers: "1.2M",
          reward: 200,
          completed: false,
          offenseCount: 0,
          penalty: false
        },
        // ... other tasks
      ];
      return tasks;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const submitProof = createAsyncThunk(
  "follow/submitProof",
  async ({ taskId, file, userId, followedAt }, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { 
        taskId, 
        success: true,
        submittedAt: new Date().toISOString(),
        verificationId: "VER_" + Date.now()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ✅ ADD THIS - startTask action
export const startTask = createAsyncThunk(
  "follow/startTask",
  async ({ taskId, userId }, { rejectWithValue }) => {
    try {
      // Simulate API call to start task
      await new Promise(resolve => setTimeout(resolve, 500));
      return { 
        taskId, 
        startedAt: new Date().toISOString(),
        followedAt: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const followSlice = createSlice({
  name: "follow",
  initialState: {
    tasks: [],
    completedTasks: {},
    pendingVerification: {},
    proofs: {},
    loading: false,
    error: null,
    taskProgress: {
      totalAssigned: 0,
      inProgress: 0,
      submitted: 0,
      completed: 0,
      totalPoints: 0
    },
    stats: {
      totalEarned: 0,
      tasksCompleted: 0,
      successRate: 0,
      streak: 0
    }
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetTasks: (state) => {
      state.tasks = [];
      state.completedTasks = {};
      state.pendingVerification = {};
    },
    updateStats: (state) => {
      const completedCount = Object.keys(state.completedTasks).length;
      const verifiedCount = Object.values(state.completedTasks).filter(t => t.verified).length;
      
      state.stats = {
        totalEarned: verifiedCount * 200,
        tasksCompleted: completedCount,
        successRate: completedCount > 0 ? Math.round((verifiedCount / completedCount) * 100) : 0,
        streak: state.stats.streak
      };
    },
    setTaskProgress: (state, action) => {
      state.taskProgress = action.payload;
    },
    addProof: (state, action) => {
      const { taskId, file } = action.payload;
      state.proofs[taskId] = {
        file,
        uploadedAt: new Date().toISOString()
      };
    },
    completeTask: (state, action) => {
      const taskId = action.payload;
      state.completedTasks[taskId] = {
        completedAt: new Date().toISOString(),
        verified: false
      };
    },
    setTasks: (state, action) => {
      state.tasks = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // ✅ ADD THIS - startTask cases
      .addCase(startTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(startTask.fulfilled, (state, action) => {
        state.loading = false;
        // Update the task in the tasks array
        const taskIndex = state.tasks.findIndex(t => t.id === action.payload.taskId);
        if (taskIndex !== -1) {
          state.tasks[taskIndex].started = true;
          state.tasks[taskIndex].followedAt = action.payload.followedAt;
        }
      })
      .addCase(startTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Submit Proof
      .addCase(submitProof.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitProof.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingVerification[action.payload.taskId] = action.payload;
      })
      .addCase(submitProof.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  clearError, 
  resetTasks, 
  updateStats, 
  addProof,  
  completeTask,
  setTasks,
  setTaskProgress
} = followSlice.actions;

export default followSlice.reducer;