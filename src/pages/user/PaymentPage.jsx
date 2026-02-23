// src/pages/user/PaymentPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { clearPaymentError } from "../../store/paymentSlice";
import paymentApi from "../../api/paymentApi";
import ThemeToggle from "../../components/common/ThemeToggle";
import { 
  Shield, 
  Lock, 
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Wallet,
  Smartphone,
  Zap,
  Loader
} from "lucide-react";

export default function PaymentPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedPlan } = useSelector((state) => state.plan);
  const { profileData } = useSelector((state) => state.form);
  const { user } = useSelector((state) => state.auth);
  const { error: storeError } = useSelector((state) => state.payment);
  
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedPlan) {
      navigate("/plans");
    }
    if (!profileData) {
      navigate("/form");
    }

    return () => {
      dispatch(clearPaymentError());
    };
  }, [selectedPlan, profileData, navigate, dispatch]);

  const handleKhaltiPayment = async () => {
    if (!user?.id) {
      setError("User not authenticated");
      return;
    }

    setProcessing(true);
    setPaymentMethod("khalti");
    setError("");

    try {
      const response = await paymentApi.initiatePayment({
        planId: selectedPlan.id,
        paymentMethod: "khalti",
        userId: user.id
      });

      // Store order info for verification
      const pendingOrder = {
        orderId: response.orderId,
        amount: selectedPlan.amount,
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        profileName: profileData.profileName,
        accountType: profileData.accountType,
        method: "khalti",
        timestamp: new Date().toISOString()
      };
      
      localStorage.setItem("pendingOrder", JSON.stringify(pendingOrder));

      if (response.paymentUrl) {
        window.location.href = response.paymentUrl;
      } else {
        setError("Failed to get payment URL");
        setProcessing(false);
      }
    } catch (err) {
      setError(err.message || "Payment initiation failed");
      setProcessing(false);
    }
  };

  const handleEsewaPayment = async () => {
    if (!user?.id) {
      setError("User not authenticated");
      return;
    }

    setProcessing(true);
    setPaymentMethod("esewa");
    setError("");

    try {
      const response = await paymentApi.initiatePayment({
        planId: selectedPlan.id,
        paymentMethod: "esewa",
        userId: user.id
      });

      // Store order info for verification
      const pendingOrder = {
        orderId: response.orderId,
        amount: selectedPlan.amount,
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        profileName: profileData.profileName,
        accountType: profileData.accountType,
        method: "esewa",
        timestamp: new Date().toISOString()
      };
      
      localStorage.setItem("pendingOrder", JSON.stringify(pendingOrder));

      if (response.formData) {
        // Create and submit eSewa form
        const form = document.createElement("form");
        form.method = "POST";
        form.action = "https://uat.esewa.com.np/epay/main";
        
        Object.keys(response.formData).forEach((key) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = response.formData[key];
          form.appendChild(input);
        });
        
        document.body.appendChild(form);
        form.submit();
      } else {
        setError("Failed to get payment form data");
        setProcessing(false);
      }
    } catch (err) {
      setError(err.message || "Payment initiation failed");
      setProcessing(false);
    }
  };

  if (!selectedPlan || !profileData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Complete Payment
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Choose your preferred payment method
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4 dark:text-white">Order Summary</h2>
              
              {/* Plan Details */}
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{selectedPlan.icon}</span>
                  <div>
                    <p className="font-bold dark:text-white">{selectedPlan.name} Plan</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{selectedPlan.tasksRequired} tasks</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Amount</span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    Rs. {selectedPlan.amount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Profile Summary */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Account</span>
                  <span className="font-medium dark:text-white">{profileData.accountType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Profile</span>
                  <span className="font-medium dark:text-white">{profileData.profileName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Content</span>
                  <span className="font-medium dark:text-white">
                    {profileData.profileContents?.length || 0} items
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                <div className="flex justify-between font-bold">
                  <span className="dark:text-white">Total</span>
                  <span className="text-xl text-green-600 dark:text-green-400">
                    Rs. {selectedPlan.amount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Lock className="w-3 h-3" />
                <span>Secure 256-bit SSL encryption</span>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Methods */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-bold mb-6 dark:text-white">Select Payment Method</h2>

              {/* Error Message */}
              {(error || storeError) && (
                <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <p className="text-sm text-red-600 dark:text-red-400">{error || storeError}</p>
                </div>
              )}

              {/* Payment Methods Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Khalti */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPaymentMethod("Khalti")}
                  className={`p-6 border-2 rounded-xl transition-all ${
                    paymentMethod === "Khalti"
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                      <Wallet className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-lg dark:text-white">Khalti</h3>
                      <p className="text-sm text-gray-500">Pay via Khalti wallet</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Instant payment</span>
                  </div>
                </motion.button>

                {/* eSewa */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPaymentMethod("Esewa")}
                  className={`p-6 border-2 rounded-xl transition-all ${
                    paymentMethod === "Esewa"
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-green-300'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-lg dark:text-white">eSewa</h3>
                      <p className="text-sm text-gray-500">Pay via eSewa</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Mobile banking</span>
                  </div>
                </motion.button>
              </div>

              {/* Selected Method Indicator */}
              {paymentMethod && (
                <div className="mb-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-between">
                  <span className="text-sm text-blue-700 dark:text-blue-300">
                    Selected: <span className="font-bold">{paymentMethod}</span>
                  </span>
                  <Zap className="w-4 h-4 text-blue-500" />
                </div>
              )}

              {/* Payment Button */}
              <button
                onClick={paymentMethod === "Khalti" ? handleKhaltiPayment : handleEsewaPayment}
                disabled={!paymentMethod || processing}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2 ${
                  !paymentMethod || processing
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-xl'
                }`}
              >
                {processing ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Pay Rs. {selectedPlan.amount.toLocaleString()}
                  </>
                )}
              </button>

              {/* Back Button */}
              <div className="mt-6 text-center">
                <button
                  onClick={() => navigate("/form")}
                  className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Profile Form
                </button>
              </div>

              {/* Payment Info */}
              <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-1">Secure Payment</h4>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      You'll be redirected to the secure payment gateway to complete your transaction.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}