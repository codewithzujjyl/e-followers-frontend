// src/pages/user/FollowingDetailsForm.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { saveFormData, updateFormData } from "../../store/formSlice";
import { motion } from "framer-motion";
import ThemeToggle from "../../components/common/ThemeToggle";
import { 
  User, Link as LinkIcon, Camera, Check, ChevronRight,
  Instagram, Facebook, Twitter, Youtube, Linkedin,
  ArrowLeft, Save, AlertCircle, Sparkles, Heart, BookOpen,
  Film, Music, Gamepad, Coffee, Briefcase, Camera as CameraIcon,
  Globe, Zap, Star, Award
} from "lucide-react";

const contentCategories = [
  {
    title: "Educational",
    icon: "📚",
    iconComponent: BookOpen,
    color: "blue",
    items: ["Tips & Tricks", "Tutorials", "Industry Insights", "How-to Guides", "Myth vs Fact", "Quick Hacks"]
  },
  {
    title: "Entertainment",
    icon: "🎬",
    iconComponent: Film,
    color: "purple",
    items: ["Memes", "Funny Reels", "Trends", "Challenges", "Humor Posts", "Relatable Situations"]
  },
  {
    title: "Inspirational",
    icon: "✨",
    iconComponent: Sparkles,
    color: "yellow",
    items: ["Quotes", "Success Stories", "Motivation", "Life Lessons", "Transformation Journeys", "Daily Motivation"]
  },
  {
    title: "Behind Scenes",
    icon: "🎥",
    iconComponent: CameraIcon,
    color: "pink",
    items: ["Day in Life", "Work Process", "Workspace Setup", "Team Moments", "Failures & Learnings", "Behind the Scenes"]
  },
  {
    title: "Promotional",
    icon: "📢",
    iconComponent: Globe,
    color: "orange",
    items: ["Product Showcase", "Special Offers", "Launch Announcements", "Feature Highlights", "Demo Videos", "Discounts"]
  },
  {
    title: "Interactive",
    icon: "💬",
    iconComponent: Heart,
    color: "red",
    items: ["Polls", "Q&A Sessions", "Quizzes", "Discussions", "This or That", "Comment Prompts"]
  }
];

const platforms = [
  { name: "Instagram", icon: Instagram, color: "from-purple-500 to-pink-500" },
  { name: "Facebook", icon: Facebook, color: "from-blue-500 to-blue-600" },
  { name: "Twitter", icon: Twitter, color: "from-blue-400 to-blue-500" },
  { name: "YouTube", icon: Youtube, color: "from-red-500 to-red-600" },
  { name: "LinkedIn", icon: Linkedin, color: "from-blue-600 to-blue-700" },
  { name: "TikTok", icon: Camera, color: "from-black to-gray-800" },  // ✅ ADDED
];

