import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { updateUserProfile } from "../../store/authSlice";
import { 
  User, Mail, Phone, MapPin, Calendar, Award, Sparkles, 
  Camera, Save, X, Edit3, CheckCircle, Globe, Clock,
  Instagram, Youtube, Twitter, Facebook, Linkedin, 
  Music, Shield, Check, AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";
import axiosInstance from "../../api/axios";

export default function Profile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  
  const [isEditing, setIsEditing] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  
  // Social profiles state
  const [socialProfiles, setSocialProfiles] = useState({});
  const [verifiedProfiles, setVerifiedProfiles] = useState({});
  const [editingProfiles, setEditingProfiles] = useState(false);
  const [loadingProfiles, setLoadingProfiles] = useState(false);
  const [activeTab, setActiveTab] = useState(location.state?.tab || 'info');
  
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    bio: user?.bio || "",
  });

  // Fetch saved profiles on mount
  useEffect(() => {
    fetchSocialProfiles();
    fetchVerificationStatus();
  }, []);

  const fetchSocialProfiles = async () => {
    setLoadingProfiles(true);
    try {
      const response = await axiosInstance.get('/user/profiles/my');
      setSocialProfiles(response.data || {});
    } catch (error) {
      console.error('Failed to load profiles:', error);
    } finally {
      setLoadingProfiles(false);
    }
  };

  const fetchVerificationStatus = async () => {
    try {
      const response = await axiosInstance.get('/user/profiles/verification-status');
      setVerifiedProfiles(response.data || {});
    } catch (error) {
      console.error('Failed to load verification status:', error);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProfileChange = (platform, value) => {
    setSocialProfiles({
      ...socialProfiles,
      [platform]: value
    });
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      ...formData,
      avatar: avatarPreview || user.avatar,
    };
    dispatch(updateUserProfile(updatedUser));
    setIsEditing(false);
    setAvatarPreview(null);
    setAvatarFile(null);
  };

  const handleSaveProfiles = async () => {
    try {
      setLoadingProfiles(true);
      await axiosInstance.post('/user/profiles/save', {
        profiles: socialProfiles,
        primaryPlatform: Object.keys(socialProfiles)[0] || ''
      });
      setEditingProfiles(false);
      fetchVerificationStatus(); // Refresh verification status
      alert('✅ Profiles saved successfully! They will be verified shortly.');
    } catch (error) {
      alert('❌ Failed to save profiles: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoadingProfiles(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
      bio: user?.bio || "",
    });
    setAvatarPreview(null);
    setAvatarFile(null);
    setIsEditing(false);
    setEditingProfiles(false);
  };

  // Get rank color
  const getRankColor = () => {
    switch(user?.rank) {
      case "PLATINUM": return "from-purple-400 to-purple-600";
      case "GOLD": return "from-yellow-400 to-yellow-600";
      case "SILVER": return "from-gray-300 to-gray-500";
      case "BRONZE": return "from-amber-500 to-amber-700";
      default: return "from-blue-400 to-blue-600";
    }
  };

  // Get rank icon
  const getRankIcon = () => {
    switch(user?.rank) {
      case "PLATINUM": return "👑";
      case "GOLD": return "⭐";
      case "SILVER": return "🥈";
      case "BRONZE": return "🥉";
      default: return "🎯";
    }
  };

  const platformIcons = {
    Instagram: Instagram,
    YouTube: Youtube,
    Twitter: Twitter,
    TikTok: Music,
    Facebook: Facebook,
    LinkedIn: Linkedin
  };

  const platformColors = {
    Instagram: "from-purple-500 to-pink-500",
    YouTube: "from-red-500 to-red-600",
    Twitter: "from-blue-400 to-blue-500",
    TikTok: "from-black to-gray-800",
    Facebook: "from-blue-500 to-blue-600",
    LinkedIn: "from-blue-600 to-blue-700"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      {/* Header with Cover */}
      <div className="relative h-48 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{ opacity: 0.3 }}
        />
        
        <div className="absolute inset-0 bg-black/20"></div>
        
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur rounded-lg text-white transition-colors flex items-center gap-2"
        >
          ← Back
        </button>
        
        {/* Tabs */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-4 pb-4">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 rounded-t-lg font-medium transition-all ${
              activeTab === 'info'
                ? 'bg-white text-blue-600'
                : 'text-white hover:bg-white/20'
            }`}
          >
            Profile Info
          </button>
          <button
            onClick={() => setActiveTab('profiles')}
            className={`px-4 py-2 rounded-t-lg font-medium transition-all ${
              activeTab === 'profiles'
                ? 'bg-white text-blue-600'
                : 'text-white hover:bg-white/20'
            }`}
          >
            Social Profiles
          </button>
        </div>
        
        {!isEditing && activeTab === 'info' && (
          <button
            onClick={() => setIsEditing(true)}
            className="absolute top-4 right-4 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur rounded-lg text-white transition-colors flex items-center gap-2"
          >
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </button>
        )}
        
        {activeTab === 'profiles' && !editingProfiles && (
          <button
            onClick={() => setEditingProfiles(true)}
            className="absolute top-4 right-4 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur rounded-lg text-white transition-colors flex items-center gap-2"
          >
            <Edit3 className="w-4 h-4" />
            Edit Profiles
          </button>
        )}
      </div>

      {/* Profile Content */}
      <div className="relative px-6">
        {/* Avatar - Always visible */}
        <div className="absolute -top-20 left-6">
          <div className="relative group">
            <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${getRankColor()} flex items-center justify-center overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl`}>
              {avatarPreview ? (
                <img 
                  src={avatarPreview} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                />
              ) : user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl font-bold text-white">
                  {user?.name?.charAt(0) || "U"}
                </span>
              )}
            </div>
            {(isEditing || editingProfiles) && (
              <label className="absolute bottom-0 right-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors shadow-lg border-2 border-white dark:border-gray-700">
                <Camera className="w-5 h-5 text-white" />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleAvatarChange} 
                  className="hidden" 
                />
              </label>
            )}
          </div>
        </div>

        <div className="pt-16">
          {/* Tab: Profile Info */}
          {activeTab === 'info' && (
            <>
              {/* Name and Rank */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="text-3xl font-bold bg-transparent border-b-2 border-blue-500 dark:text-white focus:outline-none pb-1"
                    />
                  ) : (
                    <h1 className="text-3xl font-bold dark:text-white">{user?.name}</h1>
                  )}
                  <p className="text-gray-500 dark:text-gray-400 mt-1">{user?.email}</p>
                </div>
                
                {/* Rank Card */}
                <div className="bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-1">{getRankIcon()}</div>
                  <div className="font-bold text-yellow-700 dark:text-yellow-300">{user?.rank}</div>
                  <div className="text-xs text-yellow-600 dark:text-yellow-400">{user?.rankScore} pts</div>
                </div>
              </div>

              {/* Bio */}
              <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={3}
                    className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-600 dark:text-gray-400">{formData.bio || "No bio yet"}</p>
                )}
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoCard
                  icon={Mail}
                  label="Email"
                  value={formData.email}
                  isEditing={isEditing}
                  onChange={handleChange}
                  name="email"
                  type="email"
                />
                <InfoCard
                  icon={Phone}
                  label="Phone"
                  value={formData.phone}
                  isEditing={isEditing}
                  onChange={handleChange}
                  name="phone"
                  type="tel"
                />
                <InfoCard
                  icon={MapPin}
                  label="Address"
                  value={formData.address}
                  isEditing={isEditing}
                  onChange={handleChange}
                  name="address"
                />
                <InfoCard
                  icon={Calendar}
                  label="Member Since"
                  value={new Date(user?.createdAt || "2024-01-15").toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                  isEditing={false}
                />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <StatCard
                  icon={CheckCircle}
                  label="Tasks Completed"
                  value={user?.completedTasks || 47}
                  color="green"
                />
                <StatCard
                  icon={Award}
                  label="Success Rate"
                  value={user?.successRate || "94%"}
                  color="blue"
                />
                <StatCard
                  icon={Clock}
                  label="Days Active"
                  value={user?.daysActive || 45}
                  color="purple"
                />
              </div>

              {/* Edit/Save Buttons */}
              {isEditing && (
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleSave}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    Save Changes
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all flex items-center justify-center gap-2"
                  >
                    <X className="w-5 h-5" />
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}

          {/* Tab: Social Profiles */}
          {activeTab === 'profiles' && (
            <>
              <div className="mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                <h2 className="text-xl font-bold dark:text-white">Your Social Profiles</h2>
              </div>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Add your social media profiles so we can verify you're still following. 
                This helps prevent unfair penalties and ensures accurate verification.
              </p>

              {loadingProfiles && !editingProfiles ? (
                <div className="flex justify-center py-8">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  {['Instagram', 'YouTube', 'Twitter', 'TikTok', 'Facebook', 'LinkedIn'].map((platform) => {
                    const Icon = platformIcons[platform] || Globe;
                    const isVerified = verifiedProfiles[platform];
                    
                    return (
                      <div key={platform} className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${platformColors[platform] || 'from-gray-500 to-gray-600'} flex items-center justify-center`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-medium dark:text-white">{platform}</span>
                          {isVerified && (
                            <span className="flex items-center gap-1 text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                              <Check className="w-3 h-3" /> Verified
                            </span>
                          )}
                          {isVerified === false && socialProfiles[platform] && (
                            <span className="flex items-center gap-1 text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded-full">
                              <AlertCircle className="w-3 h-3" /> Pending
                            </span>
                          )}
                        </div>
                        
                        {editingProfiles ? (
                          <input
                            type="text"
                            value={socialProfiles[platform] || ''}
                            onChange={(e) => handleProfileChange(platform, e.target.value)}
                            placeholder={`Your ${platform} profile URL or @username`}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <div className="flex items-center justify-between">
                            <span className="text-sm dark:text-white">
                              {socialProfiles[platform] ? (
                                <a 
                                  href={socialProfiles[platform].startsWith('http') ? socialProfiles[platform] : `https://${socialProfiles[platform]}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline"
                                >
                                  {socialProfiles[platform]}
                                </a>
                              ) : (
                                <span className="text-gray-400">Not provided</span>
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Edit/Save Buttons */}
              {editingProfiles && (
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleSaveProfiles}
                    disabled={loadingProfiles}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loadingProfiles ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        Save Profiles
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setEditingProfiles(false);
                      fetchSocialProfiles(); // Revert changes
                    }}
                    className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-xl font-medium hover:bg-gray-600 transition-all flex items-center justify-center gap-2"
                  >
                    <X className="w-5 h-5" />
                    Cancel
                  </button>
                </div>
              )}

              {/* Info Note */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300 flex items-start gap-2">
                  <Shield className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Your profiles will be automatically verified. Verified profiles help us 
                    confirm you're still following, reducing false penalties. We never share 
                    your profile information.
                  </span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Info Card Component
function InfoCard({ icon: Icon, label, value, isEditing, onChange, name, type = "text" }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-gray-500" />
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          {label}
        </span>
      </div>
      {isEditing ? (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent text-gray-900 dark:text-white font-medium focus:outline-none border-b border-gray-300 dark:border-gray-700 pb-1"
        />
      ) : (
        <p className="text-gray-900 dark:text-white font-medium pl-6">{value}</p>
      )}
    </div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, color }) {
  const colors = {
    green: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400",
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
  };

  return (
    <div className={`${colors[color]} rounded-xl p-4 text-center`}>
      <Icon className="w-6 h-6 mx-auto mb-2" />
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs">{label}</div>
    </div>
  );
}