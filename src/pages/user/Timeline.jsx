import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
    Calendar,
    ArrowLeft,
    Loader,
    Filter,
    Download,
    Clock,
    CheckCircle,
    XCircle,
    RefreshCw,
    AlertTriangle,
    Gift,
    Award,
    TrendingUp
} from 'lucide-react';
import dashboardApi from '../../api/dashboardApi';
import TimelineView from '../../components/dashboard/TimelineView';
import { useWebSocket } from '../../context/WebSocketContext';
import { toast } from 'react-hot-toast';

export default function Timeline() {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const { followerProgress } = useWebSocket();
    
    const [timeline, setTimeline] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [dateRange, setDateRange] = useState('all');
    const [stats, setStats] = useState({
        totalGains: 0,
        totalLosses: 0,
        totalReplacements: 0,
        netGrowth: 0
    });

    useEffect(() => {
        fetchTimeline();
    }, []);

    useEffect(() => {
        if (followerProgress) {
            // Update stats when real-time data comes in
            updateStats();
        }
    }, [followerProgress]);

    const fetchTimeline = async () => {
        try {
            const response = await dashboardApi.getTimeline();
            if (response.success) {
                setTimeline(response.data);
                calculateStats(response.data);
            }
        } catch (error) {
            toast.error('Failed to load timeline');
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (data) => {
        const gains = data.filter(e => e.type === 'GAIN').length;
        const losses = data.filter(e => e.type === 'LOSS').length;
        const replacements = data.filter(e => e.type === 'REPLACEMENT').length;
        
        setStats({
            totalGains: gains,
            totalLosses: losses,
            totalReplacements: replacements,
            netGrowth: gains - losses
        });
    };

    const filteredTimeline = timeline.filter(event => {
        if (filter !== 'all' && event.type !== filter) return false;
        
        if (dateRange !== 'all') {
            const eventDate = new Date(event.date);
            const now = new Date();
            const days = (now - eventDate) / (1000 * 60 * 60 * 24);
            
            if (dateRange === 'week' && days > 7) return false;
            if (dateRange === 'month' && days > 30) return false;
            if (dateRange === 'year' && days > 365) return false;
        }
        
        return true;
    });

    const handleExport = () => {
        const dataStr = JSON.stringify(timeline, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        const exportFileDefaultName = `timeline-${new Date().toISOString()}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        toast.success('Timeline exported!');
    };

    const handleEventClick = (event) => {
        if (event.planId) {
            navigate(`/plan/${event.planId}`);
        } else {
            toast.info(`Event: ${event.description}`);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <Calendar className="absolute top-5 left-1/2 transform -translate-x-1/2 w-6 h-6 text-purple-500" />
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto space-y-6 p-4"
        >
            {/* Header */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold dark:text-white">Follower Timeline</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Track your follower journey
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                    >
                        <Download className="w-4 h-4" />
                        Export
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard
                    icon={TrendingUp}
                    label="Net Growth"
                    value={stats.netGrowth}
                    color={stats.netGrowth >= 0 ? 'green' : 'red'}
                />
                <StatCard
                    icon={CheckCircle}
                    label="Total Gains"
                    value={stats.totalGains}
                    color="green"
                />
                <StatCard
                    icon={XCircle}
                    label="Total Losses"
                    value={stats.totalLosses}
                    color="red"
                />
                <StatCard
                    icon={RefreshCw}
                    label="Replacements"
                    value={stats.totalReplacements}
                    color="blue"
                />
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                            Event Type
                        </label>
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                        >
                            <option value="all">All Events</option>
                            <option value="GAIN">Gains</option>
                            <option value="LOSS">Losses</option>
                            <option value="REPLACEMENT">Replacements</option>
                            <option value="PURCHASE">Plan Purchases</option>
                            <option value="DEADLINE">Deadlines</option>
                            <option value="MILESTONE">Milestones</option>
                        </select>
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                            Time Range
                        </label>
                        <select
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                        >
                            <option value="all">All Time</option>
                            <option value="week">Last 7 Days</option>
                            <option value="month">Last 30 Days</option>
                            <option value="year">Last Year</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Timeline View - USING YOUR EXISTING COMPONENT */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-bold mb-4 dark:text-white flex items-center gap-2">
                    <Clock className="w-5 h-5 text-purple-500" />
                    Event Timeline
                </h2>
                <TimelineView 
                    events={filteredTimeline} 
                    onEventClick={handleEventClick}
                />
            </div>

            {/* Empty State */}
            {filteredTimeline.length === 0 && (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
                    <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold dark:text-white mb-2">No Events Found</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                        {filter !== 'all' ? 'Try changing your filters' : 'Your timeline will appear here as you gain followers'}
                    </p>
                </div>
            )}
        </motion.div>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    const colors = {
        green: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
        red: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300',
        blue: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
    };

    return (
        <div className={`${colors[color]} border rounded-xl p-4`}>
            <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{label}</span>
            </div>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    );
}