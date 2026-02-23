import {
  LayoutDashboard,
  CheckCircle,
  Users,
  BarChart3,
  Shield,
  ArrowLeft,
  CreditCard,
  PieChart,
  Award,
  Settings,
  ListTodo,
  Flag
} from "lucide-react";
import { useSelector } from "react-redux";
import { useWebSocket } from "../../context/WebSocketContext";

export default function AdminSidebar({ activeView, setActiveView }) {
  const { pendingCount } = useWebSocket(); // Get live pending count
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.role === "ADMIN";
  const isModerator = user?.role === "MODERATOR";

  // Base nav items for all admin/moderator users
  const baseNavItems = [
    {
      id: "approvals",
      icon: CheckCircle,
      label: "Proof Approvals",
    },
  ];

  // Admin-only nav items
  const adminNavItems = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
    },
    {
      id: "users",
      icon: Users,
      label: "User Management",
    },
    {
      id: "moderators",
      icon: Shield,
      label: "Manage Moderators",
    },
    {
      id: "plans",
      icon: CreditCard,
      label: "Manage Plans",
    },
    {
      id: "distribution",
      icon: PieChart,
      label: "User Distribution",
    },
     {
        id: "penalties",
        icon: Shield,
        label: "Penalty Management",
    },
     {
        id: "tasks",
        icon: ListTodo,
        label: "Task Management",
    },
     {
        id: "flagged",
        icon: Flag,
        label: "Flagged Content",
    },
    {
      id: "verified",
      icon: Award,
      label: "Verified Badges",
    },
    {
      id: "analytics",
      icon: BarChart3,
      label: "Analytics",
    },
     
  ];

  // Combine based on role
  const navItems = isAdmin ? [...adminNavItems, ...baseNavItems] : baseNavItems;

  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col h-screen sticky top-0 shadow-2xl">
      <div className="p-5 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-purple-400" />
          <span className="font-bold text-lg">
            {isAdmin ? "Admin Panel" : "Moderator Panel"}
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            // Special case: Show pending count only for approvals
            const showBadge = item.id === "approvals";

            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                  activeView === item.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
                {showBadge && (
                  <span className="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <a
          href="/dashboard"
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">User Dashboard</span>
        </a>
      </div>
    </aside>
  );
}
