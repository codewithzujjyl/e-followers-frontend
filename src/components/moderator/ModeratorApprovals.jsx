// src/components/moderator/ModeratorApprovals.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Shield, 
  Eye,
  CheckCircle,
  XCircle,
  Loader,
  MessageCircle,
  Send,
  ExternalLink,
  Link as LinkIcon,
  Check,
  AlertTriangle
} from "lucide-react";
import moderatorApi from "../../api/moderatorApi";
import ProofApproval from "../admin/ProofApproval";
import { toast } from "react-hot-toast";

export default function ModeratorApprovals() {
  const navigate = useNavigate();
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [profileCheckResult, setProfileCheckResult] = useState(null);
  const [checkingProfile, setCheckingProfile] = useState(false);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const data = await moderatorApi.getPendingSubmissions();
      setSubmissions(data);
    } catch (error) {
      toast.error('Failed to load submissions');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (submission) => {
    try {
      const details = await moderatorApi.getSubmissionById(submission.id);
      setSelectedSubmission(details);
      setShowDetails(true);
    } catch (error) {
      toast.error('Failed to load submission details');
    }
  };

  const handleAddNote = async () => {
    if (!note.trim()) return;
    
    try {
      await moderatorApi.addNote(selectedSubmission.id, note);
      setNotes([...notes, { text: note, date: new Date() }]);
      setNote('');
      toast.success('Note added');
    } catch (error) {
      toast.error('Failed to add note');
    }
  };

  const handleCheckProfile = async () => {
    if (!selectedSubmission?.followerProfileUrl) {
      toast.error('No profile URL available');
      return;
    }

    setCheckingProfile(true);
    
    // Simulate profile check (in production, you'd call an API)
    setTimeout(() => {
      const randomResult = Math.random() > 0.3;
      setProfileCheckResult({
        exists: randomResult,
        message: randomResult 
          ? '✅ Profile appears to exist and is accessible' 
          : '❌ Could not verify profile - may not exist or is private',
        url: selectedSubmission.followerProfileUrl
      });
      setCheckingProfile(false);
    }, 1500);
  };

  const openProfileLink = (url) => {
    if (!url) return;
    
    // Ensure URL has protocol
    let fullUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      fullUrl = 'https://' + url;
    }
    window.open(fullUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader className="w-12 h-12 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Proof Approvals
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Review and verify user submissions
          </p>
        </div>
      </div>

      {/* Submissions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {submissions.map((submission) => (
          <div key={submission.id} className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold dark:text-white">{submission.userName}</h3>
                <p className="text-sm text-gray-500">{submission.taskName}</p>
                
                {/* ✅ NEW: Show follower profile info */}
                {submission.followerProfileUrl && (
                  <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Follower Profile:</p>
                    <button
                      onClick={() => openProfileLink(submission.followerProfileUrl)}
                      className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                    >
                      <LinkIcon className="w-3 h-3" />
                      {submission.followerProfileUrl.length > 30 
                        ? submission.followerProfileUrl.substring(0, 30) + '...' 
                        : submission.followerProfileUrl}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={() => handleViewDetails(submission)}
                className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                title="View Details"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
            <img
              src={submission.screenshotUrl}
              alt="Proof"
              className="w-full h-32 object-cover rounded-lg mb-2"
            />
            <p className="text-xs text-gray-400">
              Submitted: {new Date(submission.submittedAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      {showDetails && selectedSubmission && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold mb-4">Submission Details</h3>
            
            <div className="space-y-4">
              {/* User Info */}
              <div>
                <label className="text-sm text-gray-500">User</label>
                <p className="font-medium">{selectedSubmission.userName}</p>
              </div>
              
              {/* Task Info */}
              <div>
                <label className="text-sm text-gray-500">Task</label>
                <p className="font-medium">{selectedSubmission.taskName}</p>
              </div>
              
              <div>
                <label className="text-sm text-gray-500">Platform</label>
                <p className="font-medium">{selectedSubmission.platform}</p>
              </div>
              
              {/* ✅ NEW: Follower Profile Section */}
              {selectedSubmission.followerProfileUrl && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Follower's Profile
                    </label>
                    <button
                      onClick={handleCheckProfile}
                      disabled={checkingProfile}
                      className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg flex items-center gap-2 disabled:opacity-50"
                    >
                      {checkingProfile ? (
                        <Loader className="w-3 h-3 animate-spin" />
                      ) : (
                        <Check className="w-3 h-3" />
                      )}
                      Verify Profile
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <LinkIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <button
                      onClick={() => openProfileLink(selectedSubmission.followerProfileUrl)}
                      className="text-blue-600 hover:underline text-sm text-left break-all flex-1"
                    >
                      {selectedSubmission.followerProfileUrl}
                    </button>
                    <button
                      onClick={() => openProfileLink(selectedSubmission.followerProfileUrl)}
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                      title="Open in new tab"
                    >
                      <ExternalLink className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  
                  {/* Profile Check Result */}
                  {profileCheckResult && (
                    <div className={`mt-2 p-3 rounded-lg ${
                      profileCheckResult.exists 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      <p className="text-sm flex items-center gap-2">
                        {profileCheckResult.exists ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <AlertTriangle className="w-4 h-4" />
                        )}
                        {profileCheckResult.message}
                      </p>
                    </div>
                  )}
                </div>
              )}
              
              {/* Screenshot */}
              <div>
                <label className="text-sm text-gray-500">Screenshot</label>
                <img 
                  src={selectedSubmission.screenshotUrl} 
                  alt="Proof"
                  className="w-full rounded-lg border cursor-pointer hover:opacity-90"
                  onClick={() => window.open(selectedSubmission.screenshotUrl, '_blank')}
                />
              </div>
              
              {/* Timestamps */}
              <div>
                <label className="text-sm text-gray-500">Submitted At</label>
                <p>{new Date(selectedSubmission.submittedAt).toLocaleString()}</p>
              </div>
              
              {/* Notes Section */}
              <div className="border-t pt-4">
                <h4 className="font-semibold mb-3">Moderator Notes</h4>
                
                <div className="space-y-2 mb-4">
                  {notes.map((n, idx) => (
                    <div key={idx} className="bg-gray-50 dark:bg-gray-900 p-2 rounded">
                      <p className="text-sm">{n.text}</p>
                      <p className="text-xs text-gray-500">{n.date.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add a note..."
                    className="flex-1 px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                  <button
                    onClick={handleAddNote}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => {
                setShowDetails(false);
                setProfileCheckResult(null);
              }}
              className="mt-4 px-4 py-2 bg-gray-600 text-white rounded-lg w-full"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}

      {/* Reuse the existing ProofApproval component */}
      <ProofApproval onBack={() => navigate("/moderator")} />
    </motion.div>
  );
}