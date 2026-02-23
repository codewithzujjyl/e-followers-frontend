import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, RefreshCw, Target } from 'lucide-react';

export default function FollowerProgress({ plan }) {
    const percentage = plan.fulfillmentPercentage || 0;
    const isUrgent = plan.daysUntilDelivery <= 7 && !plan.isFulfilled;
    const isOverdue = plan.daysUntilDelivery < 0 && !plan.isFulfilled;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold dark:text-white">{plan.planName}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {plan.followersReceived} / {plan.guaranteedFollowers} followers
                    </p>
                </div>
                {plan.isBoostActive && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-xs font-bold">
                        🚀 BOOSTED
                    </span>
                )}
            </div>

            {/* Progress Bar */}
            <div className="relative mb-4">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1 }}
                        className={`h-full rounded-full ${
                            isOverdue ? 'bg-red-500' :
                            isUrgent ? 'bg-orange-500' :
                            'bg-gradient-to-r from-blue-500 to-purple-500'
                        }`}
                    />
                </div>
                
                {/* Milestone Markers */}
                {[25, 50, 75, 100].map(milestone => (
                    <div
                        key={milestone}
                        className="absolute top-0 w-0.5 h-4 bg-white/30"
                        style={{ left: `${milestone}%` }}
                    />
                ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mb-4">
                <StatBox
                    icon={TrendingUp}
                    label="Received"
                    value={plan.followersReceived}
                    color="green"
                />
                <StatBox
                    icon={TrendingDown}
                    label="Lost"
                    value={plan.followersLost || 0}
                    color="red"
                />
                <StatBox
                    icon={RefreshCw}
                    label="Replaced"
                    value={plan.followersReplaced || 0}
                    color="blue"
                />
            </div>

            {/* Timeline Info */}
            <div className="space-y-2 text-sm">
                <TimelineRow
                    label="Delivery Deadline"
                    date={plan.deliveryDeadline}
                    daysLeft={plan.daysUntilDelivery}
                    isUrgent={isUrgent}
                />
                <TimelineRow
                    label="Protection Ends"
                    date={plan.protectionEnd}
                    daysLeft={plan.daysUntilProtectionEnd}
                />
            </div>

            {/* Penalty Warning */}
            {plan.offenseCount > 0 && (
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <p className="text-xs text-red-600 dark:text-red-400">
                        ⚠️ {plan.offenseCount} offense(s) • {plan.extraTasksRequired} extra tasks required
                        {plan.isBanned && ` • Banned for ${plan.hoursRemainingInBan}h`}
                    </p>
                </div>
            )}

            {/* Urgency Warning */}
            {isUrgent && !plan.isFulfilled && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg"
                >
                    <p className="text-xs text-orange-600 dark:text-orange-400 font-bold">
                        ⏰ {plan.daysUntilDelivery} days left to get {plan.remainingFollowers} followers!
                    </p>
                </motion.div>
            )}
        </div>
    );
}

function StatBox({ icon: Icon, label, value, color }) {
    const colors = {
        green: 'text-green-600 dark:text-green-400',
        red: 'text-red-600 dark:text-red-400',
        blue: 'text-blue-600 dark:text-blue-400'
    };

    return (
        <div className="text-center">
            <Icon className={`w-4 h-4 mx-auto mb-1 ${colors[color]}`} />
            <p className="text-lg font-bold dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        </div>
    );
}

function TimelineRow({ label, date, daysLeft, isUrgent }) {
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">{label}:</span>
            <div className="text-right">
                <span className="font-medium dark:text-white">{formattedDate}</span>
                <span className={`ml-2 text-xs ${
                    daysLeft < 0 ? 'text-red-500' :
                    isUrgent ? 'text-orange-500' :
                    'text-gray-500'
                }`}>
                    ({daysLeft < 0 ? 'Overdue' : `${daysLeft} days left`})
                </span>
            </div>
        </div>
    );
}