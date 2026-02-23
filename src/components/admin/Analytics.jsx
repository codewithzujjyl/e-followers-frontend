// src/components/admin/Analytics.jsx
import { useSelector } from "react-redux";
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { TrendingUp, Users, DollarSign, Calendar, Download, ArrowLeft } from "lucide-react";

export default function Analytics({ timeframe, onBack }) {
  const { stats } = useSelector((state) => state.admin);

  const revenueData = [
    { name: "Jan", revenue: 45000, tasks: 240 },
    { name: "Feb", revenue: 52000, tasks: 280 },
    { name: "Mar", revenue: 48000, tasks: 260 },
    { name: "Apr", revenue: 61000, tasks: 320 },
    { name: "May", revenue: 55000, tasks: 290 },
    { name: "Jun", revenue: 67000, tasks: 350 },
    { name: "Jul", revenue: 72000, tasks: 380 },
    { name: "Aug", revenue: 78000, tasks: 410 },
    { name: "Sep", revenue: 69000, tasks: 360 },
    { name: "Oct", revenue: 74000, tasks: 390 },
    { name: "Nov", revenue: 81000, tasks: 430 },
    { name: "Dec", revenue: 89000, tasks: 470 },
  ];

  const userGrowthData = [
    { month: "Jan", users: 450, premium: 120 },
    { month: "Feb", users: 520, premium: 145 },
    { month: "Mar", users: 610, premium: 178 },
    { month: "Apr", users: 680, premium: 210 },
    { month: "May", users: 750, premium: 245 },
    { month: "Jun", users: 820, premium: 280 },
  ];

  const taskCompletionData = [
    { name: "Completed", value: 4567 },
    { name: "Pending", value: 234 },
    { name: "Failed", value: 89 },
  ];

  const planDistributionData = [
    { name: "Basic", value: 450 },
    { name: "Premium", value: 320 },
    { name: "Growth", value: 210 },
  ];

  const COLORS = ["#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#3B82F6"];

  const recentActivity = [
    { id: 1, user: "John Doe", action: "Completed Premium Plan", time: "2 mins ago", amount: 10000 },
    { id: 2, user: "Jane Smith", action: "Submitted proof", time: "15 mins ago", amount: null },
    { id: 3, user: "Bob Johnson", action: "Upgraded to Growth", time: "1 hour ago", amount: 5000 },
    { id: 4, user: "Alice Brown", action: "Withdrawal requested", time: "3 hours ago", amount: 2500 },
  ];

  const handleExport = () => {
    alert("Exporting analytics data...");
  };

  return (
    <div className="space-y-6">
      {/* Header with Back Button at Right */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard
          title="Total Revenue"
          value={`Rs. ${stats?.totalRevenue?.toLocaleString() || "1,250,000"}`}
          change="+15.3%"
          icon={DollarSign}
          color="green"
        />
        <MetricCard
          title="Active Users"
          value={stats?.activeUsers || "987"}
          change="+8.2%"
          icon={Users}
          color="blue"
        />
        <MetricCard
          title="Tasks Completed"
          value={stats?.completedTasks || "4,567"}
          change="+12.1%"
          icon={TrendingUp}
          color="purple"
        />
        <MetricCard
          title="Conversion Rate"
          value="23.4%"
          change="+5.3%"
          icon={Calendar}
          color="orange"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} />
              <Line type="monotone" dataKey="tasks" stroke="#8B5CF6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Bar dataKey="users" fill="#3B82F6" />
              <Bar dataKey="premium" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Task Completion Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={taskCompletionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {taskCompletionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold mb-4 dark:text-white">Plan Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={planDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {planDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 dark:text-white">Recent Activity</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {recentActivity.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {activity.user}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {activity.action}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {activity.amount ? `Rs. ${activity.amount.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, change, icon: Icon, color }) {
  const colors = {
    green: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    purple: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800",
    orange: "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800",
  };

  const textColors = {
    green: "text-green-600 dark:text-green-400",
    blue: "text-blue-600 dark:text-blue-400",
    purple: "text-purple-600 dark:text-purple-400",
    orange: "text-orange-600 dark:text-orange-400",
  };

  return (
    <div className={`${colors[color]} border rounded-xl p-4`}>
      <div className="flex items-center justify-between mb-2">
        <Icon className={`w-5 h-5 ${textColors[color]}`} />
        <span className={`text-xs font-medium ${textColors[color]}`}>{change}</span>
      </div>
      <div className="text-xl font-bold text-gray-900 dark:text-white">{value}</div>
      <div className="text-sm text-gray-600 dark:text-gray-400">{title}</div>
    </div>
  );
}