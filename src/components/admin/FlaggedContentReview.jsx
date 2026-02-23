import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Flag,
    Users,
    FileText,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Eye,
    Ban,
    Shield,
    UserX,
    Clock,
    Search,
    Filter,
    ArrowLeft,
    Loader,
    MessageCircle,
    ThumbsUp,
    ThumbsDown,
    AlertOctagon
} from 'lucide-react';
import flaggedApi from '../../api/flaggedApi';
import { toast } from 'react-hot-toast';

export default function FlaggedContentReview({ onBack }) {
    const [activeTab, setActiveTab] = useState('users');
    const [flaggedUsers, setFlaggedUsers] = useState([]);
    const [flaggedTasks, setFlaggedTasks] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [reviewAction, setReviewAction] = useState('warn');
    const [reviewReason, setReviewReason] = useState('');

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'users') {
                const users = await flaggedApi.getFlaggedUsers();
                setFlaggedUsers(users);
            } else if (activeTab === 'tasks') {
                const tasks = await flaggedApi.getFlaggedTasks();
                setFlaggedTasks(tasks);
            } else if (activeTab === 'stats') {
                const statsData = await flaggedApi.getFraudStats();
                setStats(statsData);
            }
        } catch (error) {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async () => {
        if (!reviewReason.trim()) {
            toast.error('Please provide a reason');
            return;
        }

        try {
            if (activeTab === 'users') {
                await flaggedApi.reviewUser(selectedItem.id, reviewAction, reviewReason);
                toast.success(`User ${reviewAction === 'warn' ? 'warned' : 'suspended'}`);
            } else {
                await flaggedApi.reviewTask(selectedItem.id, reviewAction, reviewReason);
                toast.success(`Task ${reviewAction === 'approve' ? 'approved' : 'rejected'}`);
            }
            
            setShowReviewModal(false);
            setSelectedItem(null);
            setReviewReason('');
            fetchData();
        } catch (error) {
            toast.error(error.message || 'Failed to process review');
        }
    };

    const handleClearFlag = async (userId) => {
        if (!confirm('Are you sure you want to clear this flag?')) return;
        
        try {
            await flaggedApi.clearUserFlag(userId);
            toast.success('Flag cleared successfully');
            fetchData();
        } catch (error) {
            toast.error('Failed to clear flag');
        }
    };

    const filteredUsers = flaggedUsers.filter(user => 
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.flagReason?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredTasks = flaggedTasks.filter(task => 
        task.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.taskName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.flagReason?.toLowerCase().includes(searchTerm.toLowerCase())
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
                    <Flag className="w-6 h-6 text-red-500" />
                    <h2 className="text-xl font-bold dark:text-white">Flagged Content Review</h2>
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
                    active={activeTab === 'users'} 
                    onClick={() => setActiveTab('users')}
                    icon={Users}
                    label="Flagged Users"
                    count={flaggedUsers.length}
                />
                <TabButton 
                    active={activeTab === 'tasks'} 
                    onClick={() => setActiveTab('tasks')}
                    icon={FileText}
                    label="Flagged Tasks"
                    count={flaggedTasks.length}
                />
                <TabButton 
                    active={activeTab === 'stats'} 
                    onClick={() => setActiveTab('stats')}
                    icon={AlertOctagon}
                    label="Statistics"
                />
            </div>

            {/* Search */}
            {(activeTab === 'users' || activeTab === 'tasks') && (
                <div className="mb-6 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder={`Search ${activeTab}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                    />
                </div>
            )}

            {/* Flagged Users Tab */}
            {activeTab === 'users' && (
                <div className="space-y-4">
                    {filteredUsers.length === 0 ? (
                        <div className="text-center py-12">
                            <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                            <h3 className="text-lg font-semibold dark:text-white mb-2">No Flagged Users</h3>
                            <p className="text-gray-500 dark:text-gray-400">All users are behaving well!</p>
                        </div>
                    ) : (
                        filteredUsers.map((user) => (
                            <FlaggedUserCard
                                key={user.id}
                                user={user}
                                onReview={() => {
                                    setSelectedItem(user);
                                    setShowReviewModal(true);
                                }}
                                onClear={() => handleClearFlag(user.id)}
                            />
                        ))
                    )}
                </div>
            )}

            {/* Flagged Tasks Tab */}
            {activeTab === 'tasks' && (
                <div className="space-y-4">
                    {filteredTasks.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                            <h3 className="text-lg font-semibold dark:text-white mb-2">No Flagged Tasks</h3>
                            <p className="text-gray-500 dark:text-gray-400">All submissions look clean!</p>
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <FlaggedTaskCard
                                key={task.id}
                                task={task}
                                onReview={() => {
                                    setSelectedItem(task);
                                    setShowReviewModal(true);
                                }}
                            />
                        ))
                    )}
                </div>
            )}

            {/* Statistics Tab */}
            {activeTab === 'stats' && stats && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <StatCard
                            icon={Users}
                            label="Flagged Users"
                            value={stats.flaggedUsers || 0}
                            color="red"
                        />
                        <StatCard
                            icon={FileText}
                            label="Flagged Tasks"
                            value={stats.flaggedTasks || 0}
                            color="orange"
                        />
                        <StatCard
                            icon={AlertTriangle}
                            label="Pending Reviews"
                            value={stats.pendingReviews || 0}
                            color="yellow"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
                            <h4 className="font-semibold mb-3 dark:text-white">Review Outcomes</h4>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span>Warnings Issued:</span>
                                    <span className="font-bold text-yellow-600">{stats.warnings || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Suspensions:</span>
                                    <span className="font-bold text-red-600">{stats.suspensions || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Cleared:</span>
                                    <span className="font-bold text-green-600">{stats.cleared || 0}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
                            <h4 className="font-semibold mb-3 dark:text-white">Common Reasons</h4>
                            <div className="space-y-2">
                                {stats.commonReasons?.map((reason, idx) => (
                                    <div key={idx} className="flex justify-between">
                                        <span>{reason.reason}</span>
                                        <span className="font-bold">{reason.count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Review Modal */}
            {showReviewModal && selectedItem && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"
                    >
                        <h3 className="text-xl font-bold mb-4 dark:text-white">
                            Review {activeTab === 'users' ? 'User' : 'Task'}
                        </h3>
                        
                        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                <span className="font-bold">Reason:</span> {selectedItem.flagReason}
                            </p>
                            {activeTab === 'users' ? (
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    <span className="font-bold">User:</span> {selectedItem.name} ({selectedItem.email})
                                </p>
                            ) : (
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    <span className="font-bold">Task:</span> {selectedItem.taskName} by {selectedItem.userName}
                                </p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                                Action
                            </label>
                            <select
                                value={reviewAction}
                                onChange={(e) => setReviewAction(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                            >
                                {activeTab === 'users' ? (
                                    <>
                                        <option value="warn">⚠️ Issue Warning</option>
                                        <option value="suspend">⛔ Suspend User</option>
                                        <option value="ban">🔨 Ban User</option>
                                    </>
                                ) : (
                                    <>
                                        <option value="approve">✅ Approve Task</option>
                                        <option value="reject">❌ Reject Task</option>
                                        <option value="penalize">⚠️ Penalize User</option>
                                    </>
                                )}
                            </select>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                                Reason for Decision
                            </label>
                            <textarea
                                value={reviewReason}
                                onChange={(e) => setReviewReason(e.target.value)}
                                rows="3"
                                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                placeholder="Explain your decision..."
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowReviewModal(false);
                                    setSelectedItem(null);
                                    setReviewReason('');
                                }}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleReview}
                                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
                            >
                                Submit Review
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}

// Helper Components
function TabButton({ active, onClick, icon: Icon, label, count }) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 pb-2 px-4 font-medium transition-colors relative ${
                active ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
        >
            <Icon className="w-4 h-4" />
            {label}
            {count !== undefined && (
                <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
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

function FlaggedUserCard({ user, onReview, onClear }) {
    return (
        <div className="border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 rounded-xl p-4">
            <div className="flex justify-between items-start">
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                        {user.name?.charAt(0)}
                    </div>
                    <div>
                        <h3 className="font-semibold dark:text-white">{user.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="px-2 py-1 bg-red-500 text-white rounded-full text-xs">
                                FLAGGED
                            </span>
                            <span className="text-xs text-gray-500">
                                {new Date(user.flaggedAt).toLocaleDateString()}
                            </span>
                        </div>
                        <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                            <span className="font-bold">Reason:</span> {user.flagReason}
                        </p>
                    </div>
                </div>
                
                <div className="flex gap-2">
                    <button
                        onClick={onReview}
                        className="p-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg"
                        title="Review"
                    >
                        <Eye className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onClear}
                        className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
                        title="Clear Flag"
                    >
                        <CheckCircle className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

function FlaggedTaskCard({ task, onReview }) {
    return (
        <div className="border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4">
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-orange-500 text-white rounded-full text-xs">
                            FLAGGED
                        </span>
                        <span className="text-xs text-gray-500">
                            {new Date(task.flaggedAt).toLocaleDateString()}
                        </span>
                    </div>
                    
                    <h3 className="font-semibold dark:text-white">{task.taskName}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Submitted by: {task.userName}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
                        <div>
                            <span className="text-gray-500">Platform:</span>
                            <span className="ml-1 font-medium">{task.platform}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Attempts:</span>
                            <span className="ml-1 font-medium">{task.attempts}</span>
                        </div>
                    </div>
                    
                    <p className="text-sm text-orange-600 dark:text-orange-400 mt-2">
                        <span className="font-bold">Flag Reason:</span> {task.flagReason}
                    </p>

                    {task.screenshot && (
                        <div className="mt-3">
                            <img
                                src={task.screenshot}
                                alt="Task submission"
                                className="w-32 h-32 object-cover rounded-lg border-2 border-orange-200"
                            />
                        </div>
                    )}
                </div>
                
                <button
                    onClick={onReview}
                    className="p-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg"
                    title="Review"
                >
                    <Eye className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    const colors = {
        red: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
        orange: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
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