import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trophy, Award, TrendingUp, Search, Filter, Crown, 
  X, Play, Heart, MessageCircle, Share2, Eye, Star,
  Instagram, Youtube, Twitter, Facebook, Linkedin,
  ThumbsUp, Users, DollarSign, AlertTriangle, Ban,
  Clock, Shield, Calendar, Camera, Film, Lock,
  Sparkles, Zap, Gem, ChevronRight, CheckCircle
} from "lucide-react";
import { useSelector } from "react-redux";
import RankBadge from "./RankBadge";

// ==================== PERMISSIONS HOOK ====================
const useRankPermissions = (userRank, viewerRank) => {
  const rankLevels = {
    'BRONZE': 1,
    'SILVER': 2,
    'GOLD': 3,
    'PLATINUM': 4
  };

  const viewerLevel = rankLevels[viewerRank] || 1;
  const userLevel = rankLevels[userRank] || 1;

  const canView = viewerLevel >= userLevel;

  return {
    canView,
    canViewBanner: canView && viewerLevel >= 2,
    canViewPromotions: canView && viewerLevel >= 2,
    canViewEarnings: canView && viewerLevel >= 3,
    canViewMedia: canView && viewerLevel >= 2,
    canViewFullMedia: canView && viewerLevel >= 3,
    canViewPredictive: viewerLevel >= 4,
    canViewBrandDeals: canView && viewerLevel >= 3,
    viewerLevel,
    userLevel
  };
};

