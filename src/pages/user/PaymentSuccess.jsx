import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { verifyKhaltiPayment, verifyEsewaPayment } from "../../store/paymentSlice";
import { clearFormData } from "../../store/formSlice";
import { clearSelectedPlan } from "../../store/planSlice";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, PartyPopper, Award, Clock, Sparkles } from "lucide-react";
import PaymentStatus from "../../components/payment/PaymentStatus";
import axiosInstance from "../../api/axios";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { verificationStatus, loading } = useSelector((state) => state.payment);
  const [message, setMessage] = useState("Verifying your payment...");
  const [showStatus, setShowStatus] = useState(true);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [planConfig, setPlanConfig] = useState(null);
  const [checkingConfig, setCheckingConfig] = useState(false);

  useEffect(() => {
    // Get pending order from localStorage
    const order = JSON.parse(localStorage.getItem("pendingOrder"));
    setPendingOrder(order);
    
    verifyPayment();
  }, []);

  const verifyPayment = async () => {
    // Get payment params from URL
    const pidx = searchParams.get("pidx"); // Khalti
    const refId = searchParams.get("refId"); // eSewa
    const oid = searchParams.get("oid"); // eSewa alternative
    
    // Get pending order from localStorage
    const pendingOrder = JSON.parse(localStorage.getItem("pendingOrder"));
    
    if (!pendingOrder) {
      setMessage("No pending order found");
      return;
    }

    if (pidx) {
      // Khalti verification
      const result = await dispatch(verifyKhaltiPayment({
        pidx,
        amount: pendingOrder.amount
      }));
      
      if (result.payload?.success) {
        setMessage("Payment verified successfully! 🎉");
        // Check plan config before clearing data
        await checkPlanConfig(pendingOrder.planId);
      }
    } else if (refId || oid) {
      // eSewa verification
      const result = await dispatch(verifyEsewaPayment({
        refId: refId || oid,
        oid: pendingOrder.orderId,
        amount: pendingOrder.amount
      }));
      
      if (result.payload?.success) {
        setMessage("Payment verified successfully! 🎉");
        // Check plan config before clearing data
        await checkPlanConfig(pendingOrder.planId);
      }
    }
  };

  const checkPlanConfig = async (planId) => {
    setCheckingConfig(true);
    try {
      const response = await axiosInstance.get(`/plans/${planId}`);
      const plan = response.data;
      setPlanConfig(plan);
      
      // Clear temporary data AFTER successful verification
      dispatch(clearFormData());
      dispatch(clearSelectedPlan());
      localStorage.removeItem("pendingOrder");
      localStorage.removeItem("profileFormData");
      localStorage.removeItem("selectedPlan");
      
    } catch (error) {
      console.error('Failed to check plan config:', error);
    } finally {
      setCheckingConfig(false);
    }
  };

  const handleContinue = () => {
    if (planConfig?.broadcastingConfig?.allowChoice) {
      navigate(`/task-selection/${pendingOrder?.planId}`);
    } else {
      navigate('/follow-tasks');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Success Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle className="w-12 h-12 text-green-500" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white mb-2">Payment Successful!</h1>
          <p className="text-green-100">Your transaction has been completed</p>
        </div>

        {/* Content */}
        <div className="p-8 text-center">
          {loading || checkingConfig ? (
            <div className="py-8">
              <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">
                {checkingConfig ? "Preparing your tasks..." : message}
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <PartyPopper className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold dark:text-white mb-2">
                  {message}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Your plan has been activated and profile has been saved.
                </p>
              </div>

              {/* Plan-specific info */}
              {planConfig?.broadcastingConfig?.allowChoice && (
                <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <span className="font-semibold text-purple-700 dark:text-purple-300">
                      Choose Your Tasks!
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    This plan lets you choose which profiles to follow. 
                    You'll see {planConfig.broadcastingConfig.totalTasksAvailable} tasks 
                    and need to complete {planConfig.broadcastingConfig.requiredTasks} of them.
                  </p>
                </div>
              )}

              {/* Payment Status Check */}
              {showStatus && pendingOrder && (
                <div className="mb-6">
                  <PaymentStatus 
                    orderId={pendingOrder.orderId}
                    onComplete={() => {
                      setShowStatus(false);
                    }}
                  />
                </div>
              )}

              {/* Next Steps */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 mb-6 text-left">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-green-600" />
                  What's Next?
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" /> 
                    {planConfig?.broadcastingConfig?.allowChoice 
                      ? `Choose ${planConfig.broadcastingConfig.requiredTasks} tasks to complete`
                      : "Complete 5 follow tasks"
                    }
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" /> Earn rank points
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" /> Unlock premium features
                  </li>
                  {planConfig?.broadcastingConfig?.enableBonusPoints && (
                    <li className="flex items-center gap-2 text-yellow-600">
                      <Sparkles className="w-4 h-4" /> 
                      Extra tasks give {planConfig.broadcastingConfig.bonusPointsMultiplier}x points!
                    </li>
                  )}
                </ul>
              </div>

              <button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                {planConfig?.broadcastingConfig?.allowChoice ? "Choose Your Tasks" : "Start Your Tasks"}
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="mt-4 text-sm text-gray-500 dark:text-gray-500">
                Redirecting in 3 seconds...
              </p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}