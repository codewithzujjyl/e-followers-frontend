import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Award, 
  Search, 
  CheckCircle, 
  XCircle,
  ArrowLeft,
  Loader,
  User,
  Shield,
  Star
} from "lucide-react";
import rankApi from "../../api/rankApi";

export default function AdminVerifiedBadgeManager({ onBack }) {
  const [users, setUsers] = useState([]);
  const [verifiedUsers, setVerifiedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [allUsers, verified] = await Promise.all([
        rankApi.getAllUsers(), // You'll need to add this
        rankApi.getVerifiedUsers()
      ]);
      
      // Filter out admins and moderators
      const regularUsers = allUsers.filter(u => u.role === "USER");
      setUsers(regularUsers);
      setVerifiedUsers(verified);
    } catch (error) {
      showMessage("error", "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const handleToggleVerified = async (userId, userName, currentStatus) => {
    setActionLoading(true);
    try {
      if (currentStatus) {
        await rankApi.removeVerifiedBadge(userId);
        showMessage("success", `Verified badge removed from ${userName}`);
      } else {
        await rankApi.assignVerifiedBadge(userId);
        showMessage("success", `${userName} is now verified`);
      }
      await fetchData(); // Refresh
    } catch (error) {
      showMessage("error", error.message || "Failed to update verification status");
    } finally {
      setActionLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort: verified first, then by rank
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (a.verified && !b.verified) return -1;
    if (!a.verified && b.verified) return 1;
    
    const rankOrder = { PLATINUM: 4, GOLD: 3, SILVER: 2, BRONZE: 1 };
    return (rankOrder[b.rank] || 0) - (rankOrder[a.rank] || 0);
  });

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader className="w-12 h-12 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Award className="w-6 h-6 text-purple-500" />
          <h2 className="text-xl font-bold dark:text-white">Verified Badge Manager</h2>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Message Display */}
      {message.text && (
        <div className={`mx-6 mt-4 p-3 rounded-lg flex items-center gap-2 ${
          message.type === 'success' 
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {message.type === 'success' ? 
            <CheckCircle className="w-5 h-5" /> : 
            <XCircle className="w-5 h-5" />
          }
          {message.text}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 p-6">
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 text-center">
          <Award className="w-8 h-8 mx-auto mb-2 text-purple-500" />
          <div className="text-2xl font-bold text-purple-600">{verifiedUsers.length}</div>
          <div className="text-sm text-gray-500">Verified Users</div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center">
          <User className="w-8 h-8 mx-auto mb-2 text-blue-500" />
          <div className="text-2xl font-bold text-blue-600">{users.length}</div>
          <div className="text-sm text-gray-500">Total Users</div>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 text-center">
          <Star className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
          <div className="text-2xl font-bold text-yellow-600">
            {users.filter(u => u.rank === "PLATINUM").length}
          </div>
          <div className="text-sm text-gray-500">Platinum Users</div>
        </div>
      </div>

      {/* Search */}
      <div className="px-6 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="p-6 pt-0">
        {sortedUsers.length === 0 ? (
          <div className="text-center py-12">
            <User className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 dark:text-gray-400">No users found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedUsers.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  user.verified 
                    ? 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-900/20' 
                    : 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${
                    user.rank === 'PLATINUM' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                    user.rank === 'GOLD' ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                    user.rank === 'SILVER' ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                    'bg-gradient-to-r from-amber-600 to-amber-700'
                  }`}>
                    {user.name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold dark:text-white">{user.name}</h3>
                      {user.verified && (
                        <span className="flex items-center gap-1 text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">
                          <CheckCircle className="w-3 h-3" /> Verified
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        user.rank === 'PLATINUM' ? 'bg-purple-100 text-purple-600' :
                        user.rank === 'GOLD' ? 'bg-yellow-100 text-yellow-600' :
                        user.rank === 'SILVER' ? 'bg-gray-100 text-gray-600' :
                        'bg-amber-100 text-amber-600'
                      }`}>
                        {user.rank}
                      </span>
                      <span className="text-xs text-gray-400">{user.rankScore} pts</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleToggleVerified(user.id, user.name, user.verified)}
                  disabled={actionLoading || (user.rank !== "PLATINUM" && !user.verified)}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    user.verified
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : user.rank === "PLATINUM"
                        ? 'bg-purple-500 hover:bg-purple-600 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  title={user.rank !== "PLATINUM" && !user.verified ? 
                    "Only Platinum users can be verified" : ""}
                >
                  {user.verified ? (
                    <>
                      <XCircle className="w-4 h-4" />
                      Remove Badge
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Verify User
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Info Note */}
      <div className="px-6 pb-6">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-start gap-2">
            <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                About Verified Badges
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                • Verified badges are automatically awarded to Platinum users<br />
                • Admins can manually verify any user<br />
                • Verified users get a special badge next to their name<br />
                • The badge indicates trusted, high-rank users
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}