// ==================== PROFILE MODAL ====================
function ProfilePreviewModal({ profile, onClose }) {
  const [activeTab, setActiveTab] = useState("promotion");
  const { user: viewer } = useSelector((state) => state.auth);
  const viewerRank = viewer?.rank || 'BRONZE';
  
  const permissions = useRankPermissions(profile.rank, viewerRank);

  if (!profile) return null;

  if (!permissions.canView) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 sm:p-8 text-center mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <Lock className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-xl sm:text-2xl font-bold dark:text-white mb-2">Access Denied</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
            You need to be at least {profile.rank} rank to view this profile.
          </p>
          <button
            onClick={onClose}
            className="px-4 sm:px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm sm:text-base"
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    );
  }

  const mediaItems = profile.media || [
    { type: 'image', url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600', likes: 1234, comments: 89 },
    { type: 'image', url: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600', likes: 2345, comments: 156 },
    { type: 'video', url: '#', thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600', likes: 5678, comments: 432 },
  ];

  const promotions = profile.promotions || [
    { brand: "Nike", type: "Sponsored Post", earnings: "₹5,000", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
    { brand: "Spotify", type: "Playlist Promotion", earnings: "₹3,500", image: "https://images.unsplash.com/photo-1611339555312-f607c3b8298f?w=600" },
    { brand: "Amazon", type: "Affiliate Link", earnings: "₹2,800", image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=600" },
  ];

  const stats = profile.stats || {
    followers: "1.2M",
    engagement: "8.4%",
    avgLikes: "45K",
    avgComments: "2.3K",
    totalEarnings: "₹2.5L",
    brandDeals: 12,
    rank: profile.rank,
    rankScore: profile.rankScore,
    projectedGrowth: "+15%",
    bestTimeToPost: "3 PM - 5 PM"
  };

  const getBannerForRank = (rank) => {
    const banners = {
      'PLATINUM': 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200',
      'GOLD': 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200',
      'SILVER': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
      'BRONZE': null
    };
    return banners[profile.rank] || null;
  };

  const bannerImage = getBannerForRank(profile.rank);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto mx-2 sm:mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`relative h-32 sm:h-48 ${!bannerImage ? 'bg-gradient-to-r from-gray-700 to-gray-900' : ''}`}>
          {permissions.canViewBanner && bannerImage ? (
            <img 
              src={bannerImage}
              className="w-full h-full object-cover"
              alt="Cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500 mb-2" />
              <p className="text-xs sm:text-sm text-gray-400">Reach Silver rank to unlock banners</p>
            </div>
          )}
          
          <button
            onClick={onClose}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 p-1.5 sm:p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>
          
          <div className="absolute top-2 left-2 sm:top-4 sm:left-4">
            <RankBadge rank={profile.rank} verified={profile.verified} />
          </div>

          {profile.hasPenalty && (
            <div className="absolute top-2 left-20 sm:top-4 sm:left-32 bg-red-600 text-white px-2 sm:px-4 py-1 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 shadow-lg">
              <Ban className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="font-bold text-xs sm:text-sm">Penalized</span>
            </div>
          )}
        </div>

        <div className="relative px-4 sm:px-6 pb-4 sm:pb-6">
          <div className="absolute -top-12 sm:-top-16 left-4 sm:left-6">
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl border-4 border-white dark:border-gray-800 shadow-xl"
              />
              {profile.verified && (
                <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-purple-500 rounded-full p-1 sm:p-1.5 border-2 border-white">
                  <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
              )}
            </div>
          </div>

          <div className="pt-12 sm:pt-16 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold dark:text-white">{profile.name}</h2>
                {profile.verified && (
                  <span className="flex items-center gap-1 text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                    <CheckCircle className="w-3 h-3" /> Verified
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{profile.handle}</p>
              <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">{profile.bio || "Content creator"}</p>
            </div>
            
            <div className="flex gap-2">
              {profile.rank === 'PLATINUM' && <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />}
              {profile.rank === 'GOLD' && <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mt-4 sm:mt-6">
            <StatBadge icon={Users} label="Followers" value={stats.followers} />
            <StatBadge icon={Heart} label="Engagement" value={stats.engagement} />
            <StatBadge icon={Eye} label="Avg Views" value={stats.avgLikes} />
            <StatBadge icon={Award} label="Rank Score" value={stats.rankScore} />
          </div>

          {permissions.canViewEarnings && (
            <div className="grid grid-cols-2 gap-2 sm:gap-4 mt-4">
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-2 sm:p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400">Total Earnings</p>
                <p className="text-base sm:text-xl font-bold text-green-600 dark:text-green-400">{stats.totalEarnings}</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-2 sm:p-3">
                <p className="text-xs text-gray-500 dark:text-gray-400">Brand Deals</p>
                <p className="text-base sm:text-xl font-bold text-blue-600 dark:text-blue-400">{stats.brandDeals}</p>
              </div>
            </div>
          )}

          {permissions.canViewPredictive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 sm:p-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl text-white"
            >
              <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                AI-Powered Predictions
              </h4>
              <div className="grid grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                <div>
                  <p className="opacity-80">Projected Growth</p>
                  <p className="text-base sm:text-xl font-bold">{stats.projectedGrowth}</p>
                </div>
                <div>
                  <p className="opacity-80">Best Time to Post</p>
                  <p className="text-base sm:text-xl font-bold">{stats.bestTimeToPost}</p>
                </div>
              </div>
            </motion.div>
          )}

          {profile.hasPenalty && <PenaltySection profile={profile} />}

          {(permissions.canViewPromotions || permissions.canViewMedia) && (
            <div className="flex gap-2 sm:gap-4 border-b border-gray-200 dark:border-gray-700 mt-4 sm:mt-6 overflow-x-auto pb-1">
              {permissions.canViewPromotions && (
                <button
                  onClick={() => setActiveTab("promotion")}
                  className={`pb-2 px-2 sm:px-4 font-medium transition-colors relative text-xs sm:text-sm whitespace-nowrap ${
                    activeTab === "promotion" 
                      ? 'text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  Promotions
                  {activeTab === "promotion" && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                    />
                  )}
                </button>
              )}
              {permissions.canViewMedia && (
                <button
                  onClick={() => setActiveTab("media")}
                  className={`pb-2 px-2 sm:px-4 font-medium transition-colors relative text-xs sm:text-sm whitespace-nowrap ${
                    activeTab === "media" 
                      ? 'text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {permissions.canViewFullMedia ? 'All Posts' : 'Preview Posts'}
                  {activeTab === "media" && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                    />
                  )}
                </button>
              )}
            </div>
          )}

          <div className="mt-4 sm:mt-6">
            <AnimatePresence mode="wait">
              {activeTab === "promotion" && permissions.canViewPromotions && (
                <motion.div
                  key="promotion"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-3 sm:space-y-4"
                >
                  <h3 className="font-semibold dark:text-white flex items-center gap-2 text-sm sm:text-base">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                    Brand Collaborations
                  </h3>
                  
                  {promotions.slice(0, permissions.canViewFullMedia ? promotions.length : 1).map((promo, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4"
                    >
                      <img
                        src={promo.image}
                        alt={promo.brand}
                        className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold dark:text-white text-sm sm:text-base">{promo.brand}</h4>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{promo.type}</p>
                        {permissions.canViewEarnings ? (
                          <p className="text-base sm:text-lg font-bold text-green-600 dark:text-green-400">{promo.earnings}</p>
                        ) : (
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Lock className="w-3 h-3" />
                            <span>Upgrade to Gold to see earnings</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {!permissions.canViewFullMedia && promotions.length > 1 && (
                    <div className="text-center p-3 sm:p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                      <Lock className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-2 text-gray-500" />
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        {promotions.length - 1} more promotions hidden. 
                        <button className="text-blue-500 ml-1 hover:underline">Upgrade to view</button>
                      </p>
                    </div>
                  )}

                  {permissions.canViewEarnings && (
                    <div className="mt-4 p-3 sm:p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white">
                      <p className="text-xs opacity-90">Total Earnings from Promotions</p>
                      <p className="text-xl sm:text-2xl font-bold">{stats.totalEarnings}</p>
                      <p className="text-xs opacity-75 mt-1">{stats.brandDeals} brand deals this month</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "media" && permissions.canViewMedia && (
                <motion.div
                  key="media"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                    {(permissions.canViewFullMedia ? mediaItems : mediaItems.slice(0, 2)).map((item, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
                      >
                        <img
                          src={item.type === 'video' ? item.thumbnail : item.url}
                          alt="Post"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="text-white text-center p-2">
                            {item.type === 'video' && <Play className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />}
                            <div className="flex items-center justify-center gap-2 sm:gap-3 text-[10px] sm:text-xs">
                              <span className="flex items-center gap-1">
                                <Heart className="w-3 h-3 sm:w-4 sm:h-4" /> {(item.likes/1000).toFixed(1)}K
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" /> {item.comments}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {!permissions.canViewFullMedia && mediaItems.length > 2 && (
                    <div className="mt-4 text-center p-3 sm:p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                      <Lock className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-2 text-gray-500" />
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        {mediaItems.length - 2} more posts hidden. 
                        <button className="text-blue-500 ml-1 hover:underline">Upgrade to view all</button>
                      </p>
                    </div>
                  )}

                  {permissions.canViewFullMedia && (
                    <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
                      <EngagementCard icon={Heart} label="Avg Likes" value={stats.avgLikes} />
                      <EngagementCard icon={MessageCircle} label="Avg Comments" value={stats.avgComments} />
                      <EngagementCard icon={TrendingUp} label="Growth" value="+12.4%" />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {viewerRank !== 'PLATINUM' && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white">
              <h4 className="font-semibold mb-2 text-sm sm:text-base">
                {viewerRank === 'BRONZE' && '🌟 Unlock More Features!'}
                {viewerRank === 'SILVER' && '✨ Go Gold for Exclusive Content!'}
                {viewerRank === 'GOLD' && '💎 Reach Platinum for AI Insights!'}
              </h4>
              <p className="text-xs text-blue-100 mb-3">
                {viewerRank === 'BRONZE' && 'Upgrade to Silver to see promotions and media posts'}
                {viewerRank === 'SILVER' && 'Gold members can see earnings and all media'}
                {viewerRank === 'GOLD' && 'Get AI-powered predictions and analytics'}
              </p>
              <button className="bg-white text-blue-600 px-3 sm:px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center gap-2 text-xs sm:text-sm">
                Upgrade Now <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function PenaltySection({ profile }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysRemaining = (expiryDate) => {
    const diff = new Date(expiryDate) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 sm:mt-6 p-4 sm:p-5 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl text-white"
    >
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
        <h3 className="font-bold text-base sm:text-lg">Active Penalty Details</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-4">
        <div className="bg-white/20 rounded-lg p-2 sm:p-3">
          <p className="text-xs opacity-80">Reason</p>
          <p className="font-bold text-xs sm:text-sm">{profile.penaltyReason || "Unfollow violation"}</p>
        </div>
        <div className="bg-white/20 rounded-lg p-2 sm:p-3">
          <p className="text-xs opacity-80">Points Deducted</p>
          <p className="font-bold text-base sm:text-xl">{profile.penaltyPoints || 200}</p>
        </div>
        <div className="bg-white/20 rounded-lg p-2 sm:p-3">
          <p className="text-xs opacity-80">Penalty Date</p>
          <p className="font-bold text-xs sm:text-sm">{formatDate(profile.penaltyDate || "2024-02-15")}</p>
        </div>
        <div className="bg-white/20 rounded-lg p-2 sm:p-3">
          <p className="text-xs opacity-80">Expires</p>
          <p className="font-bold text-xs sm:text-sm">{formatDate(profile.penaltyExpires || "2024-02-22")}</p>
        </div>
      </div>

      <div className="mt-2 sm:mt-3">
        <div className="flex justify-between text-xs sm:text-sm mb-1">
          <span>Time Remaining</span>
          <span className="font-bold">{getDaysRemaining(profile.penaltyExpires || "2024-02-22")} days</span>
        </div>
        <div className="h-1.5 sm:h-2 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ 
              width: `${100 - (getDaysRemaining(profile.penaltyExpires || "2024-02-22") / 7) * 100}%` 
            }}
            className="h-full bg-white rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

function StatBadge({ icon: Icon, label, value }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-2 sm:p-3 text-center">
      <Icon className="w-3 h-3 sm:w-4 sm:h-4 mx-auto mb-1 text-gray-500 dark:text-gray-400" />
      <p className="text-xs sm:text-sm font-bold dark:text-white">{value}</p>
      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}

function EngagementCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2 sm:p-3">
      <div className="flex items-center gap-1 sm:gap-2 mb-1">
        <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
        <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{label}</span>
      </div>
      <p className="text-sm sm:text-lg font-bold dark:text-white">{value}</p>
    </div>
  );
}

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRank, setFilterRank] = useState("all");
  const [showPenalizedOnly, setShowPenalizedOnly] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const viewerRank = user?.rank || 'BRONZE';

  useEffect(() => {
    setTimeout(() => {
      setUsers([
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
          hasPenalty: false,
          verified: false,
          stats: {
            followers: "1.2M",
            engagement: "8.4%",
            avgLikes: "45K",
            avgComments: "2.3K",
            totalEarnings: "₹2.5L",
            brandDeals: 12,
            projectedGrowth: "+18%",
            bestTimeToPost: "2 PM - 4 PM"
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
          hasPenalty: true,
          verified: false,
          penaltyReason: "Unfollow violation - 2nd offense",
          penaltyPoints: 200,
          penaltyDate: "2024-02-15",
          penaltyExpires: "2024-02-22",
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
          coverImage: null,
          bio: "Programming tutorials • Code reviews • Tech career advice",
          category: "Programming",
          followers: "450K",
          platform: "Twitter/X",
          hasPenalty: false,
          verified: false,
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
          hasPenalty: false,
          verified: true,
          stats: {
            followers: "2.1M",
            engagement: "9.2%",
            avgLikes: "89K",
            avgComments: "4.5K",
            totalEarnings: "₹4.2L",
            brandDeals: 18,
            projectedGrowth: "+32%",
            bestTimeToPost: "8 AM - 10 AM"
          },
          promotions: [
            { brand: "OpenAI", type: "API Tutorial", earnings: "₹35,000", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600" },
            { brand: "Google AI", type: "Workshop", earnings: "₹28,000", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600" },
          ],
          media: [
            { type: 'video', url: '#', thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600', likes: 12345, comments: 890 },
          ]
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.handle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRank = filterRank === "all" || user.rank === filterRank;
    const matchesPenalized = !showPenalizedOnly || (showPenalizedOnly && user.hasPenalty);
    return matchesSearch && matchesRank && matchesPenalized;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => b.rankScore - a.rankScore);
  const top3 = sortedUsers.slice(0, 3);

  const getRowBackgroundColor = (rank, hasPenalty, isVerified) => {
    if (hasPenalty) return 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30';
    
    if (isVerified) {
      return 'bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 hover:from-purple-100 hover:to-indigo-100 dark:hover:from-purple-900/30 dark:hover:to-indigo-900/30 border-l-4 border-purple-500';
    }
    
    switch(rank?.toUpperCase()) {
      case 'PLATINUM':
        return 'bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 hover:from-purple-100 hover:to-indigo-100 dark:hover:from-purple-900/30 dark:hover:to-indigo-900/30 border-l-4 border-purple-500';
      case 'GOLD':
        return 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 hover:from-yellow-100 hover:to-amber-100 dark:hover:from-yellow-900/30 dark:hover:to-amber-900/30 border-l-4 border-yellow-500';
      case 'SILVER':
        return 'bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 hover:from-gray-100 hover:to-slate-100 dark:hover:from-gray-700/50 dark:hover:to-slate-700/50 border-l-4 border-gray-400';
      case 'BRONZE':
        return 'bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 hover:from-amber-100 hover:to-orange-100 dark:hover:from-amber-900/30 dark:hover:to-orange-900/30 border-l-4 border-amber-700';
      default:
        return 'hover:bg-gray-50 dark:hover:bg-gray-700/50';
    }
  };

  const getRankWithColor = (rank) => {
    switch(rank?.toUpperCase()) {
      case 'PLATINUM':
        return { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-300 dark:border-purple-700' };
      case 'GOLD':
        return { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-300', border: 'border-yellow-300 dark:border-yellow-700' };
      case 'SILVER':
        return { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-700 dark:text-gray-300', border: 'border-gray-300 dark:border-gray-600' };
      case 'BRONZE':
        return { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-300 dark:border-amber-700' };
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-700 dark:text-gray-300', border: 'border-gray-300 dark:border-gray-600' };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
          <Trophy className="absolute top-5 left-1/2 transform -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 text-yellow-500" />
        </div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Creator Leaderboard</h2>
              <p className="text-yellow-100 mt-1 text-sm sm:text-base">Your Rank: <RankBadge rank={viewerRank} /></p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 sm:px-4 py-1.5 sm:py-2">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              <span className="text-white text-xs sm:text-sm">Live</span>
            </div>
          </div>
        </div>

        <div className="p-3 sm:p-4 border-b bg-gray-50 dark:bg-gray-900/50">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search creators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterRank}
                onChange={(e) => setFilterRank(e.target.value)}
                className="px-3 py-2 text-sm border rounded-lg dark:bg-gray-700 dark:border-gray-600 flex-1 sm:flex-none"
              >
                <option value="all">All Ranks</option>
                <option value="PLATINUM">Platinum</option>
                <option value="GOLD">Gold</option>
                <option value="SILVER">Silver</option>
                <option value="BRONZE">Bronze</option>
              </select>
              <button
                onClick={() => setShowPenalizedOnly(!showPenalizedOnly)}
                className={`px-3 py-2 rounded-lg border flex items-center gap-2 text-sm ${
                  showPenalizedOnly ? 'bg-red-500 text-white border-red-600' : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Ban className="w-4 h-4" />
                <span className="hidden sm:inline">Penalized</span>
              </button>
            </div>
          </div>
        </div>

        {top3.length > 0 && (
          <div className="p-4 sm:p-6 bg-gradient-to-b from-yellow-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-500 mb-4 flex items-center gap-2">
              <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
              TOP CREATORS
            </h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {top3.map((user, i) => (
                <motion.div
                  key={user.id}
                  onClick={() => setSelectedProfile(user)}
                  className="text-center cursor-pointer group"
                >
                  <div className="relative inline-block">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className={`w-12 h-12 sm:w-20 sm:h-20 rounded-full object-cover border-2 sm:border-4 mx-auto transition-transform group-hover:scale-110 ${
                        i === 0 ? 'border-yellow-400' : i === 1 ? 'border-gray-400' : 'border-amber-600'
                      } ${user.hasPenalty ? 'ring-2 sm:ring-4 ring-red-500' : ''}`}
                    />
                    {user.verified && (
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-purple-500 rounded-full p-0.5 sm:p-1 border-2 border-white">
                        <CheckCircle className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                      </div>
                    )}
                    <div className={`absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-white text-[8px] sm:text-xs font-bold ${
                      i === 0 ? 'bg-yellow-400' : i === 1 ? 'bg-gray-400' : 'bg-amber-600'
                    }`}>
                      #{i+1}
                    </div>
                  </div>
                  <p className="font-bold mt-2 dark:text-white text-xs sm:text-sm truncate">{user.name}</p>
                  <RankBadge rank={user.rank} verified={user.verified} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] lg:min-w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500">Rank</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500">Creator</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 hidden md:table-cell">Category</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 hidden lg:table-cell">Platform</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500">Rank</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500">Points</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {sortedUsers.map((user, idx) => {
                const rankColors = getRankWithColor(user.rank);
                
                return (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setSelectedProfile(user)}
                    className={`cursor-pointer transition-all duration-200 text-xs sm:text-sm ${getRowBackgroundColor(user.rank, user.hasPenalty, user.verified)}`}
                  >
                    <td className="px-2 sm:px-4 py-2 sm:py-3">#{idx + 1}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <img src={user.avatar} alt={user.name} className="w-6 h-6 sm:w-8 sm:h-8 rounded-full" />
                        <div>
                          <p className="font-medium dark:text-white flex items-center gap-1 text-xs sm:text-sm">
                            {user.name}
                            {user.verified && (
                              <span title="Verified Platinum User">
                                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
                              </span>
                            )}
                          </p>
                          <p className="text-[10px] sm:text-xs text-gray-500">{user.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3 hidden md:table-cell text-xs sm:text-sm">{user.category}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3 hidden lg:table-cell text-xs sm:text-sm">{user.platform}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3">
                      <RankBadge rank={user.rank} verified={user.verified} />
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3 font-semibold text-blue-600 text-xs sm:text-sm">{user.rankScore}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3">
                      {user.hasPenalty ? (
                        <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-red-100 text-red-600 rounded-full text-[10px] sm:text-xs">
                          <Ban className="w-2 h-2 sm:w-3 sm:h-3" /> Penalized
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-green-100 text-green-600 rounded-full text-[10px] sm:text-xs">
                          <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-500 rounded-full"></span> Active
                        </span>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-3 sm:px-4 py-2 sm:py-3 bg-gray-50 dark:bg-gray-900 text-[10px] sm:text-xs text-gray-500 text-center">
          Click any profile to see their content • Higher ranks unlock more features • 
          <span className="inline-flex items-center gap-1 ml-1">
            <CheckCircle className="w-3 h-3 text-purple-500" /> Verified Platinum users
          </span>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProfile && (
          <ProfilePreviewModal
            profile={selectedProfile}
            onClose={() => setSelectedProfile(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}