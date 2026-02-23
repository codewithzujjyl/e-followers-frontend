import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { 
  Shield, 
  UserPlus, 
  UserMinus, 
  Search,
  Mail,
  Calendar,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Loader
} from "lucide-react";
import adminApi from "../../api/adminApi";

export default function ManageModerators({ onBack }) {
  const [moderators, setModerators] = useState([]);
  const [availableUsers, setAvailableUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // You'll need to add these methods to adminApi.js
      const mods = await adminApi.getModerators();
      const users = await adminApi.getAvailableUsers();
      setModerators(mods);
      setAvailableUsers(users);
    } catch (error) {
      showMessage("error", "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const handleAddModerator = async () => {
    if (!selectedUser) return;
    
    setActionLoading(true);
    try {
      await adminApi.addModerator(selectedUser.email);
      showMessage("success", `${selectedUser.name} is now a moderator`);
      setShowAddModal(false);
      setSelectedUser(null);
      fetchData(); // Refresh the list
    } catch (error) {
      showMessage("error", error.message || "Failed to add moderator");
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemoveModerator = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to remove ${userName} as moderator?`)) {
      return;
    }
    
    setActionLoading(true);
    try {
      await adminApi.removeModerator(userId);
      showMessage("success", `Moderator privileges removed from ${userName}`);
      fetchData(); // Refresh the list
    } catch (error) {
      showMessage("error", error.message || "Failed to remove moderator");
    } finally {
      setActionLoading(false);
    }
  };

  const filteredModerators = moderators.filter(mod => 
    mod.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mod.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <Shield className="w-6 h-6 text-purple-500" />
          <h2 className="text-xl font-bold dark:text-white">Manage Moderators</h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            Add Moderator
          </button>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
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

      {/* Search */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search moderators..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Moderators List */}
      <div className="p-6">
        {filteredModerators.length === 0 ? (
          <div className="text-center py-12">
            <Shield className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold dark:text-white mb-2">No Moderators Found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchTerm ? "Try a different search term" : "Click 'Add Moderator' to get started"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredModerators.map((mod) => (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {mod.name?.charAt(0) || "M"}
                  </div>
                  <div>
                    <h3 className="font-semibold dark:text-white">{mod.name}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm">
                      <span className="flex items-center gap-1 text-gray-500">
                        <Mail className="w-3 h-3" /> {mod.email}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <Calendar className="w-3 h-3" /> 
                        Joined {new Date(mod.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveModerator(mod.id, mod.name)}
                  disabled={actionLoading}
                  className="flex items-center gap-2 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors disabled:opacity-50"
                >
                  <UserMinus className="w-4 h-4" />
                  Remove
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add Moderator Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"
          >
            <h3 className="text-xl font-bold mb-4 dark:text-white">Add New Moderator</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                Select User
              </label>
              <select
                value={selectedUser?.id || ""}
                onChange={(e) => {
                  const user = availableUsers.find(u => u.id === e.target.value);
                  setSelectedUser(user);
                }}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              >
                <option value="">Choose a user...</option>
                {availableUsers.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </div>

            {selectedUser && (
              <div className="mb-6 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-purple-700 dark:text-purple-300">
                  Selected: <span className="font-bold">{selectedUser.name}</span>
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddModerator}
                disabled={!selectedUser || actionLoading}
                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {actionLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Add Moderator
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}