import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Settings, 
    Save, 
    ArrowLeft,
    Plus,
    Trash2,
    GripVertical,
    Percent,
    Clock,
    Users,
    Target,
    Award,
    Shield,
    Zap,
    Loader,
    CheckCircle,
    XCircle,
    Sparkles,
    Globe,
    Crown,
    TrendingUp,
    Eye
} from 'lucide-react';
import broadcastingApi from '../../api/broadcastingApi';
import { toast } from 'react-hot-toast';

export default function BroadcastingConfig({ onBack }) {
    const [plans, setPlans] = useState([]);
    const [selectedPlanId, setSelectedPlanId] = useState(null);
    const [config, setConfig] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [previewResult, setPreviewResult] = useState(null); // NEW

    useEffect(() => {
        fetchPlans();
    }, []);

    useEffect(() => {
        if (selectedPlanId) {
            fetchConfig(selectedPlanId);
        }
    }, [selectedPlanId]);

    const fetchPlans = async () => {
        try {
            const response = await broadcastingApi.getActivePlans();
            if (response.success) {
                setPlans(response.data);
                if (response.data.length > 0) {
                    setSelectedPlanId(response.data[0].id);
                }
            }
        } catch (error) {
            toast.error('Failed to load plans');
        } finally {
            setLoading(false);
        }
    };

    const fetchConfig = async (planId) => {
        try {
            const response = await broadcastingApi.getConfig(planId);
            if (response.success) {
                setConfig(response.data);
                setPreviewResult(null); // Reset preview on new config
            }
        } catch (error) {
            toast.error('Failed to load config');
        }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    const handleWeightChange = (key, value) => {
        if (!config) return;
        
        const newWeights = { ...config.priorityWeights, [key]: parseInt(value) || 0 };
        const total = Object.values(newWeights).reduce((a, b) => a + b, 0);
        
        if (total !== 100) {
            const lastKey = Object.keys(newWeights).reverse().find(k => newWeights[k] > 0);
            if (lastKey && lastKey !== key) {
                newWeights[lastKey] += (100 - total);
            }
        }
        
        setConfig({ ...config, priorityWeights: newWeights });
        setPreviewResult(null); // Reset preview on change
    };

    const handleUrgencyChange = (index, field, value) => {
        if (!config) return;
        
        const newLevels = [...config.urgencyLevels];
        newLevels[index][field] = field === 'days' || field === 'score' ? parseInt(value) || 0 : value;
        setConfig({ ...config, urgencyLevels: newLevels });
    };

    const addUrgencyLevel = () => {
        if (!config) return;
        setConfig({
            ...config,
            urgencyLevels: [
                ...config.urgencyLevels,
                { days: 1, score: 100, label: 'NEW' }
            ]
        });
    };

    const removeUrgencyLevel = (index) => {
        if (!config) return;
        const newLevels = config.urgencyLevels.filter((_, i) => i !== index);
        setConfig({ ...config, urgencyLevels: newLevels });
    };

    const handleRankMultiplierChange = (rank, value) => {
        if (!config) return;
        setConfig({
            ...config,
            rankMultipliers: {
                ...config.rankMultipliers,
                [rank]: parseFloat(value) || 1.0
            }
        });
    };

    const handlePlatformMatchChange = (field, value) => {
        if (!config) return;
        setConfig({
            ...config,
            platformMatch: {
                ...config.platformMatch,
                [field]: parseInt(value) || 0
            }
        });
    };

    // NEW: Preview weights
    const handlePreview = async () => {
        if (!config) return;
        
        try {
            const result = await broadcastingApi.previewWeights(config.priorityWeights);
            setPreviewResult(result.data);
            toast.info('Preview generated');
        } catch (error) {
            toast.error('Preview failed');
        }
    };

    const saveConfig = async () => {
        if (!config || !selectedPlanId) return;
        
        setSaving(true);
        try {
            await broadcastingApi.updateWeights(selectedPlanId, config.priorityWeights);
            await broadcastingApi.updateUrgencyLevels(selectedPlanId, config.urgencyLevels);
            await broadcastingApi.updateRankMultipliers(selectedPlanId, config.rankMultipliers);
            await broadcastingApi.updatePlatformMatch(selectedPlanId, config.platformMatch);
            
            toast.success('Broadcasting configuration updated!');
            showMessage('success', '✅ Broadcasting configuration updated!');
        } catch (error) {
            toast.error(error.message || 'Failed to save');
            showMessage('error', error.message || 'Failed to save');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <Loader className="w-12 h-12 text-purple-500 animate-spin" />
            </div>
        );
    }

    const weightTotal = config ? Object.values(config.priorityWeights).reduce((a, b) => a + b, 0) : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 max-w-6xl mx-auto"
        >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <Settings className="w-6 h-6 text-purple-500" />
                    <h2 className="text-xl font-bold dark:text-white">Broadcasting Logic</h2>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handlePreview} // NEW Preview button
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                        <Eye className="w-4 h-4" />
                        Preview
                    </button>
                    <button
                        onClick={saveConfig}
                        disabled={saving}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                    >
                        {saving ? (
                            <Loader className="w-4 h-4 animate-spin" />
                        ) : (
                            <Save className="w-4 h-4" />
                        )}
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                        onClick={onBack}
                        className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Message Display */}
            {message.text && (
                <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${
                    message.type === 'success' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                    {message.type === 'success' ? 
                        <CheckCircle className="w-5 h-5" /> : 
                        <XCircle className="w-5 h-5" />
                    }
                    {message.text}
                </div>
            )}

            {/* Preview Result - NEW */}
            {previewResult && (
                <div className={`mb-4 p-3 rounded-lg ${
                    previewResult.isValid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                    <p className="font-medium">{previewResult.message}</p>
                </div>
            )}

            {/* Plan Selector */}
            <div className="mb-6">
                <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                    Select Plan
                </label>
                <select
                    value={selectedPlanId || ''}
                    onChange={(e) => setSelectedPlanId(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                >
                    {plans.map(plan => (
                        <option key={plan.id} value={plan.id}>
                            {plan.name} - {plan.guaranteedFollowers} followers
                        </option>
                    ))}
                </select>
            </div>

            {config && (
                <div className="space-y-8">
                    {/* Priority Weights */}
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
                            <Percent className="w-5 h-5 text-indigo-600" />
                            Priority Weights (Total: {weightTotal}%)
                        </h3>
                        <div className="grid grid-cols-2 gap-6">
                            <WeightSlider
                                label="Timeline Urgency"
                                icon={Clock}
                                value={config.priorityWeights.timelineUrgency}
                                onChange={(v) => handleWeightChange('timelineUrgency', v)}
                                color="indigo"
                            />
                            <WeightSlider
                                label="Deficit Ratio"
                                icon={TrendingUp}
                                value={config.priorityWeights.deficitRatio}
                                onChange={(v) => handleWeightChange('deficitRatio', v)}
                                color="emerald"
                            />
                            <WeightSlider
                                label="Platform Match"
                                icon={Globe}
                                value={config.priorityWeights.platformMatch}
                                onChange={(v) => handleWeightChange('platformMatch', v)}
                                color="purple"
                            />
                            <WeightSlider
                                label="Rank Bonus"
                                icon={Crown}
                                value={config.priorityWeights.rankBonus}
                                onChange={(v) => handleWeightChange('rankBonus', v)}
                                color="amber"
                            />
                            <WeightSlider
                                label="Fairness Factor"
                                icon={Users}
                                value={config.priorityWeights.fairnessFactor}
                                onChange={(v) => handleWeightChange('fairnessFactor', v)}
                                color="orange"
                            />
                            <WeightSlider
                                label="Reward Boost"
                                icon={Zap}
                                value={config.priorityWeights.rewardBoost}
                                onChange={(v) => handleWeightChange('rewardBoost', v)}
                                color="pink"
                            />
                        </div>
                    </div>

                    {/* Urgency Levels */}
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold dark:text-white flex items-center gap-2">
                                <Clock className="w-5 h-5 text-amber-600" />
                                Urgency Thresholds
                            </h3>
                            <button
                                onClick={addUrgencyLevel}
                                className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg text-sm hover:shadow-lg transition-all"
                            >
                                <Plus className="w-4 h-4" /> Add Level
                            </button>
                        </div>
                        <div className="space-y-3">
                            {config.urgencyLevels.map((level, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                                    <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
                                    <input
                                        type="number"
                                        value={level.days}
                                        onChange={(e) => handleUrgencyChange(index, 'days', e.target.value)}
                                        className="w-20 px-2 py-1 border rounded dark:bg-gray-700"
                                        placeholder="Days"
                                    />
                                    <span className="text-gray-500">days =</span>
                                    <input
                                        type="number"
                                        value={level.score}
                                        onChange={(e) => handleUrgencyChange(index, 'score', e.target.value)}
                                        className="w-20 px-2 py-1 border rounded dark:bg-gray-700"
                                        placeholder="Score"
                                    />
                                    <input
                                        type="text"
                                        value={level.label}
                                        onChange={(e) => handleUrgencyChange(index, 'label', e.target.value)}
                                        className="flex-1 px-2 py-1 border rounded dark:bg-gray-700"
                                        placeholder="Label"
                                    />
                                    <button
                                        onClick={() => removeUrgencyLevel(index)}
                                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Rank Multipliers */}
                    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
                            <Crown className="w-5 h-5 text-cyan-600" />
                            Rank Multipliers
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Object.entries(config.rankMultipliers || {}).map(([rank, value]) => (
                                <div key={rank} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">{rank}</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={value}
                                        onChange={(e) => handleRankMultiplierChange(rank, e.target.value)}
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 text-center font-bold"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Platform Match */}
                    <div className="bg-gradient-to-br from-fuchsia-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
                            <Globe className="w-5 h-5 text-fuchsia-600" />
                            Platform Match Scores
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Perfect Match</label>
                                <input
                                    type="number"
                                    value={config.platformMatch?.perfectMatch || 100}
                                    onChange={(e) => handlePlatformMatchChange('perfectMatch', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 text-center font-bold"
                                />
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">Partial Match</label>
                                <input
                                    type="number"
                                    value={config.platformMatch?.partialMatch || 60}
                                    onChange={(e) => handlePlatformMatchChange('partialMatch', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 text-center font-bold"
                                />
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">No Match</label>
                                <input
                                    type="number"
                                    value={config.platformMatch?.noMatch || 20}
                                    onChange={(e) => handlePlatformMatchChange('noMatch', e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 text-center font-bold"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Info Card */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Changes to broadcasting logic will affect how users are matched with follow tasks. Higher weights mean more influence.
                </p>
            </div>
        </motion.div>
    );
}

function WeightSlider({ label, icon: Icon, value, onChange, color }) {
    const colors = {
        indigo: 'text-indigo-600',
        emerald: 'text-emerald-600',
        purple: 'text-purple-600',
        amber: 'text-amber-600',
        orange: 'text-orange-600',
        pink: 'text-pink-600'
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${colors[color]}`} />
                    <span className="text-sm dark:text-gray-300">{label}</span>
                </div>
                <span className={`text-sm font-bold ${colors[color]}`}>{value}%</span>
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