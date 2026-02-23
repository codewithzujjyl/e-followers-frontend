// src/pages/user/FollowTasksDashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchTasks } from "../../store/followSlice";
import FollowCard from "../../components/follow/FollowCard";
import ThemeToggle from "../../components/common/ThemeToggle";
import { 
  Trophy, 
  Award, 
  TrendingUp, 
  Clock,
  CheckCircle,
  Target,
  Zap,
  Sparkles,
  Medal,
  Star
} from "lucide-react";

export default function FollowTasksDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { tasks, stats, loading } = useSelector((state) => state.follow);
  const { selectedPlan } = useSelector((state) => state.plan);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    if (!selectedPlan) {
      navigate("/plans");
    } else {
      dispatch(fetchTasks(selectedPlan.id));
    }
  }, [dispatch, selectedPlan, navigate]);

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === "completed") return task.completed;
    if (activeFilter === "pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercentage = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your tasks...</p>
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
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Follow Tasks</h1>
                <p className="text-blue-100">Complete tasks to earn rewards and boost your rank</p>
              </div>
              <div className="bg-white/20 rounded-lg px-4 py-2">
                <span className="text-sm font-medium">Plan: {selectedPlan?.name}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-bold">{completedCount}/{tasks.length} Tasks</span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <StatCard
            icon={Trophy}
            label="Total Earned"
            value={`Rs. ${stats.totalEarned}`}
            change="+200"
            color="yellow"
          />
          <StatCard
            icon={CheckCircle}
            label="Completed"
            value={stats.tasksCompleted}
            change="+5"
            color="green"
          />
          <StatCard
            icon={Target}
            label="Success Rate"
            value={`${stats.successRate}%`}
            change="+2%"
            color="blue"
          />
          <StatCard
            icon={Zap}
            label="Current Streak"
            value={`${stats.streak} days`}
            change="🔥"
            color="purple"
          />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-3 mb-6"
        >
          <FilterButton
            active={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            label="All Tasks"
            count={tasks.length}
          />
          <FilterButton
            active={activeFilter === "pending"}
            onClick={() => setActiveFilter("pending")}
            label="Pending"
            count={tasks.filter(t => !t.completed).length}
          />
          <FilterButton
            active={activeFilter === "completed"}
            onClick={() => setActiveFilter("completed")}
            label="Completed"
            count={completedCount}
          />
        </motion.div>

        {/* Tasks Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {filteredTasks.map((task, index) => (
            <FollowCard key={task.id} task={task} index={index} />
          ))}
        </motion.div>

        {/* Completion Message */}
        {completedCount === tasks.length && tasks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 p-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl text-white text-center"
          >
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">All Tasks Completed!</h2>
            <p className="text-green-100 mb-6">
              You've earned Rs. {stats.totalEarned} and unlocked premium features!
            </p>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors"
            >
              Go to Dashboard
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, change, color }) {
  const colors = {
    yellow: "from-yellow-500 to-orange-500",
    green: "from-green-500 to-emerald-500",
    blue: "from-blue-500 to-indigo-500",
    purple: "from-purple-500 to-pink-500"
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`bg-gradient-to-br ${colors[color]} rounded-xl p-4 text-white`}
    >
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-5 h-5" />
        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{change}</span>
      </div>
      <div className="text-xl font-bold mb-1">{value}</div>
      <div className="text-xs opacity-80">{label}</div>
    </motion.div>
  );
}

// Filter Button Component
function FilterButton({ active, onClick, label, count }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${
        active
          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
      }`}
    >
      {label} ({count})
    </button>
  );
}