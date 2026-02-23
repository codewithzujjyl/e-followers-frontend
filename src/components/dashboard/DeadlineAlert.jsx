import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Clock, X, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DeadlineAlert({ warnings, onDismiss, onView }) {
    const navigate = useNavigate();

    if (!warnings || warnings.length === 0) return null;

    const getUrgencyColor = (daysLeft) => {
        if (daysLeft <= 3) return 'bg-red-600';
        if (daysLeft <= 7) return 'bg-orange-500';
        return 'bg-yellow-500';
    };

    const getUrgencyText = (daysLeft) => {
        if (daysLeft <= 3) return 'CRITICAL';
        if (daysLeft <= 7) return 'URGENT';
        return 'WARNING';
    };

    return (
        <div className="space-y-3">
            <AnimatePresence>
                {warnings.map((warning, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className={`rounded-xl shadow-lg overflow-hidden ${getUrgencyColor(warning.daysLeft)}`}
                    >
                        <div className="p-4 text-white">
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                    <div className="bg-white/20 p-2 rounded-lg">
                                        {warning.daysLeft <= 3 ? (
                                            <AlertTriangle className="w-5 h-5" />
                                        ) : (
                                            <Clock className="w-5 h-5" />
                                        )}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-bold bg-white/30 px-2 py-0.5 rounded-full">
                                                {getUrgencyText(warning.daysLeft)}
                                            </span>
                                            <span className="text-sm opacity-90">
                                                {warning.planName}
                                            </span>
                                        </div>
                                        <h4 className="font-bold text-lg mb-1">
                                            {warning.daysLeft} Days Left
                                        </h4>
                                        <p className="text-sm opacity-90 mb-2">
                                            {warning.remainingFollowers} followers still needed
                                        </p>
                                        <div className="flex items-center gap-4 text-xs">
                                            <span>Progress: {warning.progress || 0}%</span>
                                            <span>Daily need: {Math.ceil(warning.remainingFollowers / warning.daysLeft)}/day</span>
                                        </div>
                                        
                                        {/* Progress bar */}
                                        <div className="mt-3 h-1.5 bg-white/30 rounded-full overflow-hidden w-full max-w-xs">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${warning.progress || 0}%` }}
                                                className="h-full bg-white rounded-full"
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => onView?.(warning.planId)}
                                        className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                                        title="View Plan"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => onDismiss?.(index)}
                                        className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                                        title="Dismiss"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Action buttons */}
                            <div className="mt-4 flex gap-2">
                                <button
                                    onClick={() => navigate('/follow-tasks')}
                                    className="px-3 py-1.5 bg-white text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                                >
                                    Complete Tasks
                                </button>
                                <button
                                    onClick={() => onView?.(warning.planId)}
                                    className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}