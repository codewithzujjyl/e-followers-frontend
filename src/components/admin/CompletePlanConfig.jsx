import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Save, 
    ArrowLeft,
    Clock,
    Shield,
    Target,
    Award,
    ShoppingBag,
    AlertTriangle,
    Plus,
    Trash2,
    Loader,
    CheckCircle,
    XCircle,
    Sparkles,
    Crown,
    Zap,
    TrendingUp,
    Users,
    Globe,
    Star,
    Gem,
    Flame,
    Rocket,
    Ban,
    Eye,
    EyeOff
} from 'lucide-react';
import planApi from '../../api/planApi';

// 🔴 SUBTLE, PROFESSIONAL GRADIENTS - Not eye-catching bright
const tabGradients = {
    basic: 'from-slate-600 to-slate-700',
    timeline: 'from-emerald-600 to-teal-700',
    penalty: 'from-rose-600 to-red-700',
    priority: 'from-indigo-600 to-purple-700',
    urgency: 'from-amber-600 to-orange-700',
    ranks: 'from-cyan-600 to-blue-700',
    platform: 'from-fuchsia-600 to-purple-700',
    shop: 'from-violet-600 to-indigo-700'
};

// 🔴 CLEAN CARD STYLES - White/dark backgrounds with simple borders
const cardBg = 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm';

