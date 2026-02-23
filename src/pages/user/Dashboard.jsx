import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  Award,
  Rocket,
  Sparkles,
  Target,
  Zap,
  Calendar,
  ArrowRight,
  Gift,
  Crown,
  Star,
  Activity,
  BarChart3,
  Globe,
  ThumbsUp,
  MessageCircle,
  Share2,
  Eye,
  AlertTriangle,
  ShoppingBag,
  LayoutDashboard,
  RefreshCw,
  XCircle
} from "lucide-react";
import dashboardApi from '../../api/dashboardApi';
import FollowerProgress from '../../components/dashboard/FollowerProgress';
import PenaltyStatus from '../../components/dashboard/PenaltyStatus';
import DeadlineAlert from '../../components/dashboard/DeadlineAlert';
import PopularPlans from '../../components/plans/PopularPlans';
import { useWebSocket } from '../../context/WebSocketContext';
import { toast } from 'react-hot-toast';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { pendingCount, userCount, penaltyStatus, setPenaltyStatus } = useWebSocket();
  
  // State for real data
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Existing mock state (fallback)
  const [stats, setStats] = useState({
    totalEarnings: 12500,
    pendingTasks: 3,
    completedTasks: 47,
    successRate: 94,
    rank: user?.rank || "GOLD",
    rankScore: user?.rankScore || 2450,
    nextRank: "PLATINUM",
    pointsToNext: 550,
    followers: 12800,
    engagement: 8.4,
    views: 45000
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: "Task Completed", detail: "Followed Tech World", time: "2 min ago", icon: CheckCircle, color: "green" },
    { id: 2, action: "Payment Received", detail: "Rs. 1,000 credited", time: "1 hour ago", icon: DollarSign, color: "blue" },
    { id: 3, action: "Rank Up!", detail: "Reached GOLD rank", time: "3 hours ago", icon: Award, color: "yellow" },
    { id: 4, action: "New Follower", detail: "Startup Hub followed you", time: "5 hours ago", icon: Users, color: "purple" },
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, name: "Follow Tech World", platform: "Instagram", reward: 200, status: "pending", due: "2 hours" },
    { id: 2, name: "Follow Startup Hub", platform: "YouTube", reward: 200, status: "pending", due: "5 hours" },
    { id: 3, name: "Follow Dev Talks", platform: "Twitter", reward: 200, status: "completed", due: "Done" },
  ]);

  // Fetch real data
  useEffect(() => {
    fetchDashboardData();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardApi.getDashboardStats();
      if (response.success) {
        setDashboardData(response.data);
        
        // Update local stats with real data
        if (response.data.userInfo) {
          setStats(prev => ({
            ...prev,
            rank: response.data.userInfo.rank || prev.rank,
            rankScore: response.data.userInfo.rankScore || prev.rankScore,
          }));
        }
        
        // Update penalty status if available
        if (response.data.penaltyStatus) {
          setPenaltyStatus(response.data.penaltyStatus);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load dashboard');
      toast.error('Failed to refresh dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleRemovePenalty = () => {
    navigate('/shop');
  };

  const handleDismissDeadline = (index) => {
    if (dashboardData?.upcomingDeadlines) {
      const newDeadlines = [...dashboardData.upcomingDeadlines];
      newDeadlines.splice(index, 1);
      setDashboardData({
        ...dashboardData,
        upcomingDeadlines: newDeadlines
      });
    }
  };

  const handleViewPlan = (planId) => {
    toast.info('Plan details view coming soon!');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <LayoutDashboard className="absolute top-5 left-1/2 transform -translate-x-1/2 w-6 h-6 text-purple-500" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Deadline Alerts */}
      {dashboardData?.upcomingDeadlines?.length > 0 && (
        <motion.div variants={itemVariants}>
          <DeadlineAlert
            warnings={dashboardData.upcomingDeadlines}
            onDismiss={handleDismissDeadline}
            onView={handleViewPlan}
          />
        </motion.div>
      )}

      {/* Welcome Section */}
      <motion.div variants={itemVariants} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl"></div>
        <div className="absolute inset-0 bg-black opacity-10"></div>
        
        {/* Animated Background Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                scale: 0
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        <div className="relative p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span className="text-sm font-medium text-blue-100">Welcome back!</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">{user?.name || "John Doe"}</h1>
              <p className="text-blue-100 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                {dashboardData?.followerProgress?.overallPercentage?.toFixed(1) || 0}% overall progress
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex gap-4">
              <div className="bg-white/20 rounded-xl px-4 py-2 backdrop-blur">
                <p className="text-xs text-blue-100">Rank</p>
                <p className="text-xl font-bold flex items-center gap-1">
                  <Crown className="w-4 h-4 text-yellow-300" />
                  {stats.rank}
                </p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2 backdrop-blur">
                <p className="text-xs text-blue-100">Points</p>
                <p className="text-xl font-bold">{dashboardData?.rewardStatus?.currentPoints || stats.rankScore}</p>
              </div>
            </div>
          </div>

          {/* Progress to next rank */}
          <div className="mt-6 bg-white/20 rounded-xl p-4 backdrop-blur">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Progress to {stats.nextRank}</span>
              <span className="text-sm font-bold">{stats.pointsToNext} points needed</span>
            </div>
            <div className="h-2 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((stats.rankScore % 1000) / 1000) * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          label="Total Earnings"
          value={`Rs. ${stats.totalEarnings.toLocaleString()}`}
          change="+12.5%"
          color="green"
          bg="from-green-500 to-green-600"
        />
        <StatCard
          icon={CheckCircle}
          label="Completed Tasks"
          value={stats.completedTasks}
          change="+8"
          color="blue"
          bg="from-blue-500 to-blue-600"
        />
        <StatCard
          icon={Clock}
          label="Pending Tasks"
          value={stats.pendingTasks}
          change="-3"
          color="orange"
          bg="from-orange-500 to-orange-600"
        />
        <StatCard
          icon={Target}
          label="Success Rate"
          value={`${stats.successRate}%`}
          change="+5.2%"
          color="purple"
          bg="from-purple-500 to-purple-600"
        />
      </motion.div>

      {/* Popular Plans Section - NEW */}
      <motion.div variants={itemVariants}>
        <PopularPlans />
      </motion.div>

      {/* Penalty Status */}
      {penaltyStatus && penaltyStatus.totalOffenses > 0 && (
        <motion.div variants={itemVariants}>
          <PenaltyStatus
            penaltyStatus={penaltyStatus}
            onRemovePenalty={handleRemovePenalty}
          />
        </motion.div>
      )}

      {/* Active Plans */}
      {dashboardData?.planSummaries?.length > 0 && (
        <motion.div variants={itemVariants} className="space-y-4">
          <h2 className="text-xl font-bold dark:text-white">Your Plans</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dashboardData.planSummaries.map((plan) => (
              <FollowerProgress key={plan.id} plan={plan} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Tasks */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          {/* Tasks Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold dark:text-white">Today's Tasks</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">You have {stats.pendingTasks} pending tasks</p>
                </div>
              </div>
              <button
                onClick={() => navigate("/follow-tasks")}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {tasks.map((task) => (
                <motion.div
                  key={task.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 rounded-xl border ${
                    task.status === 'completed' 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                      : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        task.status === 'completed' 
                          ? 'bg-green-500' 
                          : 'bg-gradient-to-r from-blue-500 to-purple-500'
                      }`}>
                        {task.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <Activity className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold dark:text-white">{task.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{task.platform}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600 dark:text-blue-400">Rs. {task.reward}</p>
                      <p className={`text-xs ${
                        task.status === 'completed' 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-orange-600 dark:text-orange-400'
                      }`}>
                        {task.status === 'completed' ? 'Completed' : `Due in ${task.due}`}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Activity Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold dark:text-white">Weekly Activity</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Your performance this week</p>
                </div>
              </div>
            </div>

            <div className="h-48 flex items-end justify-between gap-2">
              {[65, 45, 80, 55, 70, 85, 60].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column - Stats & Activity */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Rank Card */}
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Crown className="w-8 h-8" />
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Current Rank</span>
            </div>
            <h3 className="text-3xl font-bold mb-1">{stats.rank}</h3>
            <p className="text-yellow-100 mb-4">{stats.rankScore} points</p>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Next: {stats.nextRank}</span>
                <span>{stats.pointsToNext} pts needed</span>
              </div>
              <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((stats.rankScore % 1000) / 1000) * 100}%` }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Social Stats */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-lg font-bold mb-4 dark:text-white">Social Stats</h2>
            <div className="space-y-4">
              <SocialStat icon={Users} label="Total Followers" value={stats.followers.toLocaleString()} change="+234" color="blue" />
              <SocialStat icon={ThumbsUp} label="Engagement Rate" value={`${stats.engagement}%`} change="+0.8%" color="green" />
              <SocialStat icon={Eye} label="Profile Views" value={stats.views.toLocaleString()} change="+1.2k" color="purple" />
              <SocialStat icon={Share2} label="Shares" value="3,450" change="+156" color="orange" />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-lg font-bold mb-4 dark:text-white">Recent Activity</h2>
            <div className="space-y-4">
              {dashboardData?.recentActivity?.length > 0 
                ? dashboardData.recentActivity.map((activity, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-start gap-3"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0`}>
                        {activity.type === 'GAIN' && <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />}
                        {activity.type === 'LOSS' && <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />}
                        {activity.type === 'REPLACEMENT' && <RefreshCw className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium dark:text-white">{activity.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(activity.date).toLocaleDateString()}
                        </p>
                      </div>
                    </motion.div>
                  ))
                : recentActivity.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <motion.div
                        key={activity.id}
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-${activity.color}-100 dark:bg-${activity.color}-900/30 flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-4 h-4 text-${activity.color}-600 dark:text-${activity.color}-400`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium dark:text-white">{activity.action}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{activity.detail}</p>
                        </div>
                        <span className="text-xs text-gray-400">{activity.time}</span>
                      </motion.div>
                    );
                  })
              }
            </div>
            
            <button className="w-full mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline text-center">
              View All Activity
            </button>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <QuickAction
          icon={Rocket}
          label="Boost Account"
          color="purple"
          onClick={() => navigate("/plans")}
        />
        <QuickAction
          icon={Gift}
          label="Claim Rewards"
          color="green"
          onClick={() => navigate("/rewards")}
        />
        <QuickAction
          icon={Users}
          label="Refer Friends"
          color="blue"
          onClick={() => navigate("/referrals")}
        />
        <QuickAction
          icon={Sparkles}
          label="Upgrade Plan"
          color="orange"
          onClick={() => navigate("/plans")}
        />
      </motion.div>
    </motion.div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, change, color, bg }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className={`bg-gradient-to-br ${bg} rounded-2xl shadow-xl p-6 text-white overflow-hidden relative`}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-8 -mt-8"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-white opacity-10 rounded-full -ml-6 -mb-6"></div>
      
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-6 h-6" />
        <span className="text-sm bg-white/20 px-2 py-1 rounded-full">{change}</span>
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-sm opacity-80">{label}</div>
    </motion.div>
  );
}

// Social Stat Component
function SocialStat({ icon: Icon, label, value, change, color }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg bg-${color}-100 dark:bg-${color}-900/30 flex items-center justify-center`}>
          <Icon className={`w-4 h-4 text-${color}-600 dark:text-${color}-400`} />
        </div>
        <div>
          <p className="text-sm font-medium dark:text-white">{label}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{value}</p>
        </div>
      </div>
      <span className={`text-xs font-medium text-${color}-600 dark:text-${color}-400`}>
        {change}
      </span>
    </div>
  );
}

// Quick Action Component
function QuickAction({ icon: Icon, label, color, onClick }) {
  const colors = {
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    blue: "from-blue-500 to-blue-600",
    orange: "from-orange-500 to-orange-600",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`bg-gradient-to-r ${colors[color]} text-white rounded-xl p-4 flex items-center justify-between group`}
    >
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5" />
        <span className="font-medium">{label}</span>
      </div>
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </motion.button>
  );
}