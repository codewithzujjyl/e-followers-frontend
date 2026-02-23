import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { submitProof, startTask } from "../../store/followSlice";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, 
  Upload, 
  ExternalLink, 
  X, 
  Clock,
  AlertTriangle,
  Shield,
  Eye,
  Ban,
  Timer,
  ChevronDown
} from "lucide-react";
import axiosInstance from "../../api/axios";
import toast from "react-hot-toast";

export default function FollowCard({ task, index, onTaskUpdate }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [followTime, setFollowTime] = useState(null);
  const [canSubmit, setCanSubmit] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [offenseCount, setOffenseCount] = useState(task.offenseCount || 0);
  const [isBanned, setIsBanned] = useState(task.penalty || false);
  
  // New state for profile selection
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [userProfiles, setUserProfiles] = useState([]);
  const [loadingProfiles, setLoadingProfiles] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Fetch user's saved profiles
  useEffect(() => {
    fetchUserProfiles();
  }, []);

  const fetchUserProfiles = async () => {
    setLoadingProfiles(true);
    try {
      const response = await axiosInstance.get('/user/profiles/my');
      const profiles = response.data;
      // Convert to array of {platform, url}
      const profileArray = Object.entries(profiles).map(([platform, url]) => ({
        platform,
        url
      }));
      setUserProfiles(profileArray);
      
      // Auto-select first matching platform
      const matching = profileArray.find(p => p.platform.toLowerCase() === task.platform.toLowerCase());
      if (matching) {
        setSelectedProfile(matching);
      }
    } catch (error) {
      console.error('Failed to load profiles:', error);
    } finally {
      setLoadingProfiles(false);
    }
  };

  useEffect(() => {
    let timer;
    if (followTime && !canSubmit) {
      const checkTime = () => {
        const elapsed = (Date.now() - followTime) / 1000 / 60; // minutes
        const remaining = Math.max(0, 2 - elapsed);
        setTimeLeft(remaining);
        
        if (elapsed >= 2) {
          setCanSubmit(true);
          setShowWarning(false);
        }
      };
      
      timer = setInterval(checkTime, 1000);
      return () => clearInterval(timer);
    }
  }, [followTime, canSubmit]);

  const handleFollow = () => {
    if (!selectedProfile) {
      alert(`Please select your ${task.platform} profile first`);
      return;
    }
    
    const now = Date.now();
    setFollowTime(now);
    setCanSubmit(false);
    window.open(task.profileLink || task.followLink, "_blank");
    
    // Start task with selected profile
    dispatch(startTask({
      taskId: task.id,
      followerProfileUrl: selectedProfile.url,
      followerPlatform: selectedProfile.platform
    }));
    
    // Show warning
    setShowWarning(true);
    
    // Auto-hide warning after 10 seconds
    setTimeout(() => setShowWarning(false), 10000);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };
 

// Update handleSubmit to include profile info
const handleSubmit = async () => {
  if (!file) {
    alert("Please upload a screenshot first");
    return;
  }

  if (!canSubmit) {
    alert(`Please wait ${timeLeft.toFixed(1)} more minutes before submitting`);
    return;
  }

  if (!selectedProfile) {
    alert("Please select your profile first");
    return;
  }

  setIsSubmitting(true);

  const formData = new FormData();
  formData.append('screenshot', file);
  formData.append('followerProfileUrl', selectedProfile.url);
  formData.append('followerPlatform', selectedProfile.platform);

  try {
    const response = await axiosInstance.post(
      `/tasks/${task.id}/submit-with-profile`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success) {
      setFile(null);
      setPreview(null);
      onTaskUpdate?.(task.id);
      toast.success('Task submitted successfully!');
    }
  } catch (error) {
    toast.error(error.response?.data?.message || 'Failed to submit task');
  } finally {
    setIsSubmitting(false);
  }
};

  const handleAddProfile = () => {
    navigate('/profile', { state: { tab: 'profiles' } });
  };

  // Platform colors
  const platformConfig = {
    Instagram: { color: "from-purple-500 to-pink-500", icon: "📷" },
    YouTube: { color: "from-red-500 to-red-600", icon: "▶️" },
    Twitter: { color: "from-blue-400 to-blue-500", icon: "🐦" },
    "Twitter/X": { color: "from-blue-400 to-blue-500", icon: "🐦" },
    LinkedIn: { color: "from-blue-600 to-blue-700", icon: "💼" },
    Facebook: { color: "from-blue-500 to-blue-600", icon: "👤" },
    TikTok: { color: "from-black to-gray-800", icon: "🎵" },
  };

  const config = platformConfig[task.platform] || platformConfig.Instagram;

  // Show ban message if user is banned
  if (isBanned) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-100 dark:bg-red-900/20 border-2 border-red-500 rounded-xl p-6"
      >
        <div className="flex items-center gap-4">
          <Ban className="w-8 h-8 text-red-500" />
          <div>
            <h3 className="font-bold text-red-700 dark:text-red-400">Task Locked</h3>
            <p className="text-sm text-red-600 dark:text-red-300">
              You've been penalized for unfollowing. Complete other tasks to restore access.
            </p>
            {offenseCount > 0 && (
              <p className="text-xs text-red-500 mt-2">
                Offenses: {offenseCount}/3
              </p>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border ${
        task.completed ? 'border-green-200 dark:border-green-900' : 
        offenseCount > 0 ? 'border-yellow-200 dark:border-yellow-900' :
        'border-gray-200 dark:border-gray-700'
      }`}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${
              task.completed ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
              offenseCount > 0 ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' :
              'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
            }`}>
              {index + 1}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={task.profileImage || `https://i.pravatar.cc/150?u=${task.id}`}
                  alt={task.name}
                  className="w-14 h-14 rounded-xl object-cover border-2 border-gray-200 dark:border-gray-700"
                />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 bg-gradient-to-r ${config.color}`} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{task.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-1 rounded-full bg-${config.color.split('-')[1]}-100 text-${config.color.split('-')[1]}-600 dark:bg-${config.color.split('-')[1]}-900/30 dark:text-${config.color.split('-')[1]}-400`}>
                    {config.icon} {task.platform}
                  </span>
                  {offenseCount > 0 && (
                    <span className="flex items-center gap-1 text-xs text-yellow-600">
                      <AlertTriangle className="w-3 h-3" />
                      {offenseCount} offense{offenseCount > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {!task.completed && (
            <button
              onClick={handleFollow}
              disabled={followTime && !canSubmit}
              className={`flex items-center gap-2 bg-gradient-to-r ${config.color} text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all ${
                followTime && !canSubmit ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <span>Follow</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Profile Selector - NEW */}
        {!task.completed && (
          <div className="mt-4">
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
              Follow from your {task.platform} profile:
            </label>
            
            {loadingProfiles ? (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                Loading profiles...
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="w-full flex items-center justify-between px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-left"
                >
                  <span className={selectedProfile ? 'dark:text-white' : 'text-gray-400'}>
                    {selectedProfile ? selectedProfile.url : 'Select a profile...'}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showProfileDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {showProfileDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-20 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                    >
                      {userProfiles
                        .filter(p => p.platform.toLowerCase() === task.platform.toLowerCase())
                        .map(profile => (
                          <button
                            key={profile.url}
                            onClick={() => {
                              setSelectedProfile(profile);
                              setShowProfileDropdown(false);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white transition-colors"
                          >
                            {profile.url}
                          </button>
                        ))
                      }
                      
                      {userProfiles.filter(p => p.platform.toLowerCase() === task.platform.toLowerCase()).length === 0 && (
                        <div className="p-4 text-center">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                            No {task.platform} profile saved
                          </p>
                          <button
                            onClick={handleAddProfile}
                            className="text-xs text-blue-600 hover:underline"
                          >
                            Add your {task.platform} profile
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
            
            {!selectedProfile && userProfiles.filter(p => p.platform.toLowerCase() === task.platform.toLowerCase()).length > 0 && (
              <p className="text-xs text-amber-600 mt-1">
                Please select a profile to continue
              </p>
            )}
          </div>
        )}

        {/* Warning Messages */}
        <AnimatePresence>
          {showWarning && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
            >
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
                    ⚠️ Important: Stay Followed!
                  </p>
                  <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-1">
                    You must stay followed for at least 2 minutes before submitting.
                    We'll verify using your profile: <span className="font-bold">{selectedProfile?.url}</span>
                    Random checks will continue for 7 days.
                    Unfollowing = points deduction + possible ban.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {followTime && !canSubmit && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center gap-2"
            >
              <Timer className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-pulse" />
              <span className="text-sm text-blue-700 dark:text-blue-300">
                Submit available in {timeLeft.toFixed(1)} minutes
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Upload Section */}
        {!task.completed && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            {preview ? (
              <div className="space-y-3">
                <div className="relative">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-40 object-cover rounded-xl border-2 border-gray-200 dark:border-gray-700"
                  />
                  <button
                    onClick={() => {
                      setFile(null);
                      setPreview(null);
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Anti-cheat notice */}
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-xs text-blue-700 dark:text-blue-300 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    By submitting, you agree to random verification checks over 7 days using your profile: {selectedProfile?.url}
                    Unfollowing will result in penalties.
                  </p>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !canSubmit}
                  className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Submit & Accept Verification Terms
                    </>
                  )}
                </button>
              </div>
            ) : (
              <label className={`block cursor-pointer ${!canSubmit && followTime ? 'opacity-50' : ''}`}>
                <div className={`flex items-center justify-center gap-3 p-4 border-2 border-dashed rounded-xl transition-all ${
                  canSubmit || !followTime
                    ? 'border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 cursor-not-allowed'
                }`}>
                  <Upload className="w-6 h-6 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {canSubmit || !followTime ? 'Upload Screenshot' : 'Wait for timer'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {canSubmit || !followTime 
                        ? 'Show proof you followed ' + task.name + ' from ' + (selectedProfile?.url || 'your profile')
                        : `Available in ${timeLeft.toFixed(1)} minutes`}
                    </p>
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={!canSubmit && followTime}
                  className="hidden"
                />
              </label>
            )}
          </div>
        )}

        {/* Offense Warning */}
        {offenseCount > 0 && !task.completed && (
          <div className="mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <p className="text-xs text-yellow-700 dark:text-yellow-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              Warning: You have {offenseCount} offense{offenseCount > 1 ? 's' : ''}. 
              {offenseCount === 1 ? ' Next offense = 24h ban' : 
               offenseCount === 2 ? ' Next offense = 7d ban' : ''}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}