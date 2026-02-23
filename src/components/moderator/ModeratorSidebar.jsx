import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";
import { 
  LayoutDashboard, 
  CheckCircle, 
  LogOut,
  ChevronRight,
  Shield,
  HelpCircle,
  Bell,
  User,
  Settings
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useWebSocket } from "../../context/WebSocketContext";

export default function ModeratorSidebar() {
      const { pendingCount } = useWebSocket();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const navItems = [
    {
      to: "/moderator",
      icon: LayoutDashboard,
      label: "Dashboard",
      color: "purple",
      end: true
    },
    {
      to: "/moderator/approvals",
      icon: CheckCircle,
      label: "Proof Approvals",
      color: "green",
      badge: "3"
    },
      {
    to: "/moderator/approvals",
    icon: CheckCircle,
    label: "Proof Approvals",
    color: "green",
    badge: pendingCount > 0 ? pendingCount.toString() : null
  },
  ];

  const bottomItems = [
    {
      to: "/profile",
      icon: User,
      label: "Profile",
      color: "gray"
    },
    {
      to: "/notifications",
      icon: Bell,
      label: "Notifications",
      color: "gray",
      badge: "5"
    },
    {
      to: "/help",
      icon: HelpCircle,
      label: "Help & Support",
      color: "gray"
    }
  ];

  const getInitials = () => {
    if (!user?.name) return "M";
    return user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <aside className="w-72 bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900 text-white flex flex-col h-screen sticky top-0 shadow-2xl">
      {/* Logo Section */}
      <div className="relative px-6 py-8">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl"></div>
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              Moderator Panel
            </span>
            <span className="block text-xs text-purple-300">Content Review</span>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="relative px-4 mb-6">
        <div className="w-full bg-gradient-to-r from-purple-800 to-purple-700 rounded-2xl p-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-2xl font-bold shadow-lg">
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
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-purple-800 rounded-full"></div>
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-lg">{user?.name || "Moderator"}</h3>
              <p className="text-sm text-purple-300">{user?.email || "moderator@example.com"}</p>
              <div className="flex items-center gap-2 mt-1">
                <Shield className="w-3 h-3 text-pink-300" />
                <span className="text-xs text-purple-300">Moderator</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-2">
        <div className="space-y-1">
          <p className="px-4 text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
            Moderation
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25`
                      : 'text-purple-200 hover:bg-purple-800/50 hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 font-medium">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-1 text-xs font-bold rounded-full bg-red-500 text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        <div className="my-6 border-t border-purple-700/50"></div>

        <div className="space-y-1">
          <p className="px-4 text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
            Account
          </p>
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-700 to-purple-800 text-white'
                      : 'text-purple-200 hover:bg-purple-800/50 hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 font-medium">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-1 text-xs font-bold rounded-full bg-red-500 text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout Section */}
      <div className="p-4 border-t border-purple-800/50 mt-auto">
        <button
          onClick={() => {
            dispatch(logout());
            navigate("/login");
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-purple-200 hover:bg-gradient-to-r hover:from-red-600/20 hover:to-red-600/10 hover:text-red-300 transition-all duration-300 group"
        >
          <LogOut className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          <span className="flex-1 font-medium text-left">Logout</span>
        </button>

        <div className="mt-3 text-center">
          <p className="text-xs text-purple-600">© 2024 FollowSaaS</p>
          <p className="text-xs text-purple-700">Moderator Access</p>
        </div>
      </div>
    </aside>
  );
}