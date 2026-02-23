import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import { useWebSocket } from "../../context/WebSocketContext";
import ThemeToggle from "./ThemeToggle";
import { 
  LogOut, 
  User, 
  Bell, 
  Settings, 
  ChevronDown,
  Users,
  TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function AnimatedCounter({ value, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const previousValue = useRef(0);
  
  useEffect(() => {
    const start = previousValue.current;
    const end = value;
    const increment = (end - start) / (duration / 16);
    
    let current = start;
    let animationFrame;
    
    const animate = () => {
      current += increment;
      if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
        setCount(end);
        previousValue.current = end;
        return;
      }
      setCount(Math.round(current));
      animationFrame = requestAnimationFrame(animate);
    };
    
    animationFrame = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return (
    <motion.span
      key={count}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="font-bold"
    >
      {count.toLocaleString()}
    </motion.span>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { userCount, connected } = useWebSocket();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="px-3 sm:px-6 py-2">
        <div className="flex items-center justify-between">
          {/* Left - Welcome with Avatar - Hidden on mobile, shown on desktop */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
                  {user?.name?.charAt(0)}
                </div>
              )}
            </div>
            <div className="hidden lg:block">
              <p className="text-xs text-gray-500 dark:text-gray-400">Welcome back,</p>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                {user?.name || "User"}
              </p>
            </div>
            {/* Role Badge */}
            <div className={`hidden lg:block px-2 py-1 rounded-lg text-xs font-medium ${
              user?.role === "ADMIN" 
                ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" 
                : user?.role === "MODERATOR"
                ? "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300"
                : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
            }`}>
              {user?.role || "USER"}
            </div>
          </div>

          {/* Mobile logo */}
          <div className="sm:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="font-bold text-gray-900 dark:text-white text-sm">FollowSaaS</span>
          </div>

          {/* Center - Live User Counter */}
          <motion.div
            id="user-counter"
            className="relative group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/leaderboard")}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity hidden sm:block"></div>
            
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 sm:px-6 py-1 sm:py-2 rounded-full shadow-lg flex items-center gap-1 sm:gap-3 overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 hidden sm:block"
                animate={{
                  x: ['0%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ opacity: 0.3 }}
              />
              
              <Users className="w-3 h-3 sm:w-4 sm:h-4 relative z-10" />
              
              <div className="relative z-10">
                <p className="text-[8px] sm:text-[10px] text-blue-100">USERS</p>
                <div className="flex items-center gap-1 sm:gap-2">
                  <AnimatedCounter value={userCount?.totalUsers || 1247} />
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-1 bg-green-500 px-1 sm:px-1.5 py-0.5 rounded-full text-[8px] sm:text-[10px]"
                  >
                    <TrendingUp className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                    <span className="font-bold">+{userCount?.newToday || 12}</span>
                  </motion.div>

                  {connected && (
                    <motion.div
                      className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-400 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </div>
              </div>

              <motion.div
                className="absolute -right-1 -top-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full hidden sm:block"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </div>
          </motion.div>

          {/* Right - Icons & Profile */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Notification Bell */}
            <button
              onClick={() => navigate("/notifications")}
              className="relative p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
              <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 text-white text-[8px] sm:text-[10px] rounded-full flex items-center justify-center">
                5
              </span>
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-1 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg overflow-hidden bg-gradient-to-r from-blue-500 to-indigo-600">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                      {user?.name?.charAt(0)}
                    </div>
                  )}
                </div>
                <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 text-gray-500 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-40 sm:w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                  >
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <p className="font-semibold text-xs sm:text-sm truncate">{user?.name}</p>
                      <p className="text-[10px] sm:text-xs opacity-90 truncate">{user?.email}</p>
                    </div>

                    <div className="p-1">
                      <button
                        onClick={() => {
                          navigate("/profile");
                          setShowDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      >
                        <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          navigate("/settings");
                          setShowDropdown(false);
                        }}
                        className="w-full flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                      >
                        <Settings className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Settings
                      </button>
                      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}