export default function CompletePlanConfig({ plan, onBack, onSave }) {
    const [formData, setFormData] = useState({
        // Basic Info
        name: '',
        description: '',
        amount: '',
        icon: '🚀',
        color: 'blue',
        popular: false,
        active: true,
        
        // 📅 TIMELINE CONFIG
        deliveryDays: 45,
        protectionDays: 180,
        guaranteedFollowers: 1000,
        tasksRequired: 5,
        
        // ⚖️ PENALTY CONFIG - Fixed structure
        penalties: {
            offense1: {
                banDays: 1,
                protectionLossDays: 15,
                pointLoss: 50,
                extraTasks: 2,
                message: 'First offense - warning'
            },
            offense2: {
                banDays: 3,
                protectionLossDays: 30,
                pointLoss: 200,
                extraTasks: 3,
                message: 'Second offense - 3 day ban'
            },
            offense3: {
                banDays: 7,
                protectionLossDays: 60,
                pointLoss: 500,
                extraTasks: 5,
                message: 'Third offense - 7 day ban'
            }
        },
        
        // 🎯 PRIORITY WEIGHTS
        priorityWeights: {
            timelineUrgency: 30,
            deficitRatio: 20,
            platformMatch: 15,
            rankBonus: 15,
            fairnessFactor: 10,
            rewardBoost: 10
        },
        
        // ⏰ URGENCY LEVELS
        urgencyLevels: [
            { days: 3, score: 100, label: 'CRITICAL' },
            { days: 7, score: 90, label: 'URGENT' },
            { days: 15, score: 75, label: 'HIGH' },
            { days: 30, score: 50, label: 'MEDIUM' },
            { days: 999, score: 30, label: 'LOW' }
        ],
        
        // 👑 RANK MULTIPLIERS
        rankMultipliers: {
            PLATINUM: 1.5,
            GOLD: 1.3,
            SILVER: 1.1,
            BRONZE: 1.0
        },
        
        // 🎯 PLATFORM MATCH
        platformMatch: {
            perfectMatch: 100,
            partialMatch: 60,
            noMatch: 20
        },
        
        // 💰 REWARD SHOP
        rewardShop: {
            boostCost: 500,
            boostDuration: 24,
            extraTasksCost: 300,
            penaltyRemovalCost: 1000
        },
        
        // Original fields (for compatibility)
        features: [],
        validityDays: 30,
        rankMultiplier: 1.0
    });

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [activeTab, setActiveTab] = useState('basic');
    const [featureInput, setFeatureInput] = useState('');

    // 🔴 FIXED: Load existing plan data properly
    useEffect(() => {
        if (plan) {
            setFormData({
                // Basic Info
                name: plan.name || '',
                description: plan.description || '',
                amount: plan.amount || '',
                icon: plan.icon || '🚀',
                color: plan.color || 'blue',
                popular: plan.popular || false,
                active: plan.active !== false,
                
                // Timeline
                deliveryDays: plan.deliveryDays || 45,
                protectionDays: plan.protectionDays || 180,
                guaranteedFollowers: plan.guaranteedFollowers || 1000,
                tasksRequired: plan.tasksRequired || 5,
                
                // Penalties - MERGE with defaults
                penalties: {
                    offense1: {
                        banDays: plan.penalties?.offense1?.banDays ?? 1,
                        protectionLossDays: plan.penalties?.offense1?.protectionLossDays ?? 15,
                        pointLoss: plan.penalties?.offense1?.pointLoss ?? 50,
                        extraTasks: plan.penalties?.offense1?.extraTasks ?? 2,
                        message: plan.penalties?.offense1?.message || 'First offense - warning'
                    },
                    offense2: {
                        banDays: plan.penalties?.offense2?.banDays ?? 3,
                        protectionLossDays: plan.penalties?.offense2?.protectionLossDays ?? 30,
                        pointLoss: plan.penalties?.offense2?.pointLoss ?? 200,
                        extraTasks: plan.penalties?.offense2?.extraTasks ?? 3,
                        message: plan.penalties?.offense2?.message || 'Second offense - 3 day ban'
                    },
                    offense3: {
                        banDays: plan.penalties?.offense3?.banDays ?? 7,
                        protectionLossDays: plan.penalties?.offense3?.protectionLossDays ?? 60,
                        pointLoss: plan.penalties?.offense3?.pointLoss ?? 500,
                        extraTasks: plan.penalties?.offense3?.extraTasks ?? 5,
                        message: plan.penalties?.offense3?.message || 'Third offense - 7 day ban'
                    }
                },
                
                // Priority Weights
                priorityWeights: plan.priorityWeights || {
                    timelineUrgency: 30,
                    deficitRatio: 20,
                    platformMatch: 15,
                    rankBonus: 15,
                    fairnessFactor: 10,
                    rewardBoost: 10
                },
                
                // Urgency Levels
                urgencyLevels: plan.urgencyLevels || [
                    { days: 3, score: 100, label: 'CRITICAL' },
                    { days: 7, score: 90, label: 'URGENT' },
                    { days: 15, score: 75, label: 'HIGH' },
                    { days: 30, score: 50, label: 'MEDIUM' },
                    { days: 999, score: 30, label: 'LOW' }
                ],
                
                // Rank Multipliers
                rankMultipliers: plan.rankMultipliers || {
                    PLATINUM: 1.5,
                    GOLD: 1.3,
                    SILVER: 1.1,
                    BRONZE: 1.0
                },
                
                // Platform Match
                platformMatch: plan.platformMatch || {
                    perfectMatch: 100,
                    partialMatch: 60,
                    noMatch: 20
                },
                
                // Reward Shop
                rewardShop: plan.rewardShop || {
                    boostCost: 500,
                    boostDuration: 24,
                    extraTasksCost: 300,
                    penaltyRemovalCost: 1000
                },
                
                // Original fields
                features: plan.features || [],
                validityDays: plan.validityDays || 30,
                rankMultiplier: plan.rankMultiplier || 1.0
            });
        }
    }, [plan]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleNestedChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    // 🔴 FIXED: Penalty change handler with proper number parsing
    const handleOffenseChange = (offense, field, value) => {
        setFormData(prev => ({
            ...prev,
            penalties: {
                ...prev.penalties,
                [offense]: {
                    ...prev.penalties[offense],
                    [field]: field === 'message' ? value : parseInt(value) || 0
                }
            }
        }));
    };

    const handleWeightChange = (field, value) => {
        const newWeights = {
            ...formData.priorityWeights,
            [field]: parseInt(value) || 0
        };
        
        const total = Object.values(newWeights).reduce((a, b) => a + b, 0);
        if (total !== 100 && total > 0) {
            const lastKey = Object.keys(newWeights).reverse().find(k => newWeights[k] > 0);
            if (lastKey && lastKey !== field) {
                newWeights[lastKey] += (100 - total);
            }
        }
        
        setFormData(prev => ({
            ...prev,
            priorityWeights: newWeights
        }));
    };

    const handleUrgencyChange = (index, field, value) => {
        const newLevels = [...formData.urgencyLevels];
        newLevels[index][field] = field === 'days' || field === 'score' ? parseInt(value) || 0 : value;
        setFormData(prev => ({ ...prev, urgencyLevels: newLevels }));
    };

    const addUrgencyLevel = () => {
        setFormData(prev => ({
            ...prev,
            urgencyLevels: [
                ...prev.urgencyLevels,
                { days: 1, score: 100, label: 'NEW' }
            ]
        }));
    };

    const removeUrgencyLevel = (index) => {
        setFormData(prev => ({
            ...prev,
            urgencyLevels: prev.urgencyLevels.filter((_, i) => i !== index)
        }));
    };

    // Feature handlers
    const handleAddFeature = () => {
        if (featureInput.trim()) {
            setFormData(prev => ({
                ...prev,
                features: [...prev.features, featureInput.trim()]
            }));
            setFeatureInput('');
        }
    };

    const handleRemoveFeature = (index) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.filter((_, i) => i !== index)
        }));
    };

    // 🔴 FIXED: Submit handler with proper data structure
    const handleSubmit = async () => {
        setSaving(true);
        try {
            // Prepare data for API
            const submitData = {
                ...formData,
                amount: parseFloat(formData.amount),
                // Ensure penalties structure is correct
                penalties: {
                    offense1: {
                        banDays: parseInt(formData.penalties.offense1.banDays),
                        protectionLossDays: parseInt(formData.penalties.offense1.protectionLossDays),
                        pointLoss: parseInt(formData.penalties.offense1.pointLoss),
                        extraTasks: parseInt(formData.penalties.offense1.extraTasks),
                        message: formData.penalties.offense1.message
                    },
                    offense2: {
                        banDays: parseInt(formData.penalties.offense2.banDays),
                        protectionLossDays: parseInt(formData.penalties.offense2.protectionLossDays),
                        pointLoss: parseInt(formData.penalties.offense2.pointLoss),
                        extraTasks: parseInt(formData.penalties.offense2.extraTasks),
                        message: formData.penalties.offense2.message
                    },
                    offense3: {
                        banDays: parseInt(formData.penalties.offense3.banDays),
                        protectionLossDays: parseInt(formData.penalties.offense3.protectionLossDays),
                        pointLoss: parseInt(formData.penalties.offense3.pointLoss),
                        extraTasks: parseInt(formData.penalties.offense3.extraTasks),
                        message: formData.penalties.offense3.message
                    }
                }
            };

            if (plan?.id) {
                await planApi.updatePlan(plan.id, submitData);
                showMessage('success', '✨ Plan updated successfully!');
            } else {
                await planApi.createPlan(submitData);
                showMessage('success', '🎉 Plan created successfully!');
            }
            
            setTimeout(() => onSave?.(), 1500);
        } catch (error) {
            showMessage('error', error.message || 'Failed to save plan');
        } finally {
            setSaving(false);
        }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    const weightTotal = Object.values(formData.priorityWeights).reduce((a, b) => a + b, 0);

    const tabs = [
        { id: 'basic', label: 'Basic', icon: Sparkles, gradient: tabGradients.basic },
        { id: 'timeline', label: 'Timeline', icon: Clock, gradient: tabGradients.timeline },
        { id: 'penalty', label: 'Penalties', icon: Shield, gradient: tabGradients.penalty },
        { id: 'priority', label: 'Priority', icon: Target, gradient: tabGradients.priority },
        { id: 'urgency', label: 'Urgency', icon: Flame, gradient: tabGradients.urgency },
        { id: 'ranks', label: 'Ranks', icon: Crown, gradient: tabGradients.ranks },
        { id: 'platform', label: 'Platform', icon: Globe, gradient: tabGradients.platform },
        { id: 'shop', label: 'Shop', icon: ShoppingBag, gradient: tabGradients.shop }
    ];

    const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 dark:bg-gray-900 rounded-3xl shadow-xl p-8 max-w-7xl mx-auto"
        >
            {/* Header - Subtle gradient */}
            <div className="relative mb-8">
                <div className={`absolute inset-0 bg-gradient-to-r ${currentTab.gradient} rounded-2xl opacity-10`}></div>
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                                {plan ? <Sparkles className="w-8 h-8" /> : <Rocket className="w-8 h-8" />}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {plan ? `Editing: ${plan.name}` : 'Create New Plan'}
                                </h2>
                                <p className="text-gray-500 dark:text-gray-400 mt-1">
                                    {tabs.find(t => t.id === activeTab)?.label} Configuration
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSubmit}
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50"
                            >
                                {saving ? (
                                    <Loader className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Save className="w-5 h-5" />
                                )}
                                {saving ? 'Saving...' : 'Save Plan'}
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={onBack}
                                className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-all"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                Back
                            </motion.button>
                        </div>
                    </div>

                    {/* Status Badges */}
                    <div className="flex gap-3 mt-4">
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            formData.active 
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                                : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                        }`}>
                            {formData.active ? 'Active' : 'Inactive'}
                        </div>
                        {formData.popular && (
                            <div className="px-3 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-xs font-medium flex items-center gap-1">
                                <Star className="w-3 h-3" /> Popular
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Message Display */}
            <AnimatePresence>
                {message.text && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                            message.type === 'success' 
                                ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800'
                                : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800'
                        }`}
                    >
                        {message.type === 'success' ? 
                            <CheckCircle className="w-5 h-5" /> : 
                            <XCircle className="w-5 h-5" />
                        }
                        <span className="font-medium">{message.text}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tabs - Subtle design */}
            <div className="flex flex-wrap gap-2 mb-8 p-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <motion.button
                            key={tab.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                                isActive
                                    ? `bg-gradient-to-r ${tab.gradient} text-white shadow-md`
                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </motion.button>
                    );
                })}
            </div>

            {/* Tab Content - Clean cards */}
            <div className="space-y-6">
                {/* BASIC INFO TAB */}
                {activeTab === 'basic' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-2 gap-6">
                            <div className={cardBg + " p-6"}>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Plan Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                    placeholder="e.g., Premium Growth"
                                    required
                                />
                            </div>
                            <div className={cardBg + " p-6"}>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Price (Rs.) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                    placeholder="10000"
                                    required
                                />
                            </div>
                            <div className="col-span-2">
                                <div className={cardBg + " p-6"}>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                        placeholder="Describe your plan..."
                                    />
                                </div>
                            </div>
                            <div className={cardBg + " p-6"}>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Icon
                                </label>
                                <input
                                    type="text"
                                    name="icon"
                                    value={formData.icon}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                    placeholder="🚀"
                                />
                            </div>
                            <div className={cardBg + " p-6"}>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Theme Color
                                </label>
                                <select
                                    name="color"
                                    value={formData.color}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                >
                                    <option value="blue">Blue</option>
                                    <option value="green">Green</option>
                                    <option value="purple">Purple</option>
                                    <option value="orange">Orange</option>
                                    <option value="red">Red</option>
                                    <option value="yellow">Yellow</option>
                                    <option value="pink">Pink</option>
                                    <option value="indigo">Indigo</option>
                                </select>
                            </div>
                            <div className="col-span-2">
                                <div className={cardBg + " p-6"}>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Features
                                    </label>
                                    <div className="flex gap-2 mb-2">
                                        <input
                                            type="text"
                                            value={featureInput}
                                            onChange={(e) => setFeatureInput(e.target.value)}
                                            placeholder="Add a feature..."
                                            className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddFeature}
                                            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                                        >
                                            Add
                                        </button>
                                    </div>
                                    <div className="space-y-2 max-h-40 overflow-y-auto">
                                        {formData.features.map((feature, index) => (
                                            <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-900 rounded-lg">
                                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                <span className="flex-1 text-sm dark:text-white">{feature}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveFeature(index)}
                                                    className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="col-span-2">
                                <div className={cardBg + " p-6 flex items-center gap-6"}>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="popular"
                                            checked={formData.popular}
                                            onChange={handleChange}
                                            className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                                        />
                                        <span className="text-sm font-medium dark:text-white">Mark as Popular</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="active"
                                            checked={formData.active}
                                            onChange={handleChange}
                                            className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                                        />
                                        <span className="text-sm font-medium dark:text-white">Active</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* TIMELINE TAB */}
                {activeTab === 'timeline' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4"
                    >
                        <div className={cardBg + " p-6"}>
                            <Clock className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-3" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Delivery Days
                            </label>
                            <input
                                type="number"
                                name="deliveryDays"
                                value={formData.deliveryDays}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Days to deliver all followers</p>
                        </div>
                        <div className={cardBg + " p-6"}>
                            <Shield className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-3" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Protection Days
                            </label>
                            <input
                                type="number"
                                name="protectionDays"
                                value={formData.protectionDays}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Replacement guarantee</p>
                        </div>
                        <div className={cardBg + " p-6"}>
                            <Users className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-3" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Guaranteed Followers
                            </label>
                            <input
                                type="number"
                                name="guaranteedFollowers"
                                value={formData.guaranteedFollowers}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>
                        <div className={cardBg + " p-6"}>
                            <Target className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-3" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Tasks Required
                            </label>
                            <input
                                type="number"
                                name="tasksRequired"
                                value={formData.tasksRequired}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>
                    </motion.div>
                )}

                {/* PENALTY TAB - Color-coded sections */}
                {activeTab === 'penalty' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                    >
                        {/* Offense 1 */}
                        <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <AlertTriangle className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                                <h3 className="text-lg font-semibold text-rose-700 dark:text-rose-300">First Offense</h3>
                                <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-full text-xs">Warning</span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                <div>
                                    <label className="block text-xs text-rose-600 dark:text-rose-400 mb-1">Ban Days</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense1.banDays}
                                        onChange={(e) => handleOffenseChange('offense1', 'banDays', e.target.value)}
                                        className="w-full px-3 py-2 border border-rose-200 dark:border-rose-700 rounded-lg focus:ring-2 focus:ring-rose-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-rose-600 dark:text-rose-400 mb-1">Protection Loss</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense1.protectionLossDays}
                                        onChange={(e) => handleOffenseChange('offense1', 'protectionLossDays', e.target.value)}
                                        className="w-full px-3 py-2 border border-rose-200 dark:border-rose-700 rounded-lg focus:ring-2 focus:ring-rose-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-rose-600 dark:text-rose-400 mb-1">Points Lost</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense1.pointLoss}
                                        onChange={(e) => handleOffenseChange('offense1', 'pointLoss', e.target.value)}
                                        className="w-full px-3 py-2 border border-rose-200 dark:border-rose-700 rounded-lg focus:ring-2 focus:ring-rose-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-rose-600 dark:text-rose-400 mb-1">Extra Tasks</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense1.extraTasks}
                                        onChange={(e) => handleOffenseChange('offense1', 'extraTasks', e.target.value)}
                                        className="w-full px-3 py-2 border border-rose-200 dark:border-rose-700 rounded-lg focus:ring-2 focus:ring-rose-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div className="col-span-2 md:col-span-1">
                                    <label className="block text-xs text-rose-600 dark:text-rose-400 mb-1">Message</label>
                                    <input
                                        type="text"
                                        value={formData.penalties.offense1.message}
                                        onChange={(e) => handleOffenseChange('offense1', 'message', e.target.value)}
                                        className="w-full px-3 py-2 border border-rose-200 dark:border-rose-700 rounded-lg focus:ring-2 focus:ring-rose-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Offense 2 */}
                        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <Shield className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                                <h3 className="text-lg font-semibold text-orange-700 dark:text-orange-300">Second Offense</h3>
                                <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full text-xs">3 Day Ban</span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                <div>
                                    <label className="block text-xs text-orange-600 dark:text-orange-400 mb-1">Ban Days</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense2.banDays}
                                        onChange={(e) => handleOffenseChange('offense2', 'banDays', e.target.value)}
                                        className="w-full px-3 py-2 border border-orange-200 dark:border-orange-700 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-orange-600 dark:text-orange-400 mb-1">Protection Loss</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense2.protectionLossDays}
                                        onChange={(e) => handleOffenseChange('offense2', 'protectionLossDays', e.target.value)}
                                        className="w-full px-3 py-2 border border-orange-200 dark:border-orange-700 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-orange-600 dark:text-orange-400 mb-1">Points Lost</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense2.pointLoss}
                                        onChange={(e) => handleOffenseChange('offense2', 'pointLoss', e.target.value)}
                                        className="w-full px-3 py-2 border border-orange-200 dark:border-orange-700 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-orange-600 dark:text-orange-400 mb-1">Extra Tasks</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense2.extraTasks}
                                        onChange={(e) => handleOffenseChange('offense2', 'extraTasks', e.target.value)}
                                        className="w-full px-3 py-2 border border-orange-200 dark:border-orange-700 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div className="col-span-2 md:col-span-1">
                                    <label className="block text-xs text-orange-600 dark:text-orange-400 mb-1">Message</label>
                                    <input
                                        type="text"
                                        value={formData.penalties.offense2.message}
                                        onChange={(e) => handleOffenseChange('offense2', 'message', e.target.value)}
                                        className="w-full px-3 py-2 border border-orange-200 dark:border-orange-700 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Offense 3 */}
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <Ban className="w-6 h-6 text-red-600 dark:text-red-400" />
                                <h3 className="text-lg font-semibold text-red-700 dark:text-red-300">Third Offense</h3>
                                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full text-xs">7 Day Ban</span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                <div>
                                    <label className="block text-xs text-red-600 dark:text-red-400 mb-1">Ban Days</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense3.banDays}
                                        onChange={(e) => handleOffenseChange('offense3', 'banDays', e.target.value)}
                                        className="w-full px-3 py-2 border border-red-200 dark:border-red-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-red-600 dark:text-red-400 mb-1">Protection Loss</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense3.protectionLossDays}
                                        onChange={(e) => handleOffenseChange('offense3', 'protectionLossDays', e.target.value)}
                                        className="w-full px-3 py-2 border border-red-200 dark:border-red-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-red-600 dark:text-red-400 mb-1">Points Lost</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense3.pointLoss}
                                        onChange={(e) => handleOffenseChange('offense3', 'pointLoss', e.target.value)}
                                        className="w-full px-3 py-2 border border-red-200 dark:border-red-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-red-600 dark:text-red-400 mb-1">Extra Tasks</label>
                                    <input
                                        type="number"
                                        value={formData.penalties.offense3.extraTasks}
                                        onChange={(e) => handleOffenseChange('offense3', 'extraTasks', e.target.value)}
                                        className="w-full px-3 py-2 border border-red-200 dark:border-red-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div className="col-span-2 md:col-span-1">
                                    <label className="block text-xs text-red-600 dark:text-red-400 mb-1">Message</label>
                                    <input
                                        type="text"
                                        value={formData.penalties.offense3.message}
                                        onChange={(e) => handleOffenseChange('offense3', 'message', e.target.value)}
                                        className="w-full px-3 py-2 border border-red-200 dark:border-red-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* PRIORITY WEIGHTS TAB */}
                {activeTab === 'priority' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Priority Weights</h3>
                            <div className={`px-4 py-2 rounded-lg text-lg font-bold ${
                                weightTotal === 100 
                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                                Total: {weightTotal}%
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <WeightSlider
                                label="Timeline Urgency"
                                value={formData.priorityWeights.timelineUrgency}
                                onChange={(v) => handleWeightChange('timelineUrgency', v)}
                                color="indigo"
                                icon={Clock}
                            />
                            <WeightSlider
                                label="Deficit Ratio"
                                value={formData.priorityWeights.deficitRatio}
                                onChange={(v) => handleWeightChange('deficitRatio', v)}
                                color="emerald"
                                icon={TrendingUp}
                            />
                            <WeightSlider
                                label="Platform Match"
                                value={formData.priorityWeights.platformMatch}
                                onChange={(v) => handleWeightChange('platformMatch', v)}
                                color="purple"
                                icon={Globe}
                            />
                            <WeightSlider
                                label="Rank Bonus"
                                value={formData.priorityWeights.rankBonus}
                                onChange={(v) => handleWeightChange('rankBonus', v)}
                                color="amber"
                                icon={Crown}
                            />
                            <WeightSlider
                                label="Fairness Factor"
                                value={formData.priorityWeights.fairnessFactor}
                                onChange={(v) => handleWeightChange('fairnessFactor', v)}
                                color="orange"
                                icon={Users}
                            />
                            <WeightSlider
                                label="Reward Boost"
                                value={formData.priorityWeights.rewardBoost}
                                onChange={(v) => handleWeightChange('rewardBoost', v)}
                                color="pink"
                                icon={Zap}
                            />
                        </div>
                    </motion.div>
                )}

                {/* URGENCY LEVELS TAB */}
                {activeTab === 'urgency' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Urgency Thresholds</h3>
                            <button
                                onClick={addUrgencyLevel}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                            >
                                <Plus className="w-4 h-4" /> Add Level
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.urgencyLevels.map((level, index) => (
                                <div key={index} className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
                                    <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                                    <input
                                        type="number"
                                        value={level.days}
                                        onChange={(e) => handleUrgencyChange(index, 'days', e.target.value)}
                                        className="w-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                        placeholder="Days"
                                    />
                                    <span className="text-gray-500">days =</span>
                                    <input
                                        type="number"
                                        value={level.score}
                                        onChange={(e) => handleUrgencyChange(index, 'score', e.target.value)}
                                        className="w-24 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                        placeholder="Score"
                                    />
                                    <input
                                        type="text"
                                        value={level.label}
                                        onChange={(e) => handleUrgencyChange(index, 'label', e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                        placeholder="Label"
                                    />
                                    <button
                                        onClick={() => removeUrgencyLevel(index)}
                                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* RANKS TAB */}
                {activeTab === 'ranks' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4"
                    >
                        <RankCard
                            rank="PLATINUM"
                            icon={Gem}
                            value={formData.rankMultipliers.PLATINUM}
                            onChange={(v) => handleNestedChange('rankMultipliers', 'PLATINUM', parseFloat(v))}
                            color="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800"
                            textColor="text-purple-700 dark:text-purple-300"
                        />
                        <RankCard
                            rank="GOLD"
                            icon={Star}
                            value={formData.rankMultipliers.GOLD}
                            onChange={(v) => handleNestedChange('rankMultipliers', 'GOLD', parseFloat(v))}
                            color="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
                            textColor="text-yellow-700 dark:text-yellow-300"
                        />
                        <RankCard
                            rank="SILVER"
                            icon={Award}
                            value={formData.rankMultipliers.SILVER}
                            onChange={(v) => handleNestedChange('rankMultipliers', 'SILVER', parseFloat(v))}
                            color="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                            textColor="text-gray-700 dark:text-gray-300"
                        />
                        <RankCard
                            rank="BRONZE"
                            icon={Shield}
                            value={formData.rankMultipliers.BRONZE}
                            onChange={(v) => handleNestedChange('rankMultipliers', 'BRONZE', parseFloat(v))}
                            color="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
                            textColor="text-amber-700 dark:text-amber-300"
                        />
                    </motion.div>
                )}

                {/* PLATFORM TAB */}
                {activeTab === 'platform' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-3 gap-6"
                    >
                        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center">
                            <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-600 dark:text-green-400" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Perfect Match</label>
                            <input
                                type="number"
                                value={formData.platformMatch.perfectMatch}
                                onChange={(e) => handleNestedChange('platformMatch', 'perfectMatch', parseInt(e.target.value))}
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>
                        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center">
                            <Users className="w-12 h-12 mx-auto mb-3 text-yellow-600 dark:text-yellow-400" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Partial Match</label>
                            <input
                                type="number"
                                value={formData.platformMatch.partialMatch}
                                onChange={(e) => handleNestedChange('platformMatch', 'partialMatch', parseInt(e.target.value))}
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>
                        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center">
                            <XCircle className="w-12 h-12 mx-auto mb-3 text-red-600 dark:text-red-400" />
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">No Match</label>
                            <input
                                type="number"
                                value={formData.platformMatch.noMatch}
                                onChange={(e) => handleNestedChange('platformMatch', 'noMatch', parseInt(e.target.value))}
                                className="w-full px-4 py-3 text-2xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>
                    </motion.div>
                )}

                {/* SHOP TAB */}
                {activeTab === 'shop' && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4"
                    >
                        <ShopCard
                            icon={Zap}
                            label="Boost Cost"
                            value={formData.rewardShop.boostCost}
                            onChange={(v) => handleNestedChange('rewardShop', 'boostCost', parseInt(v))}
                            suffix="pts"
                        />
                        <ShopCard
                            icon={Clock}
                            label="Boost Duration"
                            value={formData.rewardShop.boostDuration}
                            onChange={(v) => handleNestedChange('rewardShop', 'boostDuration', parseInt(v))}
                            suffix="hrs"
                        />
                        <ShopCard
                            icon={Sparkles}
                            label="Extra Tasks Cost"
                            value={formData.rewardShop.extraTasksCost}
                            onChange={(v) => handleNestedChange('rewardShop', 'extraTasksCost', parseInt(v))}
                            suffix="pts"
                        />
                        <ShopCard
                            icon={Shield}
                            label="Penalty Removal"
                            value={formData.rewardShop.penaltyRemovalCost}
                            onChange={(v) => handleNestedChange('rewardShop', 'penaltyRemovalCost', parseInt(v))}
                            suffix="pts"
                        />
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}

// Helper Components
function WeightSlider({ label, value, onChange, color, icon: Icon }) {
    const colors = {
        indigo: 'text-indigo-600 dark:text-indigo-400',
        emerald: 'text-emerald-600 dark:text-emerald-400',
        purple: 'text-purple-600 dark:text-purple-400',
        amber: 'text-amber-600 dark:text-amber-400',
        orange: 'text-orange-600 dark:text-orange-400',
        pink: 'text-pink-600 dark:text-pink-400'
    };

    return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${colors[color]}`} />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
                </div>
                <span className={`text-lg font-bold ${colors[color]}`}>{value}%</span>
            </div>
            <input
                type="range"
                min="0"
                max="100"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full accent-indigo-600"
            />
        </div>
    );
}

function RankCard({ rank, icon: Icon, value, onChange, color, textColor }) {
    return (
        <div className={`${color} border rounded-xl p-6`}>
            <Icon className={`w-10 h-10 mx-auto mb-3 ${textColor}`} />
            <h4 className={`text-center font-bold mb-3 ${textColor}`}>{rank}</h4>
            <input
                type="number"
                step="0.1"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-center font-bold focus:ring-2 focus:ring-indigo-500 dark:text-white"
            />
        </div>
    );
}

function ShopCard({ icon: Icon, label, value, onChange, suffix }) {
    return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
                <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
            </div>
            <div className="flex items-center gap-2">
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="flex-1 px-3 py-2 text-xl font-bold text-center border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                />
                <span className="text-sm text-gray-500 dark:text-gray-400">{suffix}</span>
            </div>
        </div>
    );
}