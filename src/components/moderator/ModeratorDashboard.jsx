import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { 
  CheckCircle, 
  Clock, 
  XCircle, 
  BarChart3,
  Loader,
  Shield,
  Eye,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  ArrowRight
} from "lucide-react";
import moderatorApi from "../../api/moderatorApi";
import { useNavigate } from "react-router-dom";

export default function ModeratorDashboard() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    totalReviewed: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    fetchRecentActivity();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await moderatorApi.getStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const fetchRecentActivity = async () => {
    try {
      const data = await moderatorApi.getRecentActivity();
      setRecentActivity(data);
    } catch (error) {
      console.error("Failed to fetch activity:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader className="w-12 h-12 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Moderator Dashboard
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Welcome back, {user?.name || "Moderator"}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Clock}
          label="Pending Reviews"
          value={stats.pending}
          subValue="Awaiting approval"
          color="yellow"
          onClick={() => navigate("/moderator/approvals")}
        />
        <StatCard
          icon={CheckCircle}
          label="Approved"
          value={stats.approved}
          subValue="This month"
          color="green"
        />
        <StatCard
          icon={XCircle}
          label="Rejected"
          value={stats.rejected}
          subValue="This month"
          color="red"
        />
        <StatCard
          icon={Eye}
          label="Total Reviewed"
          value={stats.totalReviewed || stats.approved + stats.rejected}
          subValue="All time"
          color="blue"
        />
      </div>

      {/* Quick Action - Go to Approvals */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white cursor-pointer"
        onClick={() => navigate("/moderator/approvals")}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">Pending Approvals</h3>
              <p className="text-sm opacity-90">You have {stats.pending} submissions to review</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold">{stats.pending}</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-500" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {recentActivity.length > 0 ? (
            recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'approved' ? 'bg-green-500' :
                  activity.type === 'rejected' ? 'bg-red-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium dark:text-white">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                {activity.type === 'approved' && <ThumbsUp className="w-4 h-4 text-green-500" />}
                {activity.type === 'rejected' && <ThumbsDown className="w-4 h-4 text-red-500" />}
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-4">No recent activity</p>
          )}
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-800 dark:text-blue-300">Moderator Permissions</h4>
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
              You can review and approve/reject proof submissions. All actions are logged for admin review.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Stat Card Component (with click handler)
function StatCard({ icon: Icon, label, value, subValue, color, onClick }) {
  const colors = {
    yellow: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
    green: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    red: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
    blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
  };

  const textColors = {
    yellow: "text-yellow-600 dark:text-yellow-400",
    green: "text-green-600 dark:text-green-400",
    red: "text-red-600 dark:text-red-400",
    blue: "text-blue-600 dark:text-blue-400"
  };

  return (
    <div 
      onClick={onClick}
      className={`${colors[color]} border rounded-xl p-4 ${onClick ? 'cursor-pointer hover:shadow-lg transition-all' : ''}`}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-5 h-5 ${textColors[color]}`} />
        <span className={`text-sm font-medium ${textColors[color]}`}>{label}</span>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{subValue}</p>
    </div>
  );
}