import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Clock, Ban, Shield, X } from "lucide-react";
import api from "../api/axios";
import userApi from "../api/userApi"; // NEW import

export default function PenaltyBanner() {
  const { user } = useSelector((state) => state.auth);
  const [penalties, setPenalties] = useState([]);
  const [showBanner, setShowBanner] = useState(true);
  const [loading, setLoading] = useState(true);

  // Fetch active penalties from backend
  useEffect(() => {
    if (user?.id) {
      fetchPenalties();
      const interval = setInterval(fetchPenalties, 60000); // Refresh every minute
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchPenalties = async () => {
    try {
      // Use the new user/penalties/active endpoint
      const response = await userApi.getActivePenalty();
      setPenalties(response.data ? [response.data] : []);
    } catch (error) {
      console.error("Failed to fetch penalties:", error);
      // Fallback to old method if new one fails
      try {
        const response = await api.get(`/user/penalties`);
        const activeBans = response.data.filter(p => 
          (p.type === "BAN_24H" || p.type === "BAN_7D") && 
          new Date(p.banUntil) > new Date()
        );
        setPenalties(activeBans);
      } catch (fallbackError) {
        console.error("Fallback also failed:", fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const activeBan = penalties[0]; // Get the most recent active ban

  const formatTimeLeft = (banUntil) => {
    const diff = new Date(banUntil) - new Date();
    if (diff <= 0) return "Expired";
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  };

  // Auto-refresh timer
  useEffect(() => {
    if (!activeBan) return;
    
    const timer = setInterval(() => {
      // Force re-render to update time
      setPenalties([...penalties]);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [activeBan, penalties]);

  if (loading || !activeBan || !showBanner) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="sticky top-16 z-40 mx-auto w-full max-w-2xl px-4"
      >
        <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl shadow-2xl p-4 border-2 border-red-400">
          <div className="flex items-start gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Ban className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold">Account Restricted</h4>
                <span className="text-xs bg-red-500 px-2 py-1 rounded-full">
                  Offense {activeBan.type === "BAN_24H" ? "2/3" : "3/3"}
                </span>
              </div>
              <p className="text-sm text-red-100 mb-2">{activeBan.reason}</p>
              <div className="flex items-center gap-3 text-xs flex-wrap">
                <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg">
                  <Clock className="w-3 h-3" />
                  <span className="font-mono">{formatTimeLeft(activeBan.banUntil)}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg">
                  <Shield className="w-3 h-3" />
                  <span>Points: -{activeBan.pointsDeducted}</span>
                </div>
                {activeBan.followerDeficit > 0 && (
                  <div className="flex items-center gap-1 bg-orange-500/30 px-2 py-1 rounded-lg">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Deficit: {activeBan.followerDeficit}</span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}