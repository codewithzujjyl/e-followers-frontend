// src/components/admin/ManagePlans.jsx

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  CreditCard, 
  Plus, 
  Edit, 
  Trash2, 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Loader,
  Star,
  Eye,
  EyeOff,
  Settings,
  Sparkles,
  RefreshCw,
  Archive,
  AlertTriangle
} from "lucide-react";
import planApi from "../../api/planApi";
import CompletePlanConfig from "./CompletePlanConfig";

export default function ManagePlans({ onBack }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfig, setShowConfig] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [showDeleted, setShowDeleted] = useState(false);
  const [deletedPlans, setDeletedPlans] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchPlans();
    fetchDeletedPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const data = await planApi.getAllPlans();
      setPlans(data);
    } catch (error) {
      showMessage("error", "Failed to load plans");
    } finally {
      setLoading(false);
    }
  };

  const fetchDeletedPlans = async () => {
    try {
      const data = await planApi.getDeletedPlans();
      setDeletedPlans(data);
    } catch (error) {
      console.error("Failed to load deleted plans:", error);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const handleCreateNew = () => {
    setEditingPlan(null);
    setShowConfig(true);
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setShowConfig(true);
  };

  const handleDelete = async (plan) => {
    if (!window.confirm(`Are you sure you want to delete "${plan.name}"?\n\nExisting users will continue to receive their benefits. This plan will no longer be available for new purchases.`)) {
      return;
    }
    
    try {
      await planApi.deletePlan(plan.id);
      showMessage("success", `✅ "${plan.name}" deleted successfully. Existing users unaffected.`);
      fetchPlans();
      fetchDeletedPlans();
    } catch (error) {
      showMessage("error", error.message || "Failed to delete plan");
    }
  };

  const handleRestore = async (planId, planName) => {
    if (!window.confirm(`Restore "${planName}"? It will be available for new purchases again.`)) {
      return;
    }
    
    try {
      await planApi.restorePlan(planId);
      showMessage("success", `✅ "${planName}" restored successfully`);
      fetchPlans();
      fetchDeletedPlans();
    } catch (error) {
      showMessage("error", error.message || "Failed to restore plan");
    }
  };

  const handleToggleActive = async (plan) => {
    try {
      await planApi.updatePlan(plan.id, { ...plan, active: !plan.active });
      showMessage("success", `Plan ${!plan.active ? 'activated' : 'deactivated'}`);
      fetchPlans();
    } catch (error) {
      showMessage("error", "Failed to update plan status");
    }
  };

  const handleConfigSave = () => {
    setShowConfig(false);
    setEditingPlan(null);
    fetchPlans();
    showMessage("success", editingPlan ? "✨ Plan updated successfully!" : "🎉 Plan created successfully!");
  };

  const handleConfigCancel = () => {
    setShowConfig(false);
    setEditingPlan(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader className="w-12 h-12 text-purple-500 animate-spin" />
      </div>
    );
  }

  // Show CompletePlanConfig when creating/editing
  if (showConfig) {
    return (
      <CompletePlanConfig
        plan={editingPlan}
        onBack={handleConfigCancel}
        onSave={handleConfigSave}
      />
    );
  }

  // SHOW THE PLAN LIST
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <CreditCard className="w-6 h-6 text-purple-500" />
          <h2 className="text-xl font-bold dark:text-white">Manage Plans</h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowDeleted(!showDeleted)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              showDeleted 
                ? 'bg-gray-600 text-white' 
                : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
            title={showDeleted ? "Show Active Plans" : "Show Deleted Plans"}
          >
            <Archive className="w-4 h-4" />
            {showDeleted ? "Active Plans" : "Deleted Plans"}
            {deletedPlans.length > 0 && !showDeleted && (
              <span className="ml-1 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                {deletedPlans.length}
              </span>
            )}
          </button>
          <button
            onClick={handleCreateNew}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all shadow-lg hover:shadow-xl"
          >
            <Plus className="w-4 h-4" />
            Create New Plan
          </button>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      {/* Message Display */}
      {message.text && (
        <div className={`mx-6 mt-4 p-3 rounded-lg flex items-center gap-2 ${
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

      {/* Info Banner for Deleted Plans */}
      {showDeleted && (
        <div className="mx-6 mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2">
            <Archive className="w-4 h-4" />
            Deleted plans are hidden from users but existing users continue to receive all benefits.
          </p>
        </div>
      )}

      {/* PLANS GRID */}
      <div className="p-6">
        {showDeleted ? (
          // Deleted Plans View
          deletedPlans.length === 0 ? (
            <div className="text-center py-12">
              <Archive className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold dark:text-white mb-2">No Deleted Plans</h3>
              <p className="text-gray-500 dark:text-gray-400">Deleted plans will appear here</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deletedPlans.map((plan) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 rounded-xl overflow-hidden opacity-75"
                >
                  <div className="absolute top-2 right-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <Archive className="w-3 h-3" /> DELETED
                    </span>
                  </div>
                  
                  <div className={`p-4 bg-gradient-to-r from-${plan.color}-500 to-${plan.color}-600 text-white opacity-75`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-3xl mb-2 block">{plan.icon}</span>
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 dark:bg-gray-800">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2 line-through">
                      Rs. {plan.amount.toLocaleString()}
                    </div>
                    
                    <p className="text-sm text-gray-500 mb-3">Deleted on: {new Date(plan.deletedAt).toLocaleDateString()}</p>
                    
                    <button
                      onClick={() => handleRestore(plan.id, plan.name)}
                      className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Restore Plan
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        ) : (
          // Active Plans View
          plans.length === 0 ? (
            <div className="text-center py-12">
              <CreditCard className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold dark:text-white mb-2">No Plans Found</h3>
              <p className="text-gray-500 dark:text-gray-400">Click 'Create New Plan' to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`relative border-2 rounded-xl overflow-hidden ${
                    !plan.active ? 'opacity-60 border-gray-300 dark:border-gray-700' :
                    plan.popular ? 'border-yellow-400 shadow-lg' : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-2 right-2">
                      <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" /> POPULAR
                      </span>
                    </div>
                  )}
                  
                  <div className={`p-4 bg-gradient-to-r from-${plan.color}-500 to-${plan.color}-600 text-white`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-3xl mb-2 block">{plan.icon}</span>
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(plan)}
                          className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                          title="Edit Plan"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleActive(plan)}
                          className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                          title={plan.active ? 'Deactivate' : 'Activate'}
                        >
                          {plan.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => handleDelete(plan)}
                          className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                          title="Delete Plan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 dark:bg-gray-800">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Rs. {plan.amount.toLocaleString()}
                    </div>
                    
                    <ul className="space-y-1 mb-3 text-sm">
                      {plan.features?.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                      <div>Tasks: {plan.tasksRequired}</div>
                      <div>Valid: {plan.validityDays} days</div>
                      <div>Multiplier: {plan.rankMultiplier}x</div>
                      <div className={plan.active ? 'text-green-600' : 'text-red-600'}>
                        {plan.active ? 'Active' : 'Inactive'}
                      </div>
                    </div>

                    {/* Quick edit badge */}
                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                      <span className="text-xs text-gray-400">Full configuration available</span>
                      <button
                        onClick={() => handleEdit(plan)}
                        className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1"
                      >
                        <Settings className="w-3 h-3" />
                        Edit All Settings
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Stats Footer */}
      <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Total Plans: {plans.length + deletedPlans.length}</span>
          <span>Active Plans: {plans.filter(p => p.active).length}</span>
          <span>Popular Plans: {plans.filter(p => p.popular).length}</span>
          <span>Deleted Plans: {deletedPlans.length}</span>
        </div>
      </div>
    </div>
  );
}