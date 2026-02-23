import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminRoute from "./components/common/AdminRoute";
import ModeratorRoute from "./components/common/ModeratorRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import ModeratorLayout from "./layouts/ModeratorLayout";
import PageWrapper from "./components/common/PageWrapper";

// Direct imports (smaller components)
import PaymentPage from "./pages/user/PaymentPage";
import PaymentSuccess from "./pages/user/PaymentSuccess";
import PaymentFailed from "./pages/user/PaymentFailed";
import PlanSelection from "./pages/user/PlanSelection";
import FollowingDetailsForm from "./pages/user/FollowingDetailsForm";
import Help from "./pages/user/Help";
import FollowTasksDashboard from "./pages/user/FollowTasksDashboard";
import Rewards from "./pages/user/Rewards";
import Shop from "./pages/user/Shop";

// ✅ NEW IMPORT for TaskSelection
import TaskSelection from "./components/follow/TaskSelection";

// Lazy imports (bigger components)
const AuthPage = lazy(() => import("./pages/auth/AuthPage"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const Dashboard = lazy(() => import("./pages/user/Dashboard"));
const LeaderboardPage = lazy(() => import("./components/rank/LeaderboardPage"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const Approvals = lazy(() => import("./pages/admin/Approvals"));
const Profile = lazy(() => import("./pages/user/Profile"));
const Notifications = lazy(() => import("./pages/user/Notifications"));
const Timeline = lazy(() => import("./pages/user/Timeline"));
const Appeals = lazy(() => import("./pages/user/Appeals"));

// Admin Components
const UserManagement = lazy(() => import("./components/admin/UserManagement"));
const VerificationPanel = lazy(() => import("./components/admin/VerificationPanel"));
const Analytics = lazy(() => import("./components/admin/Analytics"));
const ManageModerators = lazy(() => import("./components/admin/ManageModerators"));
const ManagePlans = lazy(() => import("./components/admin/ManagePlans"));
const UserDistributionStats = lazy(() => import("./components/admin/UserDistributionStats"));
const AdminVerifiedBadgeManager = lazy(() => import("./components/admin/AdminVerifiedBadgeManager"));
const BroadcastingConfig = lazy(() => import("./components/admin/BroadcastingConfig"));
const PenaltyManagement = lazy(() => import("./components/admin/PenaltyManagement"));
const TaskManagement = lazy(() => import("./components/admin/TaskManagement"));
const FlaggedContentReview = lazy(() => import("./components/admin/FlaggedContentReview"));

// Moderator Components
const ModeratorDashboard = lazy(() => import("./components/moderator/ModeratorDashboard"));
const ModeratorApprovals = lazy(() => import("./components/moderator/ModeratorApprovals"));

// Loading component
const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* ========== PUBLIC ROUTES ========== */}
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ========== PROTECTED USER ROUTES ========== */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            {/* Dashboard & Profile */}
            <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
            <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
            <Route path="/notifications" element={<PageWrapper><Notifications /></PageWrapper>} />
            <Route path="/leaderboard" element={<PageWrapper><LeaderboardPage /></PageWrapper>} />
            <Route path="/timeline" element={<PageWrapper><Timeline /></PageWrapper>} />
            <Route path="/appeals" element={<PageWrapper><Appeals /></PageWrapper>} />
            
            {/* Plans & Payment */}
            <Route path="/plans" element={<PageWrapper><PlanSelection /></PageWrapper>} />
            <Route path="/form" element={<PageWrapper><FollowingDetailsForm /></PageWrapper>} />
            <Route path="/payment" element={<PageWrapper><PaymentPage /></PageWrapper>} />
            <Route path="/payment-success" element={<PageWrapper><PaymentSuccess /></PageWrapper>} />
            <Route path="/payment-failed" element={<PageWrapper><PaymentFailed /></PageWrapper>} />
            
            {/* ✅ NEW: Task Selection Route */}
            <Route path="/task-selection/:planId" element={<PageWrapper><TaskSelection /></PageWrapper>} />
            
            {/* Tasks & Rewards */}
            <Route path="/follow-tasks" element={<PageWrapper><FollowTasksDashboard /></PageWrapper>} />
            <Route path="/rewards" element={<PageWrapper><Rewards /></PageWrapper>} />
            <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
            
            {/* Help & Support */}
            <Route path="/help" element={<PageWrapper><Help /></PageWrapper>} />
            <Route path="/settings" element={<Navigate to="/help" replace />} />

            {/* ===== MODERATOR ROUTES (Inside same DashboardLayout) ===== */}
            <Route element={<ModeratorRoute />}>
              <Route path="/moderator" element={<PageWrapper><ModeratorDashboard /></PageWrapper>} />
              <Route path="/moderator/approvals" element={<PageWrapper><ModeratorApprovals /></PageWrapper>} />
            </Route>
          </Route>
        </Route>

        {/* ========== ADMIN ROUTES ========== */}
        <Route element={<AdminRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
            <Route path="/admin/users" element={<PageWrapper><UserManagement /></PageWrapper>} />
            <Route path="/admin/verifications" element={<PageWrapper><VerificationPanel /></PageWrapper>} />
            <Route path="/admin/approvals" element={<PageWrapper><Approvals /></PageWrapper>} />
            <Route path="/admin/analytics" element={<PageWrapper><Analytics /></PageWrapper>} />
            <Route path="/admin/moderators" element={<PageWrapper><ManageModerators /></PageWrapper>} />
            <Route path="/admin/plans" element={<PageWrapper><ManagePlans /></PageWrapper>} />
            <Route path="/admin/distribution" element={<PageWrapper><UserDistributionStats /></PageWrapper>} />
            <Route path="/admin/verified" element={<PageWrapper><AdminVerifiedBadgeManager /></PageWrapper>} />
            <Route path="/admin/broadcasting" element={<PageWrapper><BroadcastingConfig /></PageWrapper>} />
            <Route path="/admin/penalties" element={<PageWrapper><PenaltyManagement /></PageWrapper>} />
            <Route path="/admin/tasks" element={<PageWrapper><TaskManagement /></PageWrapper>} />
            <Route path="/admin/flagged" element={<PageWrapper><FlaggedContentReview /></PageWrapper>} />
          </Route>
        </Route>

        {/* ========== 404 - NOT FOUND ========== */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}