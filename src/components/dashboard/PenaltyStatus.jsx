import { motion } from 'framer-motion';
import { 
    AlertTriangle, 
    Clock, 
    Shield, 
    Ban, 
    Award,
    XCircle,
    CheckCircle,
    TrendingDown
} from 'lucide-react';

export default function PenaltyStatus({ penaltyStatus, onRemovePenalty }) {
    if (!penaltyStatus || penaltyStatus.totalOffenses === 0) {
        return (
            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 text-center">
                <Shield className="w-12 h-12 mx-auto mb-3 text-green-500" />
                <h3 className="text-lg font-bold dark:text-white mb-1">Clean Record</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    You have no active penalties. Keep up the good work!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Header with total offenses */}
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                        <span className="font-bold text-red-700 dark:text-red-300">
                            {penaltyStatus.totalOffenses} Offense(s) Recorded
                        </span>
                    </div>
                    <span className="text-sm text-red-600 dark:text-red-400">
                        {penaltyStatus.totalPointsLost} points lost
                    </span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
                <StatCard
                    icon={Ban}
                    label="Protection Lost"
                    value={`${penaltyStatus.totalProtectionDaysLost} days`}
                    color="red"
                />
                <StatCard
                    icon={TrendingDown}
                    label="Points Lost"
                    value={penaltyStatus.totalPointsLost}
                    color="orange"
                />
                <StatCard
                    icon={XCircle}
                    label="Extra Tasks"
                    value={penaltyStatus.totalExtraTasksRequired}
                    color="purple"
                />
                <StatCard
                    icon={Clock}
                    label="Current Ban"
                    value={penaltyStatus.currentlyBanned ? 'Active' : 'None'}
                    color={penaltyStatus.currentlyBanned ? 'red' : 'green'}
                />
            </div>

            {/* Active Ban Details */}
            {penaltyStatus.currentlyBanned && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-4 text-white"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Ban className="w-5 h-5" />
                        <h4 className="font-bold">Account Restricted</h4>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <p className="text-xs opacity-80">Ban Ends</p>
                            <p className="font-bold">
                                {new Date(penaltyStatus.banEndTime).toLocaleDateString()}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs opacity-80">Time Remaining</p>
                            <p className="font-bold">
                                {penaltyStatus.hoursRemainingInBan} hours
                            </p>
                        </div>
                    </div>

                    <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ 
                                width: `${100 - (penaltyStatus.hoursRemainingInBan / 
                                    (penaltyStatus.hoursRemainingInBan + 1) * 100)}%` 
                            }}
                            className="h-full bg-white rounded-full"
                        />
                    </div>
                </motion.div>
            )}

            {/* Penalty Reasons */}
            {penaltyStatus.penaltyReasons?.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
                    <h4 className="font-semibold mb-3 dark:text-white flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                        Penalty History
                    </h4>
                    <div className="space-y-2">
                        {penaltyStatus.penaltyReasons.map((reason, index) => (
                            <div key={index} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                <span className="text-red-500 mt-1">•</span>
                                <span>{reason}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            {penaltyStatus.totalOffenses > 0 && (
                <div className="flex gap-3 mt-4">
                    <button
                        onClick={() => onRemovePenalty?.()}
                        className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                    >
                        Remove Penalty (1000 pts)
                    </button>
                    <button
                        onClick={() => window.location.href = '/shop'}
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                    >
                        Go to Shop
                    </button>
                </div>
            )}
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    const colors = {
        red: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
        orange: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
        purple: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
        green: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
    };

    const textColors = {
        red: 'text-red-600 dark:text-red-400',
        orange: 'text-orange-600 dark:text-orange-400',
        purple: 'text-purple-600 dark:text-purple-400',
        green: 'text-green-600 dark:text-green-400'
    };

    return (
        <div className={`${colors[color]} border rounded-xl p-3`}>
            <div className="flex items-center gap-2 mb-1">
                <Icon className={`w-4 h-4 ${textColors[color]}`} />
                <span className={`text-xs ${textColors[color]}`}>{label}</span>
            </div>
            <p className="text-lg font-bold dark:text-white">{value}</p>
        </div>
    );
}