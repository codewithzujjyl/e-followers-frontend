// src/pages/user/PlanSelection.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchPlans, setSelectedPlan } from "../../store/planSlice";
import planApi from "../../api/planApi";
import ThemeToggle from "../../components/common/ThemeToggle";
import { 
  CheckCircle, 
  Star, 
  TrendingUp, 
  Shield, 
  Clock,
  ArrowRight,
  Users,
  Zap,
  Loader
} from "lucide-react";

export default function PlanSelection() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { availablePlans, selectedPlan, loading: storeLoading } = useSelector((state) => state.plan);
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlansFromAPI = async () => {
      if (availablePlans.length === 0 && !storeLoading) {
        setLoading(true);
        try {
          const plans = await planApi.getAllPlans();
          dispatch(fetchPlans.fulfilled(plans));
        } catch (err) {
          setError(err.message || "Failed to load plans");
        } finally {
          setLoading(false);
        }
      }
    };
    
    fetchPlansFromAPI();
  }, [dispatch, availablePlans.length, storeLoading]);

  const handleSelectPlan = (plan) => {
    dispatch(setSelectedPlan(plan));
  };

  const handleContinue = () => {
    if (selectedPlan) {
      navigate("/form");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (loading || storeLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading amazing plans...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">❌</div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Growth Plan
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Select the perfect plan to boost your social media presence
          </p>
          
          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">10,000+ Active Users</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Avg. Growth 245%</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">100% Secure</span>
            </div>
          </div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {availablePlans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              onHoverStart={() => setHoveredPlan(plan.id)}
              onHoverEnd={() => setHoveredPlan(null)}
              onClick={() => handleSelectPlan(plan)}
              className={`relative cursor-pointer transition-all duration-300 ${
                selectedPlan?.id === plan.id ? 'transform scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-sm font-bold px-4 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <Star className="w-4 h-4" /> MOST POPULAR
                  </span>
                </div>
              )}

              {/* Plan Card */}
              <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transition-all ${
                selectedPlan?.id === plan.id 
                  ? 'ring-4 ring-blue-500 shadow-2xl' 
                  : 'hover:shadow-2xl'
              }`}>
                {/* Header */}
                <div className={`p-6 bg-gradient-to-r from-${plan.color}-500 to-${plan.color}-600 text-white`}>
                  <div className="text-4xl mb-2">{plan.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold">Rs. {plan.amount.toLocaleString()}</span>
                    <span className="text-sm opacity-80">/one-time</span>
                  </div>
                </div>

                {/* Features */}
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Task Info */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Tasks Required</span>
                      <span className="text-lg font-bold text-blue-600">{plan.tasksRequired}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>Complete within {plan.validityDays} days</span>
                    </div>
                  </div>

                  {/* Selected Indicator */}
                  {selectedPlan?.id === plan.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4"
                    >
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-white" />
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Hover Effect */}
              {hoveredPlan === plan.id && selectedPlan?.id !== plan.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl pointer-events-none"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Continue Button */}
        <motion.div variants={itemVariants} className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedPlan}
            className={`px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-xl transition-all transform hover:scale-105 shadow-xl flex items-center gap-2 mx-auto ${
              !selectedPlan ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Continue to Profile Setup
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Selected: {selectedPlan ? `${selectedPlan.name} - Rs. ${selectedPlan.amount}` : 'No plan selected'}
          </p>
        </motion.div>

        {/* Guarantee */}
        <motion.div variants={itemVariants} className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-full">
            <Shield className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-sm text-green-700 dark:text-green-300">
              30-day money-back guarantee • Cancel anytime
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}