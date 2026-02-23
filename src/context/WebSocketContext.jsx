import { createContext, useContext, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import websocketService from '../services/websocketService';
import { toast } from 'react-hot-toast';

const WebSocketContext = createContext();

export const useWebSocket = () => {
    const context = useContext(WebSocketContext);
    if (!context) {
        throw new Error('useWebSocket must be used within WebSocketProvider');
    }
    return context;
};

export const WebSocketProvider = ({ children }) => {
    const dispatch = useDispatch();
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    
    // ========== EXISTING STATE ==========
    const [connected, setConnected] = useState(false);
    const [pendingCount, setPendingCount] = useState(0);
    const [userCount, setUserCount] = useState({ totalUsers: 1247, newToday: 12 });

    // ========== NEW STATE FOR PHASE 9 ==========
    const [penaltyStatus, setPenaltyStatus] = useState(null);
    const [followerProgress, setFollowerProgress] = useState({});
    const [boostActive, setBoostActive] = useState(false);
    const [deadlineWarnings, setDeadlineWarnings] = useState([]);
    const [milestones, setMilestones] = useState([]);
    const [planUpdates, setPlanUpdates] = useState({});

    // ========== DEFINE ALL HANDLERS FIRST ==========

    // ========== EXISTING HANDLERS ==========
    const handleNotification = (notification) => {
        toast(notification.message, {
            icon: notification.type === 'TASK_REVIEWED' 
                ? (notification.status === 'approved' ? '✅' : '❌')
                : notification.type === 'PENALTY_APPLIED' ? '⚠️' : '🔔',
            duration: 5000
        });
    };

    const handleModeratorNotification = (notification) => {
        toast(notification.message, {
            icon: '📸',
            duration: 5000
        });
        setPendingCount(prev => prev + 1);
    };

    const handlePendingCount = (data) => {
        setPendingCount(data.count);
    };

    const handleTaskProgress = (progress) => {
        console.log('Task progress updated:', progress);
        dispatch({ type: 'tasks/refresh' });
    };

    const handleLeaderboardUpdate = (update) => {
        console.log('Leaderboard updated:', update);
        dispatch({ type: 'leaderboard/refresh' });
    };

    const handleUserCountUpdate = (data) => {
        setUserCount({
            totalUsers: data.totalUsers,
            newToday: data.newToday
        });
    };

    // ========== NEW HANDLERS FOR PHASE 9 ==========

    /**
     * Handle penalty applied notification
     */
    const handlePenaltyApplied = (data) => {
        setPenaltyStatus(data);
        
        const toastMessage = data.bannedUntil 
            ? `⛔ ${data.message} Banned until ${new Date(data.bannedUntil).toLocaleString()}`
            : `⚠️ ${data.message}`;
        
        toast.error(toastMessage, {
            duration: 10000,
            icon: '⚠️'
        });
        
        dispatch({ type: 'dashboard/refresh' });
    };

    /**
     * Handle boost activated
     */
    const handleBoostActivated = (data) => {
        setBoostActive(true);
        
        toast.success(`🚀 ${data.message}`, {
            duration: 8000,
            icon: '🚀'
        });
        
        setTimeout(() => {
            setBoostActive(false);
            toast('Boost expired', { icon: '⏰' });
        }, data.duration * 60 * 60 * 1000);
    };

    /**
     * Handle points update
     */
    const handlePointsUpdate = (data) => {
        toast.success(`✨ ${data.message}`, {
            duration: 3000
        });
        dispatch({ type: 'user/updatePoints', payload: data.points });
    };

    /**
     * Handle follower progress update
     */
    const handleFollowerProgress = (data) => {
        setFollowerProgress(prev => ({
            ...prev,
            [data.planId]: data
        }));
        
        if (data.percentage >= 100) {
            toast.success(`🎉 Plan ${data.planId} completed!`, {
                duration: 5000
            });
        }
    };

    /**
     * Handle deadline warning
     */
    const handleDeadlineWarning = (data) => {
        setDeadlineWarnings(prev => [...prev, data]);
        
        toast.warning(`⚠️ ${data.message}`, {
            duration: 10000,
            icon: '⏰'
        });
        
        if (data.daysLeft <= 3) {
            console.log('URGENT: Deadline approaching!');
        }
    };

    /**
     * Handle milestone achieved
     */
    const handleMilestoneAchieved = (data) => {
        setMilestones(prev => [...prev, data]);
        
        toast.success(`🎯 ${data.message}`, {
            duration: 8000,
            icon: '🏆'
        });
    };

    /**
     * Handle plan expired
     */
    const handlePlanExpired = (data) => {
        setPlanUpdates(prev => ({
            ...prev,
            [data.planName]: { expired: true }
        }));
        
        toast.error(`⏰ ${data.message}`, {
            duration: 10000,
            icon: '⏰'
        });
        
        dispatch({ type: 'dashboard/refresh' });
    };

    /**
     * Handle plan fulfilled
     */
    const handlePlanFulfilled = (data) => {
        setPlanUpdates(prev => ({
            ...prev,
            [data.planName]: { fulfilled: true, followers: data.followers }
        }));
        
        toast.success(`🎉 ${data.message}`, {
            duration: 10000,
            icon: '🎉'
        });
        
        dispatch({ type: 'dashboard/refresh' });
    };

    /**
     * Handle replacement follower
     */
    const handleReplacementFollower = (data) => {
        toast.success(`🔄 ${data.message}`, {
            duration: 5000,
            icon: '🔄'
        });
        
        dispatch({ type: 'dashboard/refresh' });
    };

    /**
     * Handle dashboard refresh signal
     */
    const handleDashboardRefresh = () => {
        console.log('🔄 Refreshing dashboard data');
        dispatch({ type: 'dashboard/refresh' });
    };

    /**
     * Handle extra tasks added
     */
    const handleExtraTasksAdded = (data) => {
        toast.success(`📋 ${data.message}`, {
            duration: 5000
        });
        dispatch({ type: 'tasks/refresh' });
    };

    /**
     * Handle broadcast config updated (for admins)
     */
    const handleBroadcastConfigUpdated = (data) => {
        if (user?.role === 'ADMIN' || user?.role === 'MODERATOR') {
            toast.info(`⚙️ ${data.message}`, {
                duration: 5000
            });
        }
    };

    // ========== NOW USE THEM IN useEffect ==========
    useEffect(() => {
        if (isAuthenticated && user) {
            const token = localStorage.getItem('token');
            websocketService.connect(user.id, token);
            
            // ========== EXISTING HANDLERS ==========
            websocketService.registerHandler('notification', handleNotification);
            websocketService.registerHandler('moderatorNotification', handleModeratorNotification);
            websocketService.registerHandler('pendingCount', handlePendingCount);
            websocketService.registerHandler('taskProgress', handleTaskProgress);
            websocketService.registerHandler('leaderboard', handleLeaderboardUpdate);
            websocketService.registerHandler('userCount', handleUserCountUpdate);
            
            // ========== NEW HANDLERS FOR PHASE 9 ==========
            websocketService.registerHandler('penaltyApplied', handlePenaltyApplied);
            websocketService.registerHandler('boostActivated', handleBoostActivated);
            websocketService.registerHandler('pointsUpdate', handlePointsUpdate);
            websocketService.registerHandler('followerProgress', handleFollowerProgress);
            websocketService.registerHandler('deadlineWarning', handleDeadlineWarning);
            websocketService.registerHandler('milestoneAchieved', handleMilestoneAchieved);
            websocketService.registerHandler('planExpired', handlePlanExpired);
            websocketService.registerHandler('planFulfilled', handlePlanFulfilled);
            websocketService.registerHandler('replacementFollower', handleReplacementFollower);
            websocketService.registerHandler('dashboardRefresh', handleDashboardRefresh);
            websocketService.registerHandler('extraTasksAdded', handleExtraTasksAdded);
            websocketService.registerHandler('broadcastConfigUpdated', handleBroadcastConfigUpdated);

            setConnected(true);

            return () => {
                // ========== EXISTING CLEANUP ==========
                websocketService.removeHandler('notification');
                websocketService.removeHandler('moderatorNotification');
                websocketService.removeHandler('pendingCount');
                websocketService.removeHandler('taskProgress');
                websocketService.removeHandler('leaderboard');
                websocketService.removeHandler('userCount');
                
                // ========== NEW CLEANUP ==========
                websocketService.removeHandler('penaltyApplied');
                websocketService.removeHandler('boostActivated');
                websocketService.removeHandler('pointsUpdate');
                websocketService.removeHandler('followerProgress');
                websocketService.removeHandler('deadlineWarning');
                websocketService.removeHandler('milestoneAchieved');
                websocketService.removeHandler('planExpired');
                websocketService.removeHandler('planFulfilled');
                websocketService.removeHandler('replacementFollower');
                websocketService.removeHandler('dashboardRefresh');
                websocketService.removeHandler('extraTasksAdded');
                websocketService.removeHandler('broadcastConfigUpdated');
                
                websocketService.disconnect();
                setConnected(false);
            };
        }
    }, [isAuthenticated, user, dispatch]);

    // ========== CONTEXT VALUE ==========
    const value = {
        // EXISTING
        connected,
        pendingCount,
        setPendingCount,
        userCount,
        setUserCount,
        
        // NEW
        penaltyStatus,
        followerProgress,
        boostActive,
        deadlineWarnings,
        milestones,
        planUpdates,
        
        // NEW SETTERS
        setPenaltyStatus,
        setFollowerProgress,
        setBoostActive,
        setDeadlineWarnings,
        setMilestones,
        setPlanUpdates,
        
        // Helper methods
        clearDeadlineWarnings: () => setDeadlineWarnings([]),
        clearMilestones: () => setMilestones([]),
    };

    return (
        <WebSocketContext.Provider value={value}>
            {children}
        </WebSocketContext.Provider>
    );
};