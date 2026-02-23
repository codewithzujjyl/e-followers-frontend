import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Trophy, 
  CreditCard, 
  User, 
  Bell, 
  Settings,
  LogOut,
  ChevronRight,
  Sparkles,
  Award,
  Star,
  HelpCircle,
  Shield,
  Gift,
  AlertTriangle,
  Clock,
  Ban,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  ShoppingBag,
  Scale
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios";

export default function Sidebar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [penalties, setPenalties] = useState([]);
  const [isPenaltyOpen, setIsPenaltyOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchPenalties = async () => {
    try {
      const response = await api.get(`/admin/fraud/penalties/${user.id}`);
      const activeBans = response.data.filter(p => 
        (p.type === "BAN_24H" || p.type === "BAN_7D") && 
        new Date(p.banUntil) > new Date()
      );
      setPenalties(activeBans);
    } catch (error) {
      console.error("Failed to fetch penalties from API:", error);
      if (user?.penalties) {
        const activeBans = user.penalties.filter(p => 
          (p.type === "BAN_24H" || p.type === "BAN_7D") && 
          new Date(p.banUntil) > new Date()
        );
        setPenalties(activeBans);
      }
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchPenalties();
      const interval = setInterval(fetchPenalties, 60000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const activeBan = penalties[0];

  const formatTimeLeft = (banUntil) => {
    const diff = new Date(banUntil) - new Date();
    if (diff <= 0) return "Expired";
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  };

  const navItems = [
    {
      to: "/dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
      color: "blue",
      badge: null
    },
    {
      to: "/plans",
      icon: CreditCard,
      label: "Plans",
      color: "green",
      badge: "NEW"
    },
    {
      to: "/follow-tasks",
      icon: CheckSquare,
      label: "Follow Tasks",
      color: "purple",
      badge: "3"
    },
    {
      to: "/leaderboard",
      icon: Trophy,
      label: "Rank",
      color: "yellow",
      badge: null
    },
    {
      to: "/rewards",
      icon: Gift,
      label: "Rewards",
      color: "orange",
      badge: null
    },
    {
    to: "/shop",
    icon: ShoppingBag,  // Make sure to import ShoppingBag from lucide-react
    label: "Shop",
    color: "pink",
    badge: null
  },
    {
      to: "/notifications",
      icon: Bell,
      label: "Notifications",
      color: "red",
      badge: "5"
    },
  ];

  const moderatorItems = [
    {
      to: "/moderator",
      icon: Shield,
      label: "Moderator Panel",
      color: "purple",
      badge: null
    }
  ];

  const adminItems = [
    {
      to: "/admin",
      icon: Shield,
      label: "Admin Panel",
      color: "purple",
      badge: null
    }
  ];

  const bottomItems = [
    {
        to: "/profile",
        icon: User,
        label: "Profile",
        color: "gray"
    },
    // 🔴 ADD APPEALS HERE
    {
        to: "/appeals",
        icon: Scale,
        label: "Appeals Center",
        color: "gray"
    },
    {
        to: "/help",
        icon: HelpCircle,
        label: "Help & Support",
        color: "gray"
    }
];

  const getInitials = () => {
    if (!user?.name) return "U";
    return user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getRankColor = () => {
    switch(user?.rank) {
      case "PLATINUM": return "from-purple-400 to-purple-600";
      case "GOLD": return "from-yellow-400 to-yellow-600";
      case "SILVER": return "from-gray-300 to-gray-500";
      case "BRONZE": return "from-amber-500 to-amber-700";
      default: return "from-blue-400 to-blue-600";
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-72 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white 
        flex flex-col h-screen shadow-2xl transition-transform duration-300 transform
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo Section */}
        <div className="relative px-4 sm:px-6 py-6 sm:py-8">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl"></div>
          <div className="relative flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-xl sm:text-2xl font-bold text-white">F</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                FollowSaaS
              </span>
              <span className="block text-xs text-gray-400">v2.0 • Beta</span>
            </div>
          </div>
        </div>

        {/* Profile Section - Hidden on mobile, shown on desktop */}
        <div className="hidden sm:block relative px-4 mb-6">
          <button
            onClick={() => {
              navigate("/profile");
              setMobileMenuOpen(false);
            }}
            className="w-full group relative bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 rounded-2xl p-4 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
          >
            <div className="relative flex items-center gap-4">
              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getRankColor()} flex items-center justify-center text-2xl font-bold shadow-lg`}>
                  {user?.avatar ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  ) : (
                    getInitials()
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-gray-800 rounded-full"></div>
              </div>

              <div className="flex-1 text-left">
                <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors truncate max-w-[120px]">
                  {user?.name || "User Name"}
                </h3>
                <p className="text-sm text-gray-400 truncate max-w-[120px]">{user?.email || "user@example.com"}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Award className="w-3 h-3 text-yellow-500" />
                  <span className="text-xs text-yellow-500">{user?.rank || "BRONZE"}</span>
                  <Sparkles className="w-3 h-3 text-blue-400 ml-2" />
                  <span className="text-xs text-gray-300">{user?.rankScore || 0} pts</span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Mobile Profile Summary - Shown only on mobile */}
        <div className="sm:hidden px-4 mb-4">
          <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getRankColor()} flex items-center justify-center text-lg font-bold`}>
              {getInitials()}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{user?.name || "User"}</p>
              <div className="flex items-center gap-2 text-xs">
                <Award className="w-3 h-3 text-yellow-500" />
                <span className="text-yellow-500">{user?.rank || "BRONZE"}</span>
                <span className="text-gray-400">{user?.rankScore || 0} pts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Penalty Tab */}
        {activeBan && (
          <div className="mx-4 mb-4">
            <button
              onClick={() => setIsPenaltyOpen(!isPenaltyOpen)}
              className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl text-white hover:from-red-700 hover:to-orange-700 transition-all shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Ban className="w-5 h-5" />
                <span className="font-bold text-sm sm:text-base">Account Restricted</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                  {activeBan.type === "BAN_24H" ? "2/3" : "3/3"}
                </span>
                {isPenaltyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>

            <AnimatePresence>
              {isPenaltyOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 overflow-hidden"
                >
                  <div className="p-4 sm:p-5 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl text-white shadow-2xl border-2 border-red-400">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-white/20 p-2 sm:p-3 rounded-xl">
                        <Ban className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold">Account Restricted</h3>
                        <p className="text-xs sm:text-sm text-red-100">{activeBan.reason}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                      <div className="bg-white/20 rounded-xl p-2 sm:p-3 text-center">
                        <Clock className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1" />
                        <p className="text-xs opacity-80">Time Left</p>
                        <p className="font-bold text-sm sm:text-lg">{formatTimeLeft(activeBan.banUntil)}</p>
                      </div>
                      <div className="bg-white/20 rounded-xl p-2 sm:p-3 text-center">
                        <Award className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1" />
                        <p className="text-xs opacity-80">Points Lost</p>
                        <p className="font-bold text-sm sm:text-lg">-{activeBan.pointsDeducted}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-2">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r from-${item.color}-600 to-${item.color}-700 text-white shadow-lg shadow-${item.color}-500/25`
                        : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="flex-1 font-medium text-sm sm:text-base">{item.label}</span>
                  {item.badge && (
                    <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-bold rounded-full ${
                      item.color === 'red' 
                        ? 'bg-red-500 text-white' 
                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Moderator Section */}
          {user?.role === "MODERATOR" && (
            <>
              <div className="my-4 sm:my-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-3 bg-gray-800 text-xs font-medium text-purple-400 uppercase tracking-wider">
                      Moderator
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                {moderatorItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-300 ${
                          isActive
                            ? `bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25`
                            : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="flex-1 font-medium text-sm sm:text-base">{item.label}</span>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                    </NavLink>
                  );
                })}
              </div>
            </>
          )}

          {/* Admin Section */}
          {user?.role === "ADMIN" && (
            <>
              <div className="my-4 sm:my-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-3 bg-gray-800 text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Admin
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                {adminItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-300 ${
                          isActive
                            ? `bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25`
                            : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="flex-1 font-medium text-sm sm:text-base">{item.label}</span>
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                    </NavLink>
                  );
                })}
              </div>
            </>
          )}

          <div className="my-4 sm:my-6 border-t border-gray-700/50"></div>

          <div className="space-y-1">
            {bottomItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="flex-1 font-medium text-sm sm:text-base">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Logout Section */}
        <div className="p-4 border-t border-gray-800/50 mt-auto">
          <button
            onClick={() => {
              dispatch(logout());
              navigate("/login");
            }}
            className="w-full flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl text-gray-400 hover:bg-gradient-to-r hover:from-red-600/20 hover:to-red-600/10 hover:text-red-500 transition-all duration-300 group"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-180 transition-transform duration-500" />
            <span className="flex-1 font-medium text-left text-sm sm:text-base">Logout</span>
          </button>

          <div className="mt-3 text-center hidden sm:block">
            <p className="text-xs text-gray-600">© 2024 FollowSaaS</p>
            <p className="text-xs text-gray-700">All rights reserved</p>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}