// src/pages/user/Rewards.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { 
  fetchRewards,
  fetchAchievements,
  fetchDailyRewards,
  fetchAvailableRewards,
  claimDailyReward,
  purchaseReward,
  addPoints
} from "../../store/rewardsSlice";
import ThemeToggle from "../../components/common/ThemeToggle";
import { 
  Award, 
  Star, 
  Trophy, 
  Gift, 
  Zap, 
  Flame,
  Crown,
  Sparkles,
  Target,
  CheckCircle,
  Clock,
  TrendingUp,
  ShoppingBag,
  History,
  Lock,
  Unlock
} from "lucide-react";

export default function Rewards() {
  const dispatch = useDispatch();
  const { 
    points, 
    streak, 
    tier, 
    nextTier, 
    pointsToNextTier,
    multipliers,
    achievements,
    dailyRewards,
    availableRewards,
    loading,
    history
  } = useSelector((state) => state.rewards);
  
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedReward, setSelectedReward] = useState(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  useEffect(() => {
    dispatch(fetchRewards());
    dispatch(fetchAchievements());
    dispatch(fetchDailyRewards());
    dispatch(fetchAvailableRewards());
  }, [dispatch]);

  const handleClaimDaily = () => {
    dispatch(claimDailyReward()).then(() => {
      dispatch(fetchRewards());
    });
  };

  const handlePurchase = (reward) => {
    if (points >= reward.cost) {
      setSelectedReward(reward);
      setShowPurchaseModal(true);
    }
  };

  const confirmPurchase = () => {
    if (selectedReward) {
      dispatch(purchaseReward(selectedReward.id)).then(() => {
        dispatch(fetchRewards());
        setShowPurchaseModal(false);
        setSelectedReward(null);
      });
    }
  };

  const getTierColor = () => {
    switch(tier) {
      case "PLATINUM": return "from-purple-500 to-purple-600";
      case "GOLD": return "from-yellow-500 to-yellow-600";
      case "SILVER": return "from-gray-400 to-gray-500";
      default: return "from-amber-600 to-amber-700";
    }
  };

  const getTierIcon = () => {
    switch(tier) {
      case "PLATINUM": return <Crown className="w-8 h-8" />;
      case "GOLD": return <Trophy className="w-8 h-8" />;
      case "SILVER": return <Award className="w-8 h-8" />;
      default: return <Star className="w-8 h-8" />;
    }
  };

  const progressPercentage = (points / (points + pointsToNextTier)) * 100;

  if (loading && !points) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading rewards...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Loyalty Rewards</h1>
          <p className="text-gray-600 dark:text-gray-400">Earn points, unlock achievements, and redeem rewards</p>
        </motion.div>

        {/* Points & Tier Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-6 text-white mb-8 relative overflow-hidden"
        >
          {/* Animated background */}
          <div className="absolute inset-0 bg-white opacity-10">
            <div className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-white rounded-full opacity-20 animate-pulse"></div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur">
                  {getTierIcon()}
                </div>
                <div>
                  <p className="text-sm opacity-90">Current Tier</p>
                  <h2 className="text-3xl font-bold">{tier}</h2>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Total Points</p>
                <p className="text-4xl font-bold">{points.toLocaleString()}</p>
              </div>
            </div>

            {/* Progress to next tier */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress to {nextTier}</span>
                <span className="font-bold">{pointsToNextTier} points needed</span>
              </div>
              <div className="h-3 bg-white/30 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>

            {/* Multipliers */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-white/20 rounded-lg p-3 text-center">
                <p className="text-xs opacity-80">Base</p>
                <p className="text-xl font-bold">{multipliers.base}x</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3 text-center">
                <p className="text-xs opacity-80">Streak</p>
                <p className="text-xl font-bold">{multipliers.streak.toFixed(1)}x</p>
              </div>
              <div className="bg-white/20 rounded-lg p-3 text-center">
                <p className="text-xs opacity-80">Tier</p>
                <p className="text-xl font-bold">{multipliers.tier}x</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
        >
          <TabButton active={activeTab === "overview"} onClick={() => setActiveTab("overview")} icon={Star} label="Overview" />
          <TabButton active={activeTab === "daily"} onClick={() => setActiveTab("daily")} icon={Clock} label="Daily Rewards" />
          <TabButton active={activeTab === "achievements"} onClick={() => setActiveTab("achievements")} icon={Trophy} label="Achievements" />
          <TabButton active={activeTab === "shop"} onClick={() => setActiveTab("shop")} icon={ShoppingBag} label="Rewards Shop" />
          <TabButton active={activeTab === "history"} onClick={() => setActiveTab("history")} icon={History} label="History" />
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard
                  icon={Flame}
                  label="Current Streak"
                  value={`${streak} days`}
                  subValue="Best: 14 days"
                  color="orange"
                />
                <StatCard
                  icon={Target}
                  label="Achievements"
                  value={`${achievements.filter(a => a.completed).length}/${achievements.length}`}
                  subValue={`${achievements.filter(a => !a.completed).length} left`}
                  color="blue"
                />
                <StatCard
                  icon={Zap}
                  label="Total Multiplier"
                  value={`${multipliers.total.toFixed(2)}x`}
                  subValue="On all earnings"
                  color="purple"
                />
              </div>

              {/* Recent Achievements */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-semibold mb-4 dark:text-white">Recent Achievements</h3>
                <div className="space-y-3">
                  {achievements.filter(a => a.completed).slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div>
                          <p className="font-medium dark:text-white">{achievement.name}</p>
                          <p className="text-sm text-gray-500">{achievement.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-green-600">+{achievement.reward}</span>
                        <p className="text-xs text-gray-400">{achievement.dateEarned}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Milestones */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-semibold mb-4 dark:text-white">Next Milestones</h3>
                <div className="space-y-3">
                  {achievements.filter(a => !a.completed).slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl opacity-50">{achievement.icon}</span>
                        <div>
                          <p className="font-medium dark:text-white">{achievement.name}</p>
                          <p className="text-sm text-gray-500">{achievement.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full" 
                            style={{ width: `${(achievement.progress / achievement.requirement) * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{achievement.progress}/{achievement.requirement}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Daily Rewards Tab */}
          {activeTab === "daily" && (
            <motion.div
              key="daily"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Flame className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold dark:text-white mb-2">Daily Login Streak</h2>
                <p className="text-gray-600 dark:text-gray-400">Day {dailyRewards?.streak || 0} streak • Claim your daily reward!</p>
              </div>

              {/* Streak Calendar */}
              <div className="grid grid-cols-7 gap-3 mb-8">
                {dailyRewards?.rewards.map((day, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center p-2 ${
                      day.claimed
                        ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-500'
                        : index + 1 === dailyRewards.streak
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 border-2 border-yellow-500 animate-pulse'
                        : 'bg-gray-100 dark:bg-gray-900'
                    }`}
                  >
                    <span className="text-sm font-bold mb-1">Day {day.day}</span>
                    <span className="text-lg font-bold text-green-600">+{day.reward}</span>
                    {day.claimed && <CheckCircle className="w-4 h-4 text-green-500 mt-1" />}
                    {index + 1 === dailyRewards.streak && !day.claimed && (
                      <Sparkles className="w-4 h-4 text-yellow-500 mt-1" />
                    )}
                  </div>
                ))}
              </div>

              {/* Claim Button */}
              {!dailyRewards?.claimedToday && (
                <button
                  onClick={handleClaimDaily}
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Claiming...
                    </div>
                  ) : (
                    `Claim Day ${dailyRewards?.streak} Reward (+${dailyRewards?.todayReward})`
                  )}
                </button>
              )}

              {dailyRewards?.claimedToday && (
                <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-xl text-center">
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="font-medium text-green-700 dark:text-green-300">Already claimed today!</p>
                  <p className="text-sm text-green-600 dark:text-green-400">Come back tomorrow for Day {dailyRewards.streak + 1}</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Achievements Tab */}
          {activeTab === "achievements" && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 rounded-xl border-2 ${
                    achievement.completed
                      ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                      : 'border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{achievement.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold dark:text-white">{achievement.name}</h3>
                        {achievement.completed ? (
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full">Completed</span>
                        ) : (
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">In Progress</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{achievement.description}</p>
                      
                      {!achievement.completed ? (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{achievement.progress}/{achievement.requirement}</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 rounded-full" 
                              style={{ width: `${(achievement.progress / achievement.requirement) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-green-600">+{achievement.reward} points</span>
                          <span className="text-xs text-gray-400">Earned: {achievement.dateEarned}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Rewards Shop Tab */}
          {activeTab === "shop" && (
            <motion.div
              key="shop"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {availableRewards.map((reward) => (
                <motion.div
                  key={reward.id}
                  whileHover={{ scale: 1.02 }}
                  className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border-2 ${
                    points >= reward.cost ? 'border-green-200 dark:border-green-900' : 'border-gray-200 dark:border-gray-700 opacity-75'
                  }`}
                >
                  {reward.popular && (
                    <div className="absolute top-2 right-2">
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full">
                        POPULAR
                      </span>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="text-4xl mb-3">{reward.icon}</div>
                    <h3 className="text-lg font-bold dark:text-white mb-2">{reward.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{reward.description}</p>
                    
                    {reward.duration && (
                      <p className="text-xs text-gray-400 mb-2">Duration: {reward.duration}</p>
                    )}
                    
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-2xl font-bold text-purple-600">{reward.cost} pts</span>
                      <button
                        onClick={() => handlePurchase(reward)}
                        disabled={points < reward.cost}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                          points >= reward.cost
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {points >= reward.cost ? 'Redeem' : 'Need More'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* History Tab */}
          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4 dark:text-white">Points History</h3>
              <div className="space-y-3">
                {history.length > 0 ? (
                  history.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <div>
                        <p className="font-medium dark:text-white">{item.type === 'purchase' ? 'Redeemed: ' + item.reward : 'Earned: ' + item.source}</p>
                        <p className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</p>
                      </div>
                      <span className={`font-bold ${item.type === 'purchase' ? 'text-red-600' : 'text-green-600'}`}>
                        {item.type === 'purchase' ? '-' : '+'}{item.amount} pts
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-8">No history yet</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Purchase Confirmation Modal */}
      <AnimatePresence>
        {showPurchaseModal && selectedReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setShowPurchaseModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="text-5xl mb-4">{selectedReward.icon}</div>
                <h2 className="text-2xl font-bold dark:text-white mb-2">Confirm Purchase</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Are you sure you want to redeem {selectedReward.name}?
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span>Cost:</span>
                  <span className="font-bold text-purple-600">{selectedReward.cost} points</span>
                </div>
                <div className="flex justify-between">
                  <span>Your Balance:</span>
                  <span className="font-bold">{points} points</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 my-3 pt-3">
                  <div className="flex justify-between font-bold">
                    <span>After Purchase:</span>
                    <span className={points - selectedReward.cost >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {points - selectedReward.cost} points
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPurchase}
                  disabled={loading}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    'Confirm'
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Tab Button Component
function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
        active
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, subValue, color }) {
  const colors = {
    orange: 'from-orange-500 to-red-500',
    blue: 'from-blue-500 to-indigo-500',
    purple: 'from-purple-500 to-pink-500'
  };

  return (
    <div className={`bg-gradient-to-br ${colors[color]} rounded-xl p-6 text-white`}>
      <div className="flex items-center gap-3 mb-3">
        <Icon className="w-5 h-5 opacity-80" />
        <span className="text-sm opacity-80">{label}</span>
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <p className="text-xs opacity-70">{subValue}</p>
    </div>
  );
}