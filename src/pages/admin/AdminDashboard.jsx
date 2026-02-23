import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import {
  fetchStats,
  fetchUsers,
  fetchVerifications,
} from "../../store/adminSlice";

// Import admin components
import AdminStats from "../../components/admin/AdminStats";
import ProofApproval from "../../components/admin/ProofApproval";
import UserManagement from "../../components/admin/UserManagement";
import Analytics from "../../components/admin/Analytics";
import ManageModerators from "../../components/admin/ManageModerators";
import ManagePlans from "../../components/admin/ManagePlans";
import UserDistributionStats from "../../components/admin/UserDistributionStats";
import AdminVerifiedBadgeManager from "../../components/admin/AdminVerifiedBadgeManager";
import CompletePlanConfig from "../../components/admin/CompletePlanConfig"; // 🔴 NEW IMPORT
import PenaltyManagement from "../../components/admin/PenaltyManagement";
import TaskManagement from "../../components/admin/TaskManagement";
import FlaggedContentReview from "../../components/admin/FlaggedContentReview";

// Moderator Components
import ModeratorDashboard from "../../components/moderator/ModeratorDashboard";

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { stats, loading, users, verifications } = useSelector(
    (state) => state.admin,
  );
  const [timeframe, setTimeframe] = useState("month");
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedPlan, setSelectedPlan] = useState(null); // 🔴 NEW STATE

  useEffect(() => {
    if (user?.role !== "ADMIN" && user?.role !== "MODERATOR") {
      navigate("/dashboard");
      return;
    }

    dispatch(fetchStats());
    dispatch(fetchUsers());
    dispatch(fetchVerifications());
  }, [dispatch, user, navigate]);

  const pendingCount =
    verifications?.filter((p) => p.status === "pending").length || 0;

  // 🔴 Helper to handle plan edit
  const handleEditPlan = (plan) => {
    setSelectedPlan(plan);
    setActiveView("complete-config");
  };

  if (loading && !stats) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">
            Loading Admin Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden">
      <AdminSidebar activeView={activeView} setActiveView={setActiveView} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header - Fixed at top */}
        <header className="bg-white dark:bg-gray-800 shadow-sm flex-shrink-0">
          <div className="px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {user?.role === "MODERATOR"
                ? "Moderator Dashboard"
                : "Admin Dashboard"}
            </h1>

            <div className="flex items-center gap-4">
              {activeView === "dashboard" && (
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="year">This Year</option>
                </select>
              )}

              {user?.role === "ADMIN" && (
                <div className="flex items-center gap-2 px-3 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                    {pendingCount} Pending Approvals
                  </span>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content - Scrollable */}
        <main className="flex-1 overflow-y-auto p-6">
          {user?.role === "MODERATOR" ? (
            // ========== MODERATOR VIEW ==========
            <>
              {activeView === "dashboard" && (
                <ModeratorDashboard onBack={() => navigate("/dashboard")} />
              )}
              {activeView === "approvals" && (
                <ProofApproval onBack={() => setActiveView("dashboard")} />
              )}
            </>
          ) : (
            // ========== ADMIN VIEW ==========
            <>
              {activeView === "dashboard" && (
                <AdminHome
                  timeframe={timeframe}
                  setActiveView={setActiveView}
                  onEditPlan={handleEditPlan}
                />
              )}

              {activeView === "users" && (
                <UserManagement onBack={() => setActiveView("dashboard")} />
              )}

              {activeView === "approvals" && (
                <ProofApproval onBack={() => setActiveView("dashboard")} />
              )}

              {activeView === "analytics" && (
                <Analytics
                  timeframe={timeframe}
                  onBack={() => setActiveView("dashboard")}
                />
              )}

              {activeView === "moderators" && (
                <ManageModerators onBack={() => setActiveView("dashboard")} />
              )}

              {activeView === "penalties" && (
                <PenaltyManagement onBack={() => setActiveView("dashboard")} />
              )}

              {activeView === "plans" && (
                <ManagePlans
                  onBack={() => setActiveView("dashboard")}
                  onEditPlan={handleEditPlan}
                />
              )}

              {activeView === "distribution" && (
                <UserDistributionStats
                  onBack={() => setActiveView("dashboard")}
                />
              )}

              {activeView === "verified" && (
                <AdminVerifiedBadgeManager
                  onBack={() => setActiveView("dashboard")}
                />
              )}

              {activeView === "tasks" && (
                <TaskManagement onBack={() => setActiveView("dashboard")} />
              )}

              {activeView === "flagged" && (
                <FlaggedContentReview
                  onBack={() => setActiveView("dashboard")}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

// Admin Home Component
function AdminHome({ timeframe, setActiveView, onEditPlan }) {
  const { stats, verifications, users } = useSelector((state) => state.admin);

  const pendingVerifications =
    verifications?.filter((p) => p.status === "pending").slice(0, 5) || [];
  const recentUsers = users?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      <AdminStats timeframe={timeframe} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <QuickStatCard
          title="Pending Approvals"
          value={stats?.pendingVerifications || 0}
          change="+3"
          icon="⏳"
          color="yellow"
          onClick={() => setActiveView("approvals")}
        />
        <QuickStatCard
          title="New Users Today"
          value={stats?.newUsersToday || 12}
          change="+5"
          icon="👥"
          color="blue"
          onClick={() => setActiveView("users")}
        />
        <QuickStatCard
          title="Revenue Today"
          value={`Rs. ${(stats?.revenueToday || 45000).toLocaleString()}`}
          change="+8%"
          icon="💰"
          color="green"
        />
        <QuickStatCard
          title="Tasks Completed"
          value={stats?.completedTasks || 4567}
          change="+12%"
          icon="✅"
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentProofs
          verifications={pendingVerifications}
          onViewAll={() => setActiveView("approvals")}
        />
        <RecentUsers
          users={recentUsers}
          onViewAll={() => setActiveView("users")}
        />
      </div>
    </div>
  );
}

// Quick Stat Card Component
function QuickStatCard({ title, value, change, icon, color, onClick }) {
  const colors = {
    yellow:
      "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
    blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    green:
      "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    purple:
      "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800",
  };

  const textColors = {
    yellow: "text-yellow-600 dark:text-yellow-400",
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    purple: "text-purple-600 dark:text-purple-400",
  };

  return (
    <div
      onClick={onClick}
      className={`${colors[color]} border rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all transform hover:scale-105`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-xs font-medium ${textColors[color]}`}>
          {change}
        </span>
      </div>
      <div className="text-xl font-bold text-gray-900 dark:text-white">
        {value}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">{title}</div>
    </div>
  );
}

// Recent Proofs Component
function RecentProofs({ verifications, onViewAll }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold dark:text-white">
          Recent Proof Submissions
        </h3>
        <button
          onClick={onViewAll}
          className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
        >
          View all →
        </button>
      </div>

      <div className="space-y-3">
        {verifications.length > 0 ? (
          verifications.map((verification) => (
            <div
              key={verification.id}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  {verification.userName?.charAt(0) || "U"}
                </div>
                <div>
                  <p className="font-medium dark:text-white">
                    {verification.userName}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Task #{verification.taskId} •{" "}
                    {new Date(verification.submittedAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-xs font-medium">
                Pending
              </span>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No pending approvals
          </div>
        )}
      </div>
    </div>
  );
}

// Recent Users Component
function RecentUsers({ users, onViewAll }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold dark:text-white">Recent Users</h3>
        <button
          onClick={onViewAll}
          className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
        >
          View all →
        </button>
      </div>

      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                {user.name?.charAt(0) || "U"}
              </div>
              <div>
                <p className="font-medium dark:text-white">{user.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {user.email}
                </p>
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                user.status === "active"
                  ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                  : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
              }`}
            >
              {user.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
