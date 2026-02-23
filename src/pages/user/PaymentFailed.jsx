// src/pages/user/PaymentFailed.jsx
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ThemeToggle from "../../components/common/ThemeToggle";
import { XCircle, ArrowLeft, RefreshCw, HelpCircle } from "lucide-react";

export default function PaymentFailed() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Failed Header */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <XCircle className="w-12 h-12 text-red-500" />
          </motion.div>
          <h1 className="text-2xl font-bold text-white mb-2">Payment Failed</h1>
          <p className="text-red-100">Your transaction could not be completed</p>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold dark:text-white mb-2">
              Oops! Something went wrong
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              The payment was not successful. This could be due to:
            </p>
          </div>

          {/* Reasons */}
          <div className="space-y-3 mb-8">
            <Reason text="Insufficient balance" />
            <Reason text="Network connectivity issue" />
            <Reason text="Transaction timeout" />
            <Reason text="Payment gateway error" />
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => navigate("/payment")}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Try Again
            </button>

            <button
              onClick={() => navigate("/form")}
              className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Profile
            </button>

            <button
              onClick={() => navigate("/help")}
              className="w-full text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-5 h-5" />
              Contact Support
            </button>
          </div>

          {/* Help Text */}
          <p className="mt-6 text-xs text-center text-gray-500 dark:text-gray-500">
            If the problem persists, please contact our support team.
            No amount has been deducted from your account.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Reason({ text }) {
  return (
    <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
      <span className="text-sm text-gray-600 dark:text-gray-400">{text}</span>
    </div>
  );
}