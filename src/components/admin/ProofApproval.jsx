// src/components/admin/ProofApproval.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchVerifications, approveVerification, rejectVerification } from "../../store/adminSlice";
import { Search, Check, X, Eye, Clock, ArrowLeft } from "lucide-react";

export default function ProofApproval({ onBack }) {
  const dispatch = useDispatch();
  const { verifications, loading } = useSelector((state) => state.admin);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("pending");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    dispatch(fetchVerifications());
  }, [dispatch]);

  const filteredVerifications = verifications?.filter(v => {
    const matchesSearch = v.userName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || v.status === filterStatus;
    return matchesSearch && matchesStatus;
  }) || [];

  const handleApprove = (id) => {
    dispatch(approveVerification(id));
  };

  const handleReject = (id) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
      dispatch(rejectVerification({ verificationId: id, reason }));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow">
      {/* Header with Back Button at Right */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Proof Approvals</h2>
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>

      {/* Search and Filters */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by username..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Verifications Grid */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVerifications.map((verification) => (
            <div
              key={verification.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 bg-gray-100 dark:bg-gray-900">
                <img
                  src={verification.screenshot}
                  alt="Proof"
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setSelectedImage(verification.screenshot)}
                />
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    verification.status === "pending"
                      ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400"
                      : verification.status === "approved"
                      ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                      : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                  }`}>
                    {verification.status}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold dark:text-white">{verification.userName}</h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Task #{verification.taskId}
                  </span>
                </div>
                
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  Submitted: {new Date(verification.submittedAt).toLocaleString()}
                </p>

                {verification.status === "pending" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(verification.id)}
                      className="flex-1 flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(verification.id)}
                      className="flex-1 flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => setSelectedImage(verification.screenshot)}
                      className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <Eye className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                )}

                {verification.status !== "pending" && (
                  <div className="flex items-center justify-center gap-2 p-2 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {verification.status === "approved" ? "Approved" : "Rejected"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredVerifications.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📸</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No verifications found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              {filterStatus === "pending" 
                ? "All caught up! No pending verifications." 
                : `No ${filterStatus} verifications to display.`}
            </p>
          </div>
        )}
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-4xl w-full">
            <img src={selectedImage} alt="Full size" className="w-full rounded-lg" />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}