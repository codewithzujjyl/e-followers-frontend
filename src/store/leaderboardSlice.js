// src/store/leaderboardSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock API call - replace with actual API
export const fetchLeaderboard = createAsyncThunk(
  "leaderboard/fetchLeaderboard",
  async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return [
      { 
        id: 1, 
        name: "Tech World", 
        handle: "@techworld", 
        rank: "GOLD", 
        rankScore: 2450, 
        avatar: "https://i.pravatar.cc/150?img=1",
        coverImage: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200",
        bio: "Tech influencer • Gadget reviews • Daily tech news",
        category: "Technology",
        followers: "1.2M",
        platform: "Instagram",
        stats: {
          followers: "1.2M",
          engagement: "8.4%",
          avgLikes: "45K",
          avgComments: "2.3K",
          totalEarnings: "₹2.5L",
          brandDeals: 12
        },
        promotions: [
          { brand: "Samsung", type: "Unboxing Video", earnings: "₹15,000", image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600" },
          { brand: "Apple", type: "Review", earnings: "₹25,000", image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=600" }
        ],
        media: [
          { type: 'image', url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600', likes: 1234, comments: 89 },
          { type: 'image', url: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600', likes: 2345, comments: 156 },
          { type: 'video', url: '#', thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600', likes: 5678, comments: 432 },
        ]
      },
      { 
        id: 2, 
        name: "Startup Hub", 
        handle: "@startuphub", 
        rank: "SILVER", 
        rankScore: 1800, 
        avatar: "https://i.pravatar.cc/150?img=2",
        coverImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200",
        bio: "Startup news • Entrepreneur tips • Business growth",
        category: "Business",
        followers: "850K",
        platform: "YouTube",
        stats: {
          followers: "850K",
          engagement: "6.2%",
          avgLikes: "32K",
          avgComments: "1.8K",
          totalEarnings: "₹1.8L",
          brandDeals: 8
        },
        promotions: [
          { brand: "Stripe", type: "Payment Integration", earnings: "₹12,000", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600" },
        ],
        media: [
          { type: 'image', url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600', likes: 2345, comments: 156 },
        ]
      },
      { 
        id: 3, 
        name: "Dev Talks", 
        handle: "@devtalks", 
        rank: "BRONZE", 
        rankScore: 1200, 
        avatar: "https://i.pravatar.cc/150?img=3",
        coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200",
        bio: "Programming tutorials • Code reviews • Tech career advice",
        category: "Programming",
        followers: "450K",
        platform: "Twitter/X",
        stats: {
          followers: "450K",
          engagement: "5.1%",
          avgLikes: "18K",
          avgComments: "890",
          totalEarnings: "₹85K",
          brandDeals: 4
        },
        promotions: [
          { brand: "GitHub", type: "Dev Tool Review", earnings: "₹8,000", image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600" },
        ],
        media: [
          { type: 'image', url: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600', likes: 1234, comments: 89 },
        ]
      },
      { 
        id: 4, 
        name: "AI Insider", 
        handle: "@aiinsider", 
        rank: "PLATINUM", 
        rankScore: 3200, 
        avatar: "https://i.pravatar.cc/150?img=4",
        coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200",
        bio: "AI/ML news • Tools & tutorials • Future tech",
        category: "AI/ML",
        followers: "2.1M",
        platform: "LinkedIn",
        stats: {
          followers: "2.1M",
          engagement: "9.2%",
          avgLikes: "89K",
          avgComments: "4.5K",
          totalEarnings: "₹4.2L",
          brandDeals: 18
        },
        promotions: [
          { brand: "OpenAI", type: "API Tutorial", earnings: "₹35,000", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600" },
          { brand: "Google AI", type: "Workshop", earnings: "₹28,000", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600" },
        ],
        media: [
          { type: 'video', url: '#', thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600', likes: 12345, comments: 890 },
        ]
      },
      { 
        id: 5, 
        name: "Growth Labs", 
        handle: "@growthlabs", 
        rank: "GOLD", 
        rankScore: 2100, 
        avatar: "https://i.pravatar.cc/150?img=5",
        coverImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200",
        bio: "Marketing strategies • Growth hacks • Conversion optimization",
        category: "Marketing",
        followers: "980K",
        platform: "Facebook",
        stats: {
          followers: "980K",
          engagement: "7.8%",
          avgLikes: "41K",
          avgComments: "2.1K",
          totalEarnings: "₹2.1L",
          brandDeals: 10
        },
        promotions: [
          { brand: "HubSpot", type: "Marketing Guide", earnings: "₹18,000", image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600" },
        ],
        media: [
          { type: 'image', url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600', likes: 3456, comments: 234 },
        ]
      },
    ];
  }
);

const leaderboardSlice = createSlice({
  name: "leaderboard",
  initialState: {
    profiles: [],
    selectedProfile: null,
    loading: false,
    error: null,
    filters: {
      rank: "all",
      search: "",
    },
  },
  reducers: {
    setSelectedProfile: (state, action) => {
      state.selectedProfile = action.payload;
    },
    clearSelectedProfile: (state) => {
      state.selectedProfile = null;
    },
    setRankFilter: (state, action) => {
      state.filters.rank = action.payload;
    },
    setSearchFilter: (state, action) => {
      state.filters.search = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        rank: "all",
        search: "",
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaderboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = action.payload;
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { 
  setSelectedProfile, 
  clearSelectedProfile, 
  setRankFilter, 
  setSearchFilter, 
  clearFilters 
} = leaderboardSlice.actions;

export default leaderboardSlice.reducer;