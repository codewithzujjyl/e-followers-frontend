import { motion } from 'framer-motion';
import { 
    Calendar, 
    CheckCircle, 
    XCircle, 
    RefreshCw, 
    AlertTriangle,
    Award,
    Gift,
    Clock
} from 'lucide-react';

export default function TimelineView({ events = [], onEventClick }) {
    if (!events || events.length === 0) {
        return (
            <div className="text-center py-12">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-500 dark:text-gray-400">No timeline events yet</p>
                <p className="text-sm text-gray-400 mt-1">Events will appear as you gain or lose followers</p>
            </div>
        );
    }

    const getEventIcon = (type) => {
        switch(type) {
            case 'GAIN':
                return <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />;
            case 'LOSS':
                return <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />;
            case 'REPLACEMENT':
                return <RefreshCw className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
            case 'DEADLINE':
                return <AlertTriangle className="w-4 h-4 text-orange-600 dark:text-orange-400" />;
            case 'PURCHASE':
                return <Gift className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
            case 'MILESTONE':
                return <Award className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />;
            default:
                return <Clock className="w-4 h-4 text-gray-600 dark:text-gray-400" />;
        }
    };

    const getEventColor = (type) => {
        switch(type) {
            case 'GAIN': return 'border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-900/20';
            case 'LOSS': return 'border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20';
            case 'REPLACEMENT': return 'border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/20';
            case 'DEADLINE': return 'border-orange-200 dark:border-orange-900 bg-orange-50 dark:bg-orange-900/20';
            case 'PURCHASE': return 'border-purple-200 dark:border-purple-900 bg-purple-50 dark:bg-purple-900/20';
            case 'MILESTONE': return 'border-yellow-200 dark:border-yellow-900 bg-yellow-50 dark:bg-yellow-900/20';
            default: return 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900';
        }
    };

    return (
        <div className="space-y-3">
            {events.map((event, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onEventClick?.(event)}
                    className={`p-4 rounded-xl border cursor-pointer hover:shadow-md transition-all ${getEventColor(event.type)}`}
                >
                    <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className="flex-shrink-0 mt-1">
                            {getEventIcon(event.type)}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-medium dark:text-white">
                                        {event.description}
                                    </p>
                                    {event.planName && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                            {event.planName}
                                        </p>
                                    )}
                                </div>
                                {event.runningTotal > 0 && (
                                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                                        {event.runningTotal}
                                    </span>
                                )}
                            </div>
                            
                            {/* Time */}
                            <p className="text-xs text-gray-400 mt-2">
                                {new Date(event.date).toLocaleDateString()} at{' '}
                                {new Date(event.date).toLocaleTimeString()}
                            </p>

                            {/* Additional metadata if available */}
                            {event.count && (
                                <p className="text-xs text-gray-500 mt-1">
                                    Count: {event.count}
                                </p>
                            )}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}