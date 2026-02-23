import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Shield, 
    AlertTriangle, 
    Ban, 
    Clock,
    Award,
    TrendingDown,
    Users,
    Filter,
    Search,
    ArrowLeft,
    Loader,
    CheckCircle,
    XCircle,
    Eye,
    EyeOff,
    ThumbsUp,
    ThumbsDown,
    MessageCircle
} from 'lucide-react';
import penaltyApi from '../../api/penaltyApi';
import { toast } from 'react-hot-toast';

export default function PenaltyManagement({ onBack }) {
    const [activeTab, setActiveTab] = useState('active');
    const [penalties, setPenalties] = useState([]);
    const [appeals, setAppeals] = useState([]);
    const [stats, setStats] = useState(null);
    const [topOffenders, setTopOffenders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPenalty, setSelectedPenalty] = useState(null);
    const [showAppealModal, setShowAppealModal] = useState(false);
    const [appealResponse, setAppealResponse] = useState('');
    const [appealStatus, setAppealStatus] = useState('APPROVED');

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'active') {
                const response = await penaltyApi.getActivePenalties();
                setPenalties(response.data || []);
            } else if (activeTab === 'all') {
                const response = await penaltyApi.getAllPenalties();
                setPenalties(response.data || []);
            } else if (activeTab === 'appeals') {
                const response = await penaltyApi.getPendingAppeals();
                setAppeals(response.data || []);
            } else if (activeTab === 'stats') {
                const [statsRes, offendersRes] = await Promise.all([
                    penaltyApi.getPenaltyStats(),
                    penaltyApi.getTopOffenders(10)
                ]);
                setStats(statsRes.data);
                setTopOffenders(offendersRes.data || []);
            }
        } catch (error) {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleReducePenalty = async (penaltyId) => {
        const points = prompt('Enter points to reduce (e.g., 50, 100, 200):', '50');
        if (!points) return;
        
        try {
            const response = await penaltyApi.reducePenalty(penaltyId, parseInt(points));
            if (response.success) {
                toast.success(response.message);
                fetchData();
            }
        } catch (error) {
            toast.error(error.message || 'Failed to reduce penalty');
        }
    };

    const handleRemovePenalty = async (penaltyId) => {
        if (!confirm('Are you sure you want to completely remove this penalty?')) return;
        
        try {
            const response = await penaltyApi.removePenalty(penaltyId);
            if (response.success) {
                toast.success(response.message);
                fetchData();
            }
        } catch (error) {
            toast.error(error.message || 'Failed to remove penalty');
        }
    };

    const handleAppealResponse = async (penaltyId) => {
        if (!appealResponse.trim()) {
            toast.error('Please enter a response');
            return;
        }

        try {
            const response = await penaltyApi.respondToAppeal(penaltyId, appealStatus, appealResponse);
            if (response.success) {
                toast.success(`Appeal ${appealStatus.toLowerCase()}`);
                setShowAppealModal(false);
                setSelectedPenalty(null);
                setAppealResponse('');
                fetchData();
            }
        } catch (error) {
            toast.error(error.message || 'Failed to respond to appeal');
        }
    };

    const filteredPenalties = penalties.filter(p => 
        p.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.userId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.reason?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <Loader className="w-12 h-12 text-purple-500 animate-spin" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
        >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-purple-500" />
                    <h2 className="text-xl font-bold dark:text-white">Penalty Management</h2>
                </div>
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
                <TabButton 
                    active={activeTab === 'active'} 
                    onClick={() => setActiveTab('active')}
                    label="Active Penalties"
                    count={penalties.length}
                />
                <TabButton 
                    active={activeTab === 'all'} 
                    onClick={() => setActiveTab('all')}
                    label="All Penalties"
                />
                <TabButton 
                    active={activeTab === 'appeals'} 
                    onClick={() => setActiveTab('appeals')}
                    label="Pending Appeals"
                    count={appeals.length}
                />
                <TabButton 
                    active={activeTab === 'stats'} 
                    onClick={() => setActiveTab('stats')}
                    label="Statistics"
                />
            </div>

            {/* Search (for penalty lists) */}
            {(activeTab === 'active' || activeTab === 'all') && (
                <div className="mb-6 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by user or reason..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                    />
                </div>
            )}

            {/* Active/All Penalties Tab */}
            {(activeTab === 'active' || activeTab === 'all') && (
                <div className="space-y-4">
                    {filteredPenalties.length === 0 ? (
                        <div className="text-center py-12">
                            <Shield className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                            <h3 className="text-lg font-semibold dark:text-white mb-2">No Penalties Found</h3>
                            <p className="text-gray-500 dark:text-gray-400">
                                {searchTerm ? 'Try a different search term' : 'No penalties to display'}
                            </p>
                        </div>
                    ) : (
                        filteredPenalties.map((penalty) => (
                            <PenaltyCard
                                key={penalty.id}
                                penalty={penalty}
                                onReduce={() => handleReducePenalty(penalty.id)}
                                onRemove={() => handleRemovePenalty(penalty.id)}
                            />
                        ))
                    )}
                </div>
            )}

            {/* Appeals Tab */}
            {activeTab === 'appeals' && (
                <div className="space-y-4">
                    {appeals.length === 0 ? (
                        <div className="text-center py-12">
                            <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                            <h3 className="text-lg font-semibold dark:text-white mb-2">No Pending Appeals</h3>
                            <p className="text-gray-500 dark:text-gray-400">All caught up!</p>
                        </div>
                    ) : (
                        appeals.map((appeal) => (
                            <AppealCard
                                key={appeal.id}
                                appeal={appeal}
                                onRespond={() => {
                                    setSelectedPenalty(appeal);
                                    setShowAppealModal(true);
                                }}
                            />
                        ))
                    )}
                </div>
            )}

            {/* Statistics Tab */}
            {activeTab === 'stats' && (
                <div className="space-y-6">
                    {/* Stats Grid */}
                    {stats && (
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <StatCard
                                icon={Ban}
                                label="Total Penalties"
                                value={stats.totalPenalties}
                                color="red"
                            />
                            <StatCard
                                icon={Clock}
                                label="Active Bans"
                                value={stats.activeBans}
                                color="orange"
                            />
                            <StatCard
                                icon={TrendingDown}
                                label="Points Deducted"
                                value={stats.totalPointsDeducted}
                                color="purple"
                            />
                            <StatCard
                                icon={Award}
                                label="Warnings"
                                value={stats.warnings}
                                color="yellow"
                            />
                        </div>
                    )}

                    {/* Top Offenders */}
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            Top Offenders
                        </h3>
                        <div className="space-y-3">
                            {topOffenders.map((offender, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                                        <div>
                                            <p className="font-medium dark:text-white">{offender.userName}</p>
                                            <p className="text-sm text-gray-500">{offender.userEmail}</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-bold">
                                        {offender.penaltyCount} penalties
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Penalty Distribution */}
                    {stats && (
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4 text-white">
                                <p className="text-sm opacity-80">24h Bans</p>
                                <p className="text-3xl font-bold">{stats.bans24h}</p>
                            </div>
                            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-white">
                                <p className="text-sm opacity-80">7d Bans</p>
                                <p className="text-3xl font-bold">{stats.bans7d}</p>
                            </div>
                            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
                                <p className="text-sm opacity-80">Warnings</p>
                                <p className="text-3xl font-bold">{stats.warnings}</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Appeal Response Modal */}
            {showAppealModal && selectedPenalty && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"
                    >
                        <h3 className="text-xl font-bold mb-4 dark:text-white">Respond to Appeal</h3>
                        
                        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                <span className="font-bold">User:</span> {selectedPenalty.userName}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                <span className="font-bold">Reason:</span> {selectedPenalty.reason}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                <span className="font-bold">Appeal:</span> {selectedPenalty.appealReason}
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Decision</label>
                            <select
                                value={appealStatus}
                                onChange={(e) => setAppealStatus(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                            >
                                <option value="APPROVED">✅ Approve (Remove Penalty)</option>
                                <option value="REJECTED">❌ Reject (Keep Penalty)</option>
                            </select>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Response Message</label>
                            <textarea
                                value={appealResponse}
                                onChange={(e) => setAppealResponse(e.target.value)}
                                rows="4"
                                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                placeholder="Explain your decision to the user..."
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowAppealModal(false)}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleAppealResponse(selectedPenalty.id)}
                                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
                            >
                                Submit Response
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}

// Helper Components
function TabButton({ active, onClick, label, count }) {
    return (
        <button
            onClick={onClick}
            className={`pb-2 px-4 font-medium transition-colors relative ${
                active ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
        >
            {label}
            {count !== undefined && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    active ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                }`}>
                    {count}
                </span>
            )}
            {active && (
                <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600"
                />
            )}
        </button>
    );
}

function PenaltyCard({ penalty, onReduce, onRemove }) {
    const isActive = penalty.banUntil && new Date(penalty.banUntil) > new Date();

    return (
        <div className={`border rounded-xl p-4 ${
            isActive ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-700'
        }`}>
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            isActive ? 'bg-red-500 text-white' : 'bg-gray-500 text-white'
                        }`}>
                            {isActive ? 'ACTIVE' : 'EXPIRED'}
                        </span>
                        <span className="text-sm text-gray-500">#{penalty.offenseCount} offense</span>
                    </div>
                    <h3 className="font-semibold dark:text-white">{penalty.userName}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{penalty.reason}</p>
                    
                    <div className="flex gap-4 mt-3 text-sm">
                        <div>
                            <span className="text-gray-500">Points:</span>
                            <span className="ml-1 font-bold text-red-600">-{penalty.pointsDeducted}</span>
                        </div>
                        {penalty.banUntil && (
                            <div>
                                <span className="text-gray-500">Ban until:</span>
                                <span className="ml-1 font-medium">
                                    {new Date(penalty.banUntil).toLocaleDateString()}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={onReduce}
                        className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                        title="Reduce Penalty"
                    >
                        <TrendingDown className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onRemove}
                        className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                        title="Remove Penalty"
                    >
                        <XCircle className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

function AppealCard({ appeal, onRespond }) {
    return (
        <div className="border border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4">
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-yellow-500 text-white rounded-full text-xs font-bold">
                            APPEAL
                        </span>
                        <span className="text-sm text-gray-500">#{appeal.offenseCount} offense</span>
                    </div>
                    <h3 className="font-semibold dark:text-white">{appeal.userName}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        <span className="font-bold">Penalty:</span> {appeal.reason}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        <span className="font-bold">Appeal:</span> {appeal.appealReason}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                        Submitted: {new Date(appeal.appealedAt).toLocaleString()}
                    </p>
                </div>

                <button
                    onClick={onRespond}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
                >
                    Respond
                </button>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    const colors = {
        red: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
        orange: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
        purple: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
        yellow: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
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