// src/pages/user/Notifications.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Bell, 
  CheckCircle, 
  Award, 
  CreditCard, 
  Users, 
  Star,
  AlertCircle,
  Gift,
  Clock,
  Filter,
  CheckCheck,
  Settings,
  Trash2,
  X,
  MessageCircle,
  ThumbsUp,
  Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Notifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all"); // all, unread, read
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Mock data - replace with API call
    setTimeout(() => {
      setNotifications([
        {
          id: 1,
          type: "success",
          title: "Task Completed! 🎉",
          message: "Your follow task for Tech World has been approved.",
          time: "2 minutes ago",
          read: false,
          icon: CheckCircle,
          iconColor: "green",
          action: "View Task",
          actionLink: "/follow-tasks"
        },
        {
          id: 2,
          type: "rank",
          title: "Rank Up! ⭐",
          message: "Congratulations! You've reached GOLD rank.",
          time: "1 hour ago",
          read: false,
          icon: Award,
          iconColor: "yellow",
          action: "View Rank",
          actionLink: "/leaderboard"
        },
        {
          id: 3,
          type: "payment",
          title: "Payment Successful",
          message: "Your Premium plan payment of Rs. 10,000 was successful.",
          time: "3 hours ago",
          read: true,
          icon: CreditCard,
          iconColor: "green",
          action: "View Details",
          actionLink: "/payment-success"
        },
        {
          id: 4,
          type: "reminder",
          title: "Complete Your Tasks",
          message: "You have 3 pending follow tasks to complete.",
          time: "5 hours ago",
          read: true,
          icon: Clock,
          iconColor: "orange",
          action: "Go to Tasks",
          actionLink: "/follow-tasks"
        },
        {
          id: 5,
          type: "referral",
          title: "Friend Joined!",
          message: "Your referral just signed up. You earned 500 points!",
          time: "1 day ago",
          read: true,
          icon: Users,
          iconColor: "blue",
          action: "View Referrals"
        },
        {
          id: 6,
          type: "promo",
          title: "Special Offer! 🎁",
          message: "Get 20% off on annual plans this weekend only.",
          time: "2 days ago",
          read: true,
          icon: Gift,
          iconColor: "purple",
          action: "View Offer"
        },
        {
          id: 7,
          type: "alert",
          title: "Profile Incomplete",
          message: "Complete your profile to unlock more features.",
          time: "3 days ago",
          read: true,
          icon: AlertCircle,
          iconColor: "red",
          action: "Complete Profile",
          actionLink: "/profile"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    setSelectedIds([]);
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    setSelectedIds(selectedIds.filter(sid => sid !== id));
  };

  const deleteSelected = () => {
    setNotifications(notifications.filter(n => !selectedIds.includes(n.id)));
    setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(sid => sid !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredNotifications.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredNotifications.map(n => n.id));
    }
  };

  // Filter notifications
  const filteredNotifications = notifications.filter(n => {
    if (filter === "unread") return !n.read;
    if (filter === "read") return n.read;
    return true;
  });

  // Group by date
  const groupedNotifications = filteredNotifications.reduce((groups, notification) => {
    const date = notification.time.includes("minute") ? "Just Now" :
                 notification.time.includes("hour") ? "Today" :
                 notification.time.includes("day") ? "This Week" : "Earlier";
    
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(notification);
    return groups;
  }, {});

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
            <Bell className="absolute top-6 left-1/2 transform -translate-x-1/2 w-8 h-8 text-purple-600 animate-pulse" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 font-medium">Loading your notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Notifications</h1>
              <p className="text-purple-100">Stay updated with your activity</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="relative p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <Filter className="w-5 h-5" />
              {filter !== "all" && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
              )}
            </button>
            
            {/* Mark All Read Button */}
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm"
              >
                <CheckCheck className="w-4 h-4" />
                Mark All Read
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-sm opacity-80">Total</p>
            <p className="text-2xl font-bold">{notifications.length}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-sm opacity-80">Unread</p>
            <p className="text-2xl font-bold">{unreadCount}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-sm opacity-80">Read</p>
            <p className="text-2xl font-bold">{notifications.length - unreadCount}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-4 flex gap-2"
            >
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === "all"
                    ? "bg-white text-purple-600 shadow-lg"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === "unread"
                    ? "bg-white text-purple-600 shadow-lg"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                Unread
              </button>
              <button
                onClick={() => setFilter("read")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === "read"
                    ? "bg-white text-purple-600 shadow-lg"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                Read
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 flex items-center justify-between"
        >
          <span className="text-sm font-medium dark:text-white">
            {selectedIds.length} notification{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => {
                selectedIds.forEach(id => markAsRead(id));
                setSelectedIds([]);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
            >
              <CheckCheck className="w-4 h-4" />
              Mark Read
            </button>
            <button
              onClick={deleteSelected}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </motion.div>
      )}

      {/* Notifications List */}
      <div className="space-y-6">
        {Object.entries(groupedNotifications).map(([date, items]) => (
          <div key={date}>
            {/* Date Header */}
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {date}
              </h3>
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
              {date === "Just Now" && (
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">New</span>
              )}
            </div>

            {/* Notification Cards */}
            <div className="space-y-3">
              {items.map((notification) => {
                const Icon = notification.icon;
                const isSelected = selectedIds.includes(notification.id);
                
                return (
                  <motion.div
                    key={notification.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className={`group relative bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ${
                      !notification.read ? 'border-l-4 border-l-purple-500' : ''
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex items-start gap-4">
                        {/* Checkbox */}
                        <div className="flex items-center h-6">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelect(notification.id)}
                            className="w-4 h-4 text-purple-600 rounded border-gray-300 focus:ring-purple-500"
                          />
                        </div>

                        {/* Icon with animation */}
                        <div className="relative">
                          <div className={`w-12 h-12 rounded-xl bg-${notification.iconColor}-100 dark:bg-${notification.iconColor}-900/30 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <Icon className={`w-6 h-6 text-${notification.iconColor}-600 dark:text-${notification.iconColor}-400`} />
                          </div>
                          {!notification.read && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></span>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                {notification.title}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                {notification.message}
                              </p>
                            </div>
                            
                            {/* Time Badge */}
                            <span className="text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                              {notification.time}
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-3 mt-3">
                            {notification.action && (
                              <button
                                onClick={() => notification.actionLink && navigate(notification.actionLink)}
                                className="flex items-center gap-1 text-xs font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                              >
                                {notification.action}
                                <Zap className="w-3 h-3" />
                              </button>
                            )}
                            
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors"
                              >
                                <CheckCircle className="w-3 h-3" />
                                Mark as read
                              </button>
                            )}
                            
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hover Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-indigo-500/0 group-hover:from-purple-500/5 group-hover:to-indigo-500/5 rounded-xl transition-all pointer-events-none"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center"
          >
            <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-12 h-12 text-purple-400 dark:text-purple-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              All caught up! ✨
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {filter === "unread" 
                ? "No unread notifications. Check back later!"
                : "No notifications to show."}
            </p>
            {filter !== "all" && (
              <button
                onClick={() => setFilter("all")}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors"
              >
                View All Notifications
              </button>
            )}
          </motion.div>
        )}
      </div>

      {/* Footer with Settings */}
      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <button
          onClick={() => navigate("/settings/notifications")}
          className="flex items-center gap-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
        >
          <Settings className="w-4 h-4" />
          Notification Settings
        </button>
        <span className="text-xs">
          Notifications are stored for 30 days
        </span>
      </div>
    </div>
  );
}