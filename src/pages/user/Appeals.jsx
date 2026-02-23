import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
    Scale,
    ArrowLeft,
    Loader,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Clock,
    Send,
    MessageCircle,
    Shield,
    Ban,
    Calendar,
    Award
} from 'lucide-react';
import appealApi from '../../api/appealApi';
import penaltyApi from '../../api/penaltyApi';
import { toast } from 'react-hot-toast';

export default function Appeals() {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    
    const [penalties, setPenalties] = useState([]);
    const [appeals, setAppeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAppealModal, setShowAppealModal] = useState(false);
    const [selectedPenalty, setSelectedPenalty] = useState(null);
    const [appealReason, setAppealReason] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Get user's penalties
            const penaltiesRes = await penaltyApi.getUserPenalties();
            setPenalties(penaltiesRes.data || []);
            
            // Get user's appeals
            const appealsRes = await appealApi.getUserAppeals();
            setAppeals(appealsRes.data || []);
        } catch (error) {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitAppeal = async () => {
        if (!appealReason.trim()) {
            toast.error('Please provide a reason for your appeal');
            return;
        }

        setSubmitting(true);
        try {
            const response = await appealApi.submitAppeal(selectedPenalty.id, appealReason);
            if (response.success) {
                toast.success('Appeal submitted successfully!');
                setShowAppealModal(false);
                setSelectedPenalty(null);
                setAppealReason('');
                fetchData();
            }
        } catch (error) {
            toast.error(error.message || 'Failed to submit appeal');
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'PENDING':
                return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Pending
                </span>;
            case 'APPROVED':
                return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Approved
                </span>;
            case 'REJECTED':
                return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Rejected
                </span>;
            default:
                return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">{status}</span>;
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <Scale className="absolute top-5 left-1/2 transform -translate-x-1/2 w-6 h-6 text-purple-500" />
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6 p-4"
        >
            {/* Header */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Scale className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold dark:text-white">Appeals Center</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Challenge penalties and review your appeal status
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4 text-white">
                    <Ban className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{penalties.length}</p>
                    <p className="text-sm opacity-90">Total Penalties</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
                    <Clock className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{appeals.filter(a => a.status === 'PENDING').length}</p>
                    <p className="text-sm opacity-90">Pending Appeals</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
                    <CheckCircle className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{appeals.filter(a => a.status === 'APPROVED').length}</p>
                    <p className="text-sm opacity-90">Approved Appeals</p>
                </div>
            </div>

            {/* Your Penalties Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-bold mb-4 dark:text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    Your Penalties
                </h2>

                {penalties.length === 0 ? (
                    <div className="text-center py-8">
                        <Shield className="w-16 h-16 mx-auto mb-3 text-green-500" />
                        <p className="text-gray-500 dark:text-gray-400">You have no penalties. Great job! 🎉</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {penalties.map((penalty) => {
                            const hasAppeal = appeals.some(a => a.penaltyId === penalty.id);
                            
                            return (
                                <div key={penalty.id} className="border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 rounded-xl p-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                {getStatusBadge(penalty.status)}
                                                <span className="text-sm text-gray-500">
                                                    {new Date(penalty.appliedAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <h3 className="font-semibold dark:text-white mb-1">{penalty.reason}</h3>
                                            <div className="flex gap-4 text-sm">
                                                <span className="text-red-600 font-bold">-{penalty.pointsDeducted} points</span>
                                                {penalty.banUntil && (
                                                    <span className="text-gray-600">
                                                        Banned until: {new Date(penalty.banUntil).toLocaleDateString()}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {!hasAppeal && (
                                            <button
                                                onClick={() => {
                                                    setSelectedPenalty(penalty);
                                                    setShowAppealModal(true);
                                                }}
                                                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm flex items-center gap-2"
                                            >
                                                <Send className="w-4 h-4" />
                                                Appeal
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Your Appeals Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-bold mb-4 dark:text-white flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-purple-500" />
                    Your Appeals
                </h2>

                {appeals.length === 0 ? (
                    <div className="text-center py-8">
                        <Scale className="w-16 h-16 mx-auto mb-3 text-gray-400" />
                        <p className="text-gray-500 dark:text-gray-400">No appeals submitted yet</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {appeals.map((appeal) => (
                            <div key={appeal.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                                <div className="flex justify-between items-start mb-3">
                                    {getStatusBadge(appeal.status)}
                                    <span className="text-xs text-gray-400">
                                        {new Date(appeal.submittedAt).toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                                    <span className="font-bold">Reason:</span> {appeal.reason}
                                </p>
                                {appeal.response && (
                                    <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                        <p className="text-sm font-medium mb-1">Admin Response:</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{appeal.response}</p>
                                    </div>
                                )}
                                {appeal.status === 'PENDING' && (
                                    <button
                                        onClick={async () => {
                                            if (confirm('Cancel this appeal?')) {
                                                try {
                                                    await appealApi.cancelAppeal(appeal.id);
                                                    toast.success('Appeal cancelled');
                                                    fetchData();
                                                } catch (error) {
                                                    toast.error('Failed to cancel appeal');
                                                }
                                            }
                                        }}
                                        className="mt-3 text-sm text-red-600 hover:text-red-700"
                                    >
                                        Cancel Appeal
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Appeal Modal */}
            {showAppealModal && selectedPenalty && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"
                    >
                        <h3 className="text-xl font-bold mb-4 dark:text-white">Submit Appeal</h3>
                        
                        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                <span className="font-bold">Penalty:</span> {selectedPenalty.reason}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                <span className="font-bold">Points Lost:</span> -{selectedPenalty.pointsDeducted}
                            </p>
                            {selectedPenalty.banUntil && (
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    <span className="font-bold">Ban Until:</span> {new Date(selectedPenalty.banUntil).toLocaleDateString()}
                                </p>
                            )}
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                                Why should this penalty be removed?
                            </label>
                            <textarea
                                value={appealReason}
                                onChange={(e) => setAppealReason(e.target.value)}
                                rows="4"
                                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                placeholder="Explain why you think this penalty was unfair or should be reconsidered..."
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowAppealModal(false);
                                    setSelectedPenalty(null);
                                    setAppealReason('');
                                }}
                                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                                disabled={submitting}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmitAppeal}
                                disabled={submitting}
                                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {submitting ? (
                                    <Loader className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        Submit Appeal
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}