export default function FollowingDetailsForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedPlan } = useSelector((state) => state.plan);
  const { profileData } = useSelector((state) => state.form);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    accountType: profileData?.accountType || "",
    profileName: profileData?.profileName || "",
    profileLink: profileData?.profileLink || "",
    profileImage: profileData?.profileImage || null,
    imagePreview: profileData?.imagePreview || null,
  });

  const [selectedCategories, setSelectedCategories] = useState({
    profile: profileData?.profileContents || [],
    following: profileData?.followingContents || [],
  });

  useEffect(() => {
    // Redirect if no plan selected
    if (!selectedPlan) {
      navigate("/plans");
    }
  }, [selectedPlan, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          profileImage: file,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCategoryToggle = (type, category, item) => {
    setSelectedCategories(prev => {
      const current = [...(prev[type] || [])];
      const existingIndex = current.findIndex(i => i.category === category && i.item === item);
      
      if (existingIndex >= 0) {
        current.splice(existingIndex, 1);
      } else {
        current.push({ category, item });
      }
      
      return { ...prev, [type]: current };
    });
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.accountType || !formData.profileName || !formData.profileLink) {
        alert("Please fill all required fields");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate("/plans");
    }
  };

const handleSubmit = () => {
  // Prepare data for Redux - EXCLUDE the File object
  const finalData = {
    accountType: formData.accountType,
    profileName: formData.profileName,
    profileLink: formData.profileLink,
    imagePreview: formData.imagePreview, // Store the preview string, not the file
    profileContents: selectedCategories.profile,
    followingContents: selectedCategories.following,
    selectedPlan: {
      id: selectedPlan.id,
      name: selectedPlan.name,
      amount: selectedPlan.amount,
      tasksRequired: selectedPlan.tasksRequired,
      icon: selectedPlan.icon,
    },
    submittedAt: new Date().toISOString(),
  };
  
  dispatch(saveFormData(finalData));
  navigate("/payment");
};

  const getProgressWidth = () => {
    return `${(step / 3) * 100}%`;
  };

  // Get color classes for categories
  const getCategoryColors = (color) => {
    const colors = {
      blue: {
        bg: "bg-blue-50 dark:bg-blue-900/20",
        border: "border-blue-200 dark:border-blue-800",
        text: "text-blue-700 dark:text-blue-300",
        hover: "hover:bg-blue-100 dark:hover:bg-blue-800/50",
        selected: "bg-blue-500 text-white"
      },
      purple: {
        bg: "bg-purple-50 dark:bg-purple-900/20",
        border: "border-purple-200 dark:border-purple-800",
        text: "text-purple-700 dark:text-purple-300",
        hover: "hover:bg-purple-100 dark:hover:bg-purple-800/50",
        selected: "bg-purple-500 text-white"
      },
      yellow: {
        bg: "bg-yellow-50 dark:bg-yellow-900/20",
        border: "border-yellow-200 dark:border-yellow-800",
        text: "text-yellow-700 dark:text-yellow-300",
        hover: "hover:bg-yellow-100 dark:hover:bg-yellow-800/50",
        selected: "bg-yellow-500 text-white"
      },
      pink: {
        bg: "bg-pink-50 dark:bg-pink-900/20",
        border: "border-pink-200 dark:border-pink-800",
        text: "text-pink-700 dark:text-pink-300",
        hover: "hover:bg-pink-100 dark:hover:bg-pink-800/50",
        selected: "bg-pink-500 text-white"
      },
      orange: {
        bg: "bg-orange-50 dark:bg-orange-900/20",
        border: "border-orange-200 dark:border-orange-800",
        text: "text-orange-700 dark:text-orange-300",
        hover: "hover:bg-orange-100 dark:hover:bg-orange-800/50",
        selected: "bg-orange-500 text-white"
      },
      red: {
        bg: "bg-red-50 dark:bg-red-900/20",
        border: "border-red-200 dark:border-red-800",
        text: "text-red-700 dark:text-red-300",
        hover: "hover:bg-red-100 dark:hover:bg-red-800/50",
        selected: "bg-red-500 text-white"
      }
    };
    return colors[color] || colors.blue;
  };

  // Get platform icon component
  const getPlatformIcon = (platformName) => {
    const platform = platforms.find(p => p.name === platformName);
    return platform ? platform.icon : null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Complete Your Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Tell us about your accounts to get started
          </p>
          
          {/* Selected Plan Badge */}
          {selectedPlan && (
            <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full">
              <span>{selectedPlan.icon}</span>
              <span className="font-medium">{selectedPlan.name} Plan</span>
              <span className="text-sm opacity-90">Rs. {selectedPlan.amount}</span>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2 text-sm">
            <span className={step >= 1 ? 'text-blue-600 font-medium' : 'text-gray-400'}>Account Details</span>
            <span className={step >= 2 ? 'text-blue-600 font-medium' : 'text-gray-400'}>Content Preferences</span>
            <span className={step >= 3 ? 'text-blue-600 font-medium' : 'text-gray-400'}>Review</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: getProgressWidth() }}
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
            />
          </div>
        </div>

        {/* Step 1: Account Details */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-xl font-bold mb-6 dark:text-white">Account Information</h2>
            
            <div className="space-y-6">
              {/* Platform Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Select Platform <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {platforms.map((platform) => {
                    const Icon = platform.icon;
                    return (
                      <button
                        key={platform.name}
                        onClick={() => setFormData({...formData, accountType: platform.name})}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          formData.accountType === platform.name
                            ? `border-${platform.color.split('-')[1]}-500 bg-gradient-to-br ${platform.color} text-white`
                            : 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'
                        }`}
                      >
                        <Icon className={`w-6 h-6 mx-auto mb-2 ${
                          formData.accountType === platform.name ? 'text-white' : 'text-gray-600 dark:text-gray-400'
                        }`} />
                        <span className={`text-xs ${
                          formData.accountType === platform.name ? 'text-white' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {platform.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {!formData.accountType && (
                  <p className="mt-2 text-sm text-amber-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> Please select a platform
                  </p>
                )}
              </div>

              {/* Profile Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Profile Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.profileName}
                    onChange={(e) => setFormData({...formData, profileName: e.target.value})}
                    placeholder="e.g., John Doe or Brand Name"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>

              {/* Profile Link */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Profile Link <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="url"
                    value={formData.profileLink}
                    onChange={(e) => setFormData({...formData, profileLink: e.target.value})}
                    placeholder="https://instagram.com/yourprofile"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>

              {/* Profile Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Profile Picture (Optional)
                </label>
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden">
                      {formData.imagePreview ? (
                        <img src={formData.imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <Camera className="w-8 h-8 text-white" />
                      )}
                    </div>
                    <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 border-2 border-white">
                      <Camera className="w-4 h-4 text-white" />
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>
                  <p className="text-sm text-gray-500">Click the camera to upload</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={handleBack}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Content Preferences - LIT VERSION */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              <h2 className="text-xl font-bold dark:text-white">Content Preferences</h2>
            </div>
            
            <div className="space-y-8">
              {/* Content You Create - Blue Theme */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Star className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold dark:text-white">What content do you create?</h3>
                </div>
                
                <div className="space-y-4">
                  {contentCategories.map((cat) => {
                    const colors = getCategoryColors(cat.color);
                    const Icon = cat.iconComponent;
                    const selected = selectedCategories.profile.filter(i => i.category === cat.title);
                    
                    return (
                      <div key={cat.title} className={`border ${colors.border} rounded-xl overflow-hidden`}>
                        <div className={`${colors.bg} p-3 flex items-center gap-2`}>
                          <Icon className={`w-5 h-5 ${colors.text}`} />
                          <span className={`font-medium ${colors.text}`}>{cat.title}</span>
                          {selected.length > 0 && (
                            <span className={`ml-auto text-xs px-2 py-1 rounded-full ${colors.selected}`}>
                              {selected.length} selected
                            </span>
                          )}
                        </div>
                        <div className="p-3 grid grid-cols-2 gap-2">
                          {cat.items.map((item) => {
                            const isSelected = selectedCategories.profile.some(
                              i => i.category === cat.title && i.item === item
                            );
                            return (
                              <button
                                key={item}
                                onClick={() => handleCategoryToggle('profile', cat.title, item)}
                                className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                                  isSelected
                                    ? `bg-${cat.color}-500 text-white shadow-lg transform scale-[1.02]`
                                    : `${colors.hover} text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700`
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  {isSelected && <Check className="w-3 h-3" />}
                                  {item}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-between">
                  <span className="text-sm text-blue-700 dark:text-blue-300">Total selected</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">{selectedCategories.profile.length} items</span>
                </div>
              </div>

              {/* Content You Follow - Purple Theme */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold dark:text-white">What content do you like to follow?</h3>
                </div>
                
                <div className="space-y-4">
                  {contentCategories.map((cat) => {
                    const colors = getCategoryColors(cat.color);
                    const Icon = cat.iconComponent;
                    const selected = selectedCategories.following.filter(i => i.category === cat.title);
                    
                    return (
                      <div key={cat.title} className={`border ${colors.border} rounded-xl overflow-hidden`}>
                        <div className={`${colors.bg} p-3 flex items-center gap-2`}>
                          <Icon className={`w-5 h-5 ${colors.text}`} />
                          <span className={`font-medium ${colors.text}`}>{cat.title}</span>
                          {selected.length > 0 && (
                            <span className={`ml-auto text-xs px-2 py-1 rounded-full ${colors.selected}`}>
                              {selected.length} selected
                            </span>
                          )}
                        </div>
                        <div className="p-3 grid grid-cols-2 gap-2">
                          {cat.items.map((item) => {
                            const isSelected = selectedCategories.following.some(
                              i => i.category === cat.title && i.item === item
                            );
                            return (
                              <button
                                key={item}
                                onClick={() => handleCategoryToggle('following', cat.title, item)}
                                className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                                  isSelected
                                    ? `bg-${cat.color}-500 text-white shadow-lg transform scale-[1.02]`
                                    : `${colors.hover} text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700`
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  {isSelected && <Check className="w-3 h-3" />}
                                  {item}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-between">
                  <span className="text-sm text-purple-700 dark:text-purple-300">Total selected</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">{selectedCategories.following.length} items</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={handleBack}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                Review <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Review & Submit */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-xl font-bold mb-6 dark:text-white">Review Your Information</h2>
            
            <div className="space-y-6">
              {/* Account Summary */}
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <h3 className="font-semibold mb-3 dark:text-white flex items-center gap-2">
                  <User className="w-4 h-4" /> Account Details
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 w-24">Platform:</span>
                    <span className="font-medium dark:text-white flex items-center gap-1">
                      {formData.accountType && getPlatformIcon(formData.accountType) && (
                        <>
                          {(() => {
                            const Icon = getPlatformIcon(formData.accountType);
                            return <Icon className="w-4 h-4" />;
                          })()}
                        </>
                      )}
                      {formData.accountType}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 w-24">Profile:</span>
                    <span className="font-medium dark:text-white">{formData.profileName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 w-24">Link:</span>
                    <a href={formData.profileLink} target="_blank" rel="noopener noreferrer" 
                       className="text-blue-600 hover:underline text-sm truncate">
                      {formData.profileLink}
                    </a>
                  </div>
                </div>
              </div>

              {/* Content Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <h4 className="font-medium mb-2 flex items-center gap-1">
                    <Star className="w-4 h-4 text-blue-600" /> Your Content
                  </h4>
                  <p className="text-2xl font-bold text-blue-600">{selectedCategories.profile.length}</p>
                  <p className="text-xs text-gray-500">items selected</p>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <h4 className="font-medium mb-2 flex items-center gap-1">
                    <Heart className="w-4 h-4 text-purple-600" /> Following
                  </h4>
                  <p className="text-2xl font-bold text-purple-600">{selectedCategories.following.length}</p>
                  <p className="text-xs text-gray-500">items selected</p>
                </div>
              </div>

              {/* Plan Summary */}
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl">
                <h3 className="font-semibold mb-2 dark:text-white">Selected Plan</h3>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{selectedPlan?.icon}</span>
                    <div>
                      <p className="text-lg font-bold dark:text-white">{selectedPlan?.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {selectedPlan?.tasksRequired} tasks required
                      </p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-green-600">Rs. {selectedPlan?.amount?.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={handleBack}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="px-8 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save & Continue to Payment
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}