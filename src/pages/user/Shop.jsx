import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
    ShoppingBag, 
    Zap, 
    Shield, 
    Sparkles,
    Clock,
    Award,
    ArrowLeft,
    CheckCircle,
    XCircle,
    Loader,
    Gem,
    Crown,
    Star,
    TrendingUp,
    Users,
    Gift,
    Rocket,
    History
} from 'lucide-react';
import shopApi from '../../api/shopApi';
import planApi from '../../api/planApi';
import { useWebSocket } from '../../context/WebSocketContext';
import { toast } from 'react-hot-toast';

export default function Shop() {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const { boostActive, setBoostActive, penaltyStatus, setPenaltyStatus } = useWebSocket();
    
    const [shopStatus, setShopStatus] = useState(null);
    const [activePlans, setActivePlans] = useState([]);
    const [selectedPlanId, setSelectedPlanId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [purchasing, setPurchasing] = useState(false);
    const [purchaseHistory, setPurchaseHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchShopData();
        fetchActivePlans();
        fetchPurchaseHistory();
    }, []);

    const fetchShopData = async () => {
        try {
            const response = await shopApi.getShopStatus();
            if (response.success) {
                setShopStatus(response.data);
            }
        } catch (error) {
            showMessage('error', 'Failed to load shop');
        } finally {
            setLoading(false);
        }
    };

    const fetchActivePlans = async () => {
        try {
            // You'll need to add this to your planApi
            const response = await planApi.getUserActivePlans();
            if (response.success) {
                setActivePlans(response.data);
                if (response.data.length > 0) {
                    setSelectedPlanId(response.data[0].id);
                }
            }
        } catch (error) {
            console.error('Failed to load plans:', error);
        }
    };

    const fetchPurchaseHistory = async () => {
        try {
            // You'll need to add this to your shopApi
            const response = await shopApi.getPurchaseHistory();
            if (response.success) {
                setPurchaseHistory(response.data);
            }
        } catch (error) {
            console.error('Failed to load history:', error);
        }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    const handlePurchase = async (action) => {
        if (!selectedPlanId && action !== 'points') {
            toast.error('Please select a plan first');
            return;
        }

        setPurchasing(true);
        try {
            let response;
            switch(action) {
                case 'boost':
                    response = await shopApi.purchaseBoost(selectedPlanId);
                    if (response.success) {
                        setBoostActive(true);
                        toast.success('🚀 Boost activated for 24 hours!');
                        fetchShopData();
                        fetchPurchaseHistory();
                    }
                    break;
                case 'tasks':
                    response = await shopApi.purchaseExtraTasks(selectedPlanId);
                    if (response.success) {
                        toast.success('📋 3 extra tasks added!');
                        fetchShopData();
                        fetchPurchaseHistory();
                    }
                    break;
                case 'penalty':
                    response = await shopApi.purchasePenaltyRemoval(selectedPlanId);
                    if (response.success) {
                        if (penaltyStatus) {
                            setPenaltyStatus({
                                ...penaltyStatus,
                                totalOffenses: Math.max(0, penaltyStatus.totalOffenses - 1),
                                totalExtraTasksRequired: Math.max(0, penaltyStatus.totalExtraTasksRequired - 2)
                            });
                        }
                        toast.success('🧹 Penalty removed!');
                        fetchShopData();
                        fetchPurchaseHistory();
                    }
                    break;
                case 'points':
                    toast.info('Buy points feature coming soon!');
                    break;
            }
        } catch (error) {
            toast.error(error.message || 'Purchase failed');
        } finally {
            setPurchasing(false);
        }
    };

    const getRankIcon = (rank) => {
        switch(rank) {
            case 'PLATINUM': return <Gem className="w-5 h-5" />;
            case 'GOLD': return <Crown className="w-5 h-5" />;
            case 'SILVER': return <Star className="w-5 h-5" />;
            default: return <Award className="w-5 h-5" />;
        }
    };

    const getRankColor = (rank) => {
        switch(rank) {
            case 'PLATINUM': return 'from-purple-400 to-purple-600';
            case 'GOLD': return 'from-yellow-400 to-yellow-600';
            case 'SILVER': return 'from-gray-300 to-gray-500';
            default: return 'from-amber-500 to-amber-700';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <ShoppingBag className="absolute top-5 left-1/2 transform -translate-x-1/2 w-6 h-6 text-purple-500" />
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
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                        <ShoppingBag className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold dark:text-white">Reward Shop</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Spend your hard-earned points on awesome perks!
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setShowHistory(!showHistory)}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                        title="Purchase History"
                    >
                        <History className="w-4 h-4" />
                        <span className="hidden sm:inline">History</span>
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

            {/* Points Display Card */}
            <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className={`bg-gradient-to-r ${getRankColor(user?.rank)} rounded-2xl p-6 text-white shadow-xl`}
            >
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-white/80 text-sm flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            Your Balance
                        </p>
                        <p className="text-4xl font-bold mt-1">{shopStatus?.currentPoints || 0}</p>
                        <div className="flex items-center gap-3 mt-2">
                            <p className="text-white/80 text-sm flex items-center gap-1">
                                <TrendingUp className="w-4 h-4" />
                                Streak: {user?.streak || 0} days
                            </p>
                            <p className="text-white/80 text-sm flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                Rank: {user?.rank || 'BRONZE'}
                            </p>
                        </div>
                    </div>
                    <div className="bg-white/20 p-4 rounded-xl backdrop-blur">
                        {getRankIcon(user?.rank)}
                    </div>
                </div>
            </motion.div>

            {/* Plan Selector */}
            {activePlans.length > 1 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-200 dark:border-gray-700">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Select Plan for Purchase
                    </label>
                    <select
                        value={selectedPlanId || ''}
                        onChange={(e) => setSelectedPlanId(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">Choose a plan...</option>
                        {activePlans.map(plan => (
                            <option key={plan.id} value={plan.id}>
                                {plan.planName} - {plan.guaranteedFollowers} followers
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* Message Display */}
            {message.text && (
                <div className={`p-4 rounded-lg flex items-center gap-3 ${
                    message.type === 'success' 
                        ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800'
                        : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800'
                }`}>
                    {message.type === 'success' ? 
                        <CheckCircle className="w-5 h-5" /> : 
                        <XCircle className="w-5 h-5" />
                    }
                    <span className="font-medium">{message.text}</span>
                </div>
            )}

            {/* Shop Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Priority Boost */}
                <ShopCard
                    icon={Zap}
                    title="Priority Boost"
                    description="Get 2x priority in the follow queue for 24 hours"
                    price={shopStatus?.boostCost}
                    points={shopStatus?.currentPoints}
                    canAfford={shopStatus?.canAffordBoost}
                    badge={boostActive ? 'ACTIVE' : null}
                    onPurchase={() => handlePurchase('boost')}
                    disabled={boostActive}
                    color="purple"
                />

                {/* Extra Tasks */}
                <ShopCard
                    icon={Sparkles}
                    title="Extra Tasks"
                    description="Get 3 additional tasks to earn more points"
                    price={shopStatus?.extraTasksCost}
                    points={shopStatus?.currentPoints}
                    canAfford={shopStatus?.canAffordExtraTasks}
                    onPurchase={() => handlePurchase('tasks')}
                    color="blue"
                />

                {/* Penalty Removal */}
                <ShopCard
                    icon={Shield}
                    title="Penalty Removal"
                    description="Remove one offense from your record"
                    price={shopStatus?.penaltyRemovalCost}
                    points={shopStatus?.currentPoints}
                    canAfford={shopStatus?.canAffordPenaltyRemoval}
                    requires={penaltyStatus?.totalOffenses > 0 ? null : 'No penalties to remove'}
                    onPurchase={() => handlePurchase('penalty')}
                    color="red"
                />

                {/* Buy Points (Coming Soon) */}
                <ShopCard
                    icon={Gem}
                    title="Buy Points"
                    description="Purchase points with real money"
                    price={100}
                    points={shopStatus?.currentPoints}
                    comingSoon
                    color="yellow"
                />

                {/* Rank Booster (Coming Soon) */}
                <ShopCard
                    icon={Crown}
                    title="Rank Booster"
                    description="Instant rank boost for 30 days"
                    price={2000}
                    points={shopStatus?.currentPoints}
                    comingSoon
                    color="amber"
                />

                {/* Mystery Box (Coming Soon) */}
                <ShopCard
                    icon={Gift}
                    title="Mystery Box"
                    description="Random rewards up to 1000 points"
                    price={500}
                    points={shopStatus?.currentPoints}
                    comingSoon
                    color="pink"
                />
            </div>

            {/* Active Boosts */}
            {shopStatus?.boostActive && (
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-4 text-white">
                    <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5" />
                        <div>
                            <p className="font-medium">Boost Active</p>
                            <p className="text-sm opacity-90">
                                {shopStatus.boostTimeRemaining} hours remaining
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Purchase History Modal */}
            {showHistory && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold dark:text-white">Purchase History</h3>
                            <button
                                onClick={() => setShowHistory(false)}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                            >
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        {purchaseHistory.length === 0 ? (
                            <div className="text-center py-8">
                                <History className="w-16 h-16 mx-auto mb-3 text-gray-400" />
                                <p className="text-gray-500 dark:text-gray-400">No purchase history yet</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {purchaseHistory.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                        <div>
                                            <p className="font-medium dark:text-white">{item.item}</p>
                                            <p className="text-xs text-gray-500">
                                                {new Date(item.date).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <span className="font-bold text-purple-600">-{item.cost} pts</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>
            )}

            {/* Info Card */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    💡 Earn more points by completing tasks, maintaining streaks, and daily logins!
                </p>
            </div>
        </motion.div>
    );
}

function ShopCard({ icon: Icon, title, description, price, points, canAfford, badge, requires, onPurchase, disabled, comingSoon, color }) {
    const colors = {
        purple: 'from-purple-500 to-pink-500',
        blue: 'from-blue-500 to-indigo-500',
        red: 'from-red-500 to-orange-500',
        yellow: 'from-yellow-500 to-amber-500',
        amber: 'from-amber-500 to-orange-500',
        pink: 'from-pink-500 to-rose-500'
    };

    return (
        <motion.div
            whileHover={!comingSoon ? { scale: 1.02 } : {}}
            className={`bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden border-2 ${
                comingSoon ? 'border-gray-200 dark:border-gray-700 opacity-75' :
                canAfford ? 'border-green-200 dark:border-green-900' : 'border-gray-200 dark:border-gray-700'
            }`}
        >
            {badge && (
                <div className="bg-green-500 text-white text-xs font-bold px-3 py-1 text-center">
                    {badge}
                </div>
            )}
            
            <div className="p-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${colors[color]} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-lg font-bold dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{description}</p>
                
                {requires && (
                    <p className="text-sm text-red-500 mb-3">{requires}</p>
                )}
                
                {!comingSoon && (
                    <div className="flex items-center justify-between mt-4">
                        <div>
                            <span className="text-2xl font-bold text-purple-600">{price}</span>
                            <span className="text-sm text-gray-500 ml-1">pts</span>
                        </div>
                        <button
                            onClick={onPurchase}
                            disabled={!canAfford || disabled || requires || purchasing}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                canAfford && !disabled && !requires
                                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            }`}
                        >
                            {disabled ? 'Active' : 'Purchase'}
                        </button>
                    </div>
                )}
                
                {comingSoon && (
                    <div className="mt-4 text-center text-sm text-gray-500">
                        Coming Soon ✨
                    </div>
                )}
            </div>
        </motion.div>
    );
}