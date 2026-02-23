import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  BarChart3,
  PieChart,
  ArrowLeft,
  Loader,
  UserCheck,
  UserX,
  Target,
  Search,
  DollarSign
} from "lucide-react";
import adminApi from "../../api/adminApi";
import distributionApi from "../../api/distributionApi";
import userApi from "../../api/userApi";
import { toast } from "react-hot-toast";

export default function UserDistributionStats({ onBack }) {
  const [stats, setStats] = useState(null);
  const [oversubscribed, setOversubscribed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availableCapacity, setAvailableCapacity] = useState(null);
  
  // User capacity check state
  const [searchTerm, setSearchTerm] = useState('');
  const [searchedUser, setSearchedUser] = useState(null);
  const [userCapacity, setUserCapacity] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [tasksToSimulate, setTasksToSimulate] = useState(5);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsData, oversubscribedData, capacityData] = await Promise.all([
        adminApi.getDistributionStats(),
        adminApi.getOversubscribedUsers(),
        distributionApi.getAvailableCapacity()
      ]);
      setStats(statsData);
      setOversubscribed(oversubscribedData);
      setAvailableCapacity(capacityData);
    } catch (error) {
      console.error("Failed to fetch distribution data:", error);
      toast.error("Failed to load distribution data");
    } finally {
      setLoading(false);
    }
  };

  const searchUser = async () => {
    if (!searchTerm.trim()) return;
    
    setSearchLoading(true);
    try {
      const userData = await userApi.findUser(searchTerm);
      setSearchedUser(userData);
      
      const capacityData = await distributionApi.checkUserCapacity(userData.id);
      setUserCapacity(capacityData);
    } catch (error) {
      toast.error('User not found');
      setSearchedUser(null);
      setUserCapacity(null);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSimulate = async () => {
    if (!searchedUser) return;
    
    setSimulating(true);
    try {
      const result = await distributionApi.simulatePurchase(searchedUser.id, tasksToSimulate);
      toast.success(`Simulation: ${result.message}`);
    } catch (error) {
      toast.error(error.message || 'Simulation failed');
    } finally {
      setSimulating(false);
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          User Distribution Analytics
        </h2>
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Real Users"
          value={stats?.totalRealUsers || 0}
          subValue={`Admins: ${stats?.totalAdmins || 0} | Mods: ${stats?.totalModerators || 0}`}
          color="blue"
        />
        <StatCard
          icon={Target}
          label="Followers Owed"
          value={stats?.totalFollowersOwed || 0}
          subValue={`Consumed: ${stats?.totalFollowersConsumed || 0}`}
          color="green"
        />
        <StatCard
          icon={AlertTriangle}
          label="Total Deficit"
          value={stats?.totalDeficit || 0}
          subValue="Pending unfollows"
          color="red"
        />
        <StatCard
          icon={TrendingUp}
          label="Utilization"
          value={`${stats?.utilizationRate?.toFixed(1) || 0}%`}
          subValue={`Remaining: ${stats?.remainingCapacity || 0}`}
          color="purple"
        />
      </div>

      {/* Available Capacity Overview - NEW */}
      {availableCapacity && (
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-4">System Capacity Overview</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm opacity-80">Total Capacity</p>
              <p className="text-2xl font-bold">{availableCapacity.totalCapacity}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Consumed</p>
              <p className="text-2xl font-bold">{availableCapacity.consumed}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Remaining</p>
              <p className="text-2xl font-bold">{availableCapacity.remaining}</p>
            </div>
          </div>
          <div className="mt-4 h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full"
              style={{ width: `${availableCapacity.utilization}%` }}
            />
          </div>
          <p className="text-sm mt-2 opacity-80">{availableCapacity.utilization}% utilized</p>
        </div>
      )}

      {/* User Capacity Check - NEW */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
          <Search className="w-5 h-5" />
          User Capacity Check
        </h3>

        <div className="flex gap-2 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter user email or ID..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700"
            />
          </div>
          <button
            onClick={searchUser}
            disabled={searchLoading}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            {searchLoading ? <Loader className="w-5 h-5 animate-spin" /> : 'Search'}
          </button>
        </div>

        {/* User Info & Capacity */}
        {searchedUser && userCapacity && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
              <h4 className="font-semibold mb-2">{searchedUser.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{searchedUser.email}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Total Real Users</p>
                  <p className="text-xl font-bold">{userCapacity.totalRealUsers}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Followers Owed</p>
                  <p className="text-xl font-bold">{userCapacity.followersOwed}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Followers Consumed</p>
                  <p className="text-xl font-bold">{userCapacity.followersConsumed}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Remaining Capacity</p>
                  <p className="text-xl font-bold">{userCapacity.remainingCapacity}</p>
                </div>
              </div>

              <div className={`mt-4 p-3 rounded-lg ${
                userCapacity.canPurchaseMore 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                <div className="flex items-center gap-2">
                  {userCapacity.canPurchaseMore 
                    ? <CheckCircle className="w-5 h-5" />
                    : <AlertTriangle className="w-5 h-5" />
                  }
                  <span className="font-medium">
                    {userCapacity.canPurchaseMore 
                      ? 'Eligible for purchase' 
                      : 'Cannot purchase more plans'}
                  </span>
                </div>
              </div>
            </div>

            {/* Simulation */}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Simulate Purchase</h4>
              <div className="flex gap-3">
                <input
                  type="number"
                  value={tasksToSimulate}
                  onChange={(e) => setTasksToSimulate(parseInt(e.target.value))}
                  min="1"
                  className="w-24 px-3 py-2 border rounded-lg dark:bg-gray-700"
                />
                <button
                  onClick={handleSimulate}
                  disabled={simulating}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                >
                  {simulating ? (
                    <Loader className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <DollarSign className="w-4 h-4" />
                      Simulate Purchase
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Progress Bar - Overall System Capacity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">System Capacity</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Total Users: {stats?.totalRealUsers || 0}</span>
              <span>Consumed: {stats?.totalFollowersConsumed || 0}</span>
            </div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(stats?.utilizationRate || 0, 100)}%` }}
                className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {stats?.remainingCapacity > 0 
                ? `${stats.remainingCapacity} users still available for new follows`
                : '⚠️ System at maximum capacity!'}
            </p>
          </div>
        </div>
      </div>

      {/* Oversubscribed Users Alert */}
      {oversubscribed.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h3 className="font-semibold text-red-700 dark:text-red-300">
              Oversubscribed Users Detected ({oversubscribed.length})
            </h3>
          </div>
          <p className="text-sm text-red-600 dark:text-red-400 mb-4">
            These users owe more followers than are available in the system.
          </p>
          
          <div className="space-y-3">
            {oversubscribed.map((user) => (
              <div
                key={user.userId}
                className="bg-white dark:bg-gray-800 rounded-lg p-3 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium dark:text-white">{user.userName}</p>
                  <p className="text-sm text-gray-500">{user.userEmail}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">
                    <span className="font-bold text-red-600">{user.followersOwed}</span>
                    <span className="text-gray-500"> owed</span>
                  </p>
                  <p className="text-xs text-gray-400">
                    Consumed: {user.followersConsumed} | Deficit: {user.deficit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Capacity by User Type */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TypeCard
          label="Real Users"
          count={stats?.totalRealUsers || 0}
          percentage={100}
          color="blue"
        />
        <TypeCard
          label="Admins"
          count={stats?.totalAdmins || 0}
          percentage={(stats?.totalAdmins / (stats?.totalRealUsers + stats?.totalAdmins + stats?.totalModerators || 1)) * 100}
          color="purple"
        />
        <TypeCard
          label="Moderators"
          count={stats?.totalModerators || 0}
          percentage={(stats?.totalModerators / (stats?.totalRealUsers + stats?.totalAdmins + stats?.totalModerators || 1)) * 100}
          color="green"
        />
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, subValue, color }) {
  const colors = {
    blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    green: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    red: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
    purple: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800"
  };

  const textColors = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    red: "text-red-600 dark:text-red-400",
    purple: "text-purple-600 dark:text-purple-400"
  };

  return (
    <div className={`${colors[color]} border rounded-xl p-4`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-5 h-5 ${textColors[color]}`} />
        <span className={`text-sm font-medium ${textColors[color]}`}>{label}</span>
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{subValue}</p>
    </div>
  );
}

// Type Card Component
function TypeCard({ label, count, percentage, color }) {
  const colors = {
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    green: "bg-green-500"
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium dark:text-gray-300">{label}</span>
        <span className="text-lg font-bold dark:text-white">{count}</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colors[color]} rounded-full`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-2">{percentage.toFixed(1)}% of total</p>
    </div>
  );
}