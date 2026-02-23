// src/components/admin/AdminStats.jsx
import { useSelector } from "react-redux";
import { TrendingUp, Users, DollarSign, CheckCircle, Clock, AlertCircle } from "lucide-react";

export default function AdminStats({ timeframe }) {
  const { stats } = useSelector((state) => state.admin);

  const statCards = [
    {
      title: "Total Revenue",
      value: `Rs. ${stats?.totalRevenue?.toLocaleString() || 0}`,
      change: "+12.5%",
      icon: DollarSign,
      color: "green",
      bg: "bg-gradient-to-br from-green-500 to-green-600"
    },
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      change: "+5.2%",
      icon: Users,
      color: "blue",
      bg: "bg-gradient-to-br from-blue-500 to-blue-600"
    },
    {
      title: "Active Users",
      value: stats?.activeUsers || 0,
      change: "+8.1%",
      icon: TrendingUp,
      color: "purple",
      bg: "bg-gradient-to-br from-purple-500 to-purple-600"
    },
    {
      title: "Completed Tasks",
      value: stats?.completedTasks || 0,
      change: "+15.3%",
      icon: CheckCircle,
      color: "indigo",
      bg: "bg-gradient-to-br from-indigo-500 to-indigo-600"
    },
    {
      title: "Pending Approvals",
      value: stats?.pendingVerifications || 0,
      change: "-2",
      icon: Clock,
      color: "yellow",
      bg: "bg-gradient-to-br from-yellow-500 to-yellow-600"
    },
    {
      title: "Success Rate",
      value: stats?.avgSuccessRate || "94%",
      change: "+1.2%",
      icon: AlertCircle,
      color: "red",
      bg: "bg-gradient-to-br from-red-500 to-red-600"
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className={`${stat.bg} rounded-xl shadow-lg p-4 text-white transform hover:scale-105 transition-all duration-200`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon className="w-6 h-6 opacity-80" />
              <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-xs opacity-80">{stat.title}</div>
          </div>
        );
      })}
    </div>
  );
}