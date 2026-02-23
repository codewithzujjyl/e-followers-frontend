// src/store/adminSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock API calls - replace with actual
export const fetchUsers = createAsyncThunk(
  "admin/fetchUsers",
  async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return [
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "USER",
        status: "active",
        rank: "GOLD",
        rankScore: 2450,
        tasksCompleted: 47,
        totalEarned: 9400,
        joined: "2024-01-15",
        lastActive: "2024-02-20",
        avatar: "https://i.pravatar.cc/150?img=1"
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        role: "USER",
        status: "active",
        rank: "SILVER",
        rankScore: 1800,
        tasksCompleted: 32,
        totalEarned: 6400,
        joined: "2024-02-01",
        lastActive: "2024-02-19",
        avatar: "https://i.pravatar.cc/150?img=2"
      },
      {
        id: 3,
        name: "Bob Johnson",
        email: "bob@example.com",
        role: "USER",
        status: "suspended",
        rank: "BRONZE",
        rankScore: 1200,
        tasksCompleted: 12,
        totalEarned: 2400,
        joined: "2023-12-10",
        lastActive: "2024-02-15",
        avatar: "https://i.pravatar.cc/150?img=3"
      },
      {
        id: 4,
        name: "Alice Brown",
        email: "alice@example.com",
        role: "ADMIN",
        status: "active",
        rank: "PLATINUM",
        rankScore: 5000,
        tasksCompleted: 89,
        totalEarned: 17800,
        joined: "2024-01-20",
        lastActive: "2024-02-20",
        avatar: "https://i.pravatar.cc/150?img=4"
      },
      {
        id: 5,
        name: "Charlie Wilson",
        email: "charlie@example.com",
        role: "USER",
        status: "pending",
        rank: "BRONZE",
        rankScore: 450,
        tasksCompleted: 5,
        totalEarned: 1000,
        joined: "2024-02-18",
        lastActive: "2024-02-18",
        avatar: "https://i.pravatar.cc/150?img=5"
      }
    ];
  }
);

export const fetchVerifications = createAsyncThunk(
  "admin/fetchVerifications",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return [
      {
        id: 101,
        userId: 1,
        userName: "John Doe",
        taskName: "Tech World",
        platform: "Instagram",
        screenshot: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600",
        submittedAt: "2024-02-20T10:30:00",
        status: "pending",
        reward: 200
      },
      {
        id: 102,
        userId: 2,
        userName: "Jane Smith",
        taskName: "Startup Hub",
        platform: "YouTube",
        screenshot: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600",
        submittedAt: "2024-02-20T11:45:00",
        status: "pending",
        reward: 200
      },
      {
        id: 103,
        userId: 3,
        userName: "Bob Johnson",
        taskName: "Dev Talks",
        platform: "Twitter",
        screenshot: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600",
        submittedAt: "2024-02-19T15:20:00",
        status: "approved",
        reward: 200
      },
      {
        id: 104,
        userId: 4,
        userName: "Alice Brown",
        taskName: "AI Insider",
        platform: "LinkedIn",
        screenshot: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600",
        submittedAt: "2024-02-19T09:15:00",
        status: "rejected",
        reward: 200
      }
    ];
  }
);

export const fetchStats = createAsyncThunk(
  "admin/fetchStats",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      totalUsers: 1250,
      activeUsers: 987,
      pendingVerifications: 23,
      completedTasks: 4567,
      totalRevenue: 1250000,
      revenueToday: 45000,
      revenueMonth: 450000,
      avgSuccessRate: "94%",
      topPerformer: "Tech World",
      newUsersToday: 12,
      suspendedUsers: 5
    };
  }
);

export const fetchRevenue = createAsyncThunk(
  "admin/fetchRevenue",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      daily: [45000, 52000, 48000, 61000, 55000, 67000, 72000],
      weekly: [320000, 380000, 410000, 390000, 430000],
      monthly: [1250000, 1450000, 1680000, 1520000],
      total: 5890000
    };
  }
);

// ✅ ADD THIS - fetchActivityLogs export
export const fetchActivityLogs = createAsyncThunk(
  "admin/fetchActivityLogs",
  async () => {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    return [
      { id: 1, user: "John Doe", action: "Completed verification", time: "5 min ago", status: "success" },
      { id: 2, user: "Jane Smith", action: "Submitted proof", time: "15 min ago", status: "pending" },
      { id: 3, user: "Bob Johnson", action: "Account suspended", time: "1 hour ago", status: "error" },
      { id: 4, user: "Alice Brown", action: "Payment received", time: "2 hours ago", status: "success" },
      { id: 5, user: "Charlie Wilson", action: "Flagged for review", time: "3 hours ago", status: "warning" },
      { id: 6, user: "Eve Adams", action: "New user registered", time: "4 hours ago", status: "info" },
      { id: 7, user: "David Lee", action: "Task approved", time: "5 hours ago", status: "success" }
    ];
  }
);

export const approveVerification = createAsyncThunk(
  "admin/approveVerification",
  async (verificationId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return verificationId;
  }
);

export const rejectVerification = createAsyncThunk(
  "admin/rejectVerification",
  async ({ verificationId, reason }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { verificationId, reason };
  }
);

export const updateUserStatus = createAsyncThunk(
  "admin/updateUserStatus",
  async ({ userId, status }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { userId, status };
  }
);

export const updateUserRole = createAsyncThunk(
  "admin/updateUserRole",
  async ({ userId, role }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { userId, role };
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    users: [],
    verifications: [],
    stats: null,
    revenue: null,
    activityLogs: [],
    loading: false,
    error: null,
    filters: {
      userStatus: "all",
      userRole: "all",
      verificationStatus: "pending",
      searchTerm: ""
    }
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUserFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = {
        userStatus: "all",
        userRole: "all",
        verificationStatus: "pending",
        searchTerm: ""
      };
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      
      // Fetch Verifications
      .addCase(fetchVerifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVerifications.fulfilled, (state, action) => {
        state.loading = false;
        state.verifications = action.payload;
      })
      .addCase(fetchVerifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      
      // Fetch Stats
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      
      // Fetch Revenue
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.revenue = action.payload;
      })
      
      // ✅ Fetch Activity Logs
      .addCase(fetchActivityLogs.fulfilled, (state, action) => {
        state.activityLogs = action.payload;
      })
      
      // Approve Verification
      .addCase(approveVerification.fulfilled, (state, action) => {
        const verification = state.verifications.find(v => v.id === action.payload);
        if (verification) {
          verification.status = "approved";
        }
      })
      
      // Reject Verification
      .addCase(rejectVerification.fulfilled, (state, action) => {
        const verification = state.verifications.find(v => v.id === action.payload.verificationId);
        if (verification) {
          verification.status = "rejected";
          verification.rejectionReason = action.payload.reason;
        }
      })
      
      // Update User Status
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        const user = state.users.find(u => u.id === action.payload.userId);
        if (user) {
          user.status = action.payload.status;
        }
      })
      
      // Update User Role
      .addCase(updateUserRole.fulfilled, (state, action) => {
        const user = state.users.find(u => u.id === action.payload.userId);
        if (user) {
          user.role = action.payload.role;
        }
      });
  },
});

export const { clearError, setUserFilter, resetFilters } = adminSlice.actions;
export default adminSlice.reducer;