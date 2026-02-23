// src/components/admin/VerificationPanel.jsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Filter,
  Search,
  Download,
  AlertTriangle,
  Shield,
  UserCheck,
  UserX
} from "lucide-react";

export default function VerificationPanel() {
  const dispatch = useDispatch();
  const { pendingVerification, completedTasks } = useSelector((state) => state.follow);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  // Mock pending verifications
  const verifications = [
    {
      id: 1,
      userId: 101,
      userName: "John Doe",
      taskName: "Tech World",
      platform: "Instagram",
      screenshot: "https://via.placeholder.com/600x400",
      submittedAt: "2024-02-20T10:30:00",
      status: "pending"
    },
    {
      id: 2,
      userId: 102,
      userName: "Jane Smith",
      taskName: "Startup Hub",
      platform: "YouTube",
      screenshot: "https://via.placeholder.com/600x400",
      submittedAt: "2024-02-20T11:45:00",
      status: "pending"
    }
  ];

  const handleApprove = (id) => {
    // Dispatch approve action
    console.log("Approved:", id);
  };

  const handleReject = (id) => {
    // Dispatch reject action
    console.log("Rejected:", id);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
          <Shield className="w-5 h-5 text-purple-500" />
          Verification Queue
        </h2>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-sm flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {verifications.length} Pending
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by user or task..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
          <Download className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* Verification Cards */}
      <div className="space-y-4">
        {verifications.map((verification) => (
          <motion.div
            key={verification.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    {verification.userName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold dark:text-white">{verification.userName}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Task: {verification.taskName} on {verification.platform}
                    </p>
                    <p className="text-xs text-gray-400">
                      Submitted: {new Date(verification.submittedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-xs flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Pending
                </span>
              </div>

              {/* Screenshot Preview */}
              <div className="relative mb-4">
                <img
                  src={verification.screenshot}
                  alt="Proof"
                  className="w-full h-48 object-cover rounded-lg cursor-pointer"
                  onClick={() => setSelectedImage(verification.screenshot)}
                />
                <button
                  onClick={() => setSelectedImage(verification.screenshot)}
                  className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 rounded-lg text-white transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleApprove(verification.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  Approve
                </button>
                <button
                  onClick={() => handleReject(verification.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-colors"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <img
              src={selectedImage}
              alt="Full size"
              className="w-full rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}