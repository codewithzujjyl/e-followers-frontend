// src/components/follow/TaskSelection.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import axiosInstance from "../../api/axios";
import { 
  CheckCircle, 
  Circle, 
  Sparkles, 
  Award,
  Info,
  ArrowRight,
  Loader,
  Zap,
  Shield,
  Star,
  Crown,
  Gift
} from "lucide-react";

export default function TaskSelection({ planId, onComplete }) {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  const [availableTasks, setAvailableTasks] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [planConfig, setPlanConfig] = useState(null);
  const [progress, setProgress] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    fetchTasks();
    fetchProgress();
  }, [planId]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/tasks/choice/available/${planId}`);
      setAvailableTasks(response.data);
      
      // Extract plan config from first task (or fetch separately)
      if (response.data.length > 0) {
        // You'd get this from a separate endpoint
        setPlanConfig({
          requiredTasks: 5,
          totalTasksAvailable: 10,
          allowWildcards: true,
          wildcardCount: 2,
          maxExtraTasks: 5,
          enableBonusPoints: true,
          bonusPointsMultiplier: 2,
          enablePenaltyReduction: true,
          tasksForPenaltyReduction: 3,
          maxPenaltyReductions: 2
        });
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await axiosInstance.get(`/tasks/choice/progress/${planId}`);
      setProgress(response.data);
    } catch (error) {
      console.error('Failed to fetch progress:', error);
    }
  };

  const handleToggleTask = (taskId) => {
    if (!planConfig) return;
    
    setSelectedTasks(prev => {
      if (prev.includes(taskId)) {
        return prev.filter(id => id !== taskId);
      } else {
        if (prev.length < planConfig.totalTasksAvailable) {
          return [...prev, taskId];
        }
        alert(`You can only select up to ${planConfig.totalTasksAvailable} tasks`);
        return prev;
      }
    });
  };

  const handleSaveChoices = async () => {
    if (!planConfig) return;
    
    if (selectedTasks.length < planConfig.requiredTasks) {
      alert(`You must select at least ${planConfig.requiredTasks} tasks`);
      return;
    }

    setSaving(true);
    try {
      await axiosInstance.post('/tasks/choice/select', {
        planId,
        selectedTaskIds: selectedTasks
      });
      
      onComplete?.();
      navigate('/follow-tasks');
    } catch (error) {
      alert('Failed to save choices: ' + (error.response?.data?.message || error.message));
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

  if (progress && progress.hasCompletedRequired) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center"
      >
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold dark:text-white mb-4">Tasks in Progress!</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          You've already selected your tasks and are making great progress!
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-3xl font-bold text-blue-600">{progress.completedTasks}</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
            <p className="text-sm text-gray-500">Required</p>
            <p className="text-3xl font-bold text-purple-600">{progress.requiredTasks}</p>
          </div>
        </div>

        {progress.extraTasksCompleted > 0 && (
          <div className="mb-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Extra Tasks Completed: <span className="font-bold text-green-600">{progress.extraTasksCompleted}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Bonus Points: <span className="font-bold text-yellow-600">{progress.bonusPointsEarned}</span>
            </p>
            {progress.penaltyReductionsAvailable > 0 && (
              <button
                onClick={() => navigate('/shop')}
                className="mt-3 w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg"
              >
                Redeem {progress.penaltyReductionsAvailable} Penalty Reduction{progress.penaltyReductionsAvailable > 1 ? 's' : ''}
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => navigate('/follow-tasks')}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium"
        >
          Go to Tasks
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold dark:text-white mb-2">Choose Your Tasks</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Select which profiles you want to follow. You need to complete at least {planConfig?.requiredTasks} tasks.
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            <span className="font-semibold">Required</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">{planConfig?.requiredTasks}</p>
          <p className="text-xs text-gray-500">tasks to complete plan</p>
        </div>
        
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-purple-600" />
            <span className="font-semibold">Selected</span>
          </div>
          <p className="text-2xl font-bold text-purple-600">{selectedTasks.length}</p>
          <p className="text-xs text-gray-500">out of {planConfig?.totalTasksAvailable} max</p>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-green-600" />
            <span className="font-semibold">Bonus</span>
          </div>
          <p className="text-sm font-medium text-green-600">2x points for extra tasks</p>
          <p className="text-xs text-gray-500">+ penalty reductions</p>
        </div>
      </div>

      {/* Wildcard Info */}
      {planConfig?.allowWildcards && (
        <div 
          className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl cursor-pointer"
          onClick={() => setShowInfo(!showInfo)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-600" />
              <span className="font-semibold text-yellow-700 dark:text-yellow-300">
                {planConfig.wildcardCount} Wildcard Profiles Available
              </span>
            </div>
            <Info className="w-4 h-4 text-gray-500" />
          </div>
          
          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-sm text-gray-600 dark:text-gray-400"
              >
                Wildcard profiles are high-priority targets that give extra rewards.
                They count toward your required tasks but also appear in the leaderboard!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-h-96 overflow-y-auto p-2">
        {availableTasks.map((task) => {
          const isSelected = selectedTasks.includes(task.id);
          const isWildcard = task.wildcard;
          
          return (
            <motion.div
              key={task.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => handleToggleTask(task.id)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : isWildcard
                    ? 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  {isSelected ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-300" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold dark:text-white">{task.name}</h3>
                    {isWildcard && (
                      <span className="flex items-center gap-1 text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                        <Sparkles className="w-3 h-3" /> Wildcard
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-2">{task.platform} • {task.followers} followers</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-600">+{task.reward} pts</span>
                    {isWildcard && (
                      <span className="text-xs text-yellow-600 flex items-center gap-1">
                        <Crown className="w-3 h-3" /> Leaderboard eligible
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selection Summary */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
        <div className="flex justify-between items-center mb-2">
          <span className="font-medium dark:text-white">Selection Summary</span>
          <span className={`text-sm font-bold ${
            selectedTasks.length >= planConfig?.requiredTasks 
              ? 'text-green-600' 
              : 'text-orange-600'
          }`}>
            {selectedTasks.length}/{planConfig?.requiredTasks} required
          </span>
        </div>
        
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(selectedTasks.length / (planConfig?.requiredTasks || 1)) * 100}%` }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          />
        </div>
        
        {selectedTasks.length > planConfig?.requiredTasks && (
          <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
            <Zap className="w-4 h-4" />
            You've selected {selectedTasks.length - planConfig.requiredTasks} extra tasks for bonus points!
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSaveChoices}
          disabled={saving || selectedTasks.length < planConfig?.requiredTasks}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              Continue with {selectedTasks.length} Tasks
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
        
        <button
          onClick={() => navigate('/plans')}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          Cancel
        </button>
      </div>

      {/* Info Footer */}
      <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-xs text-blue-700 dark:text-blue-300 flex items-center gap-1">
          <Shield className="w-3 h-3" />
          Completing extra tasks gives you 2x points and can reduce penalties ({planConfig?.tasksForPenaltyReduction} extra = remove 1 offense)
        </p>
      </div>
    </motion.div>
  );
}