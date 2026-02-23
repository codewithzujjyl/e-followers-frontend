// src/hooks/useFollow.js
import { useDispatch, useSelector } from "react-redux";
import { 
  fetchTasks,
  submitProof,
  verifyTask,
  checkFollowStatus,
  clearError,
  resetTasks,
  updateStats,
  addProof,
  completeTask
} from "../store/followSlice";

export const useFollow = () => {
  const dispatch = useDispatch();
  const { 
    tasks, 
    completedTasks, 
    pendingVerification, 
    proofs, 
    loading, 
    error, 
    stats 
  } = useSelector((state) => state.follow);

  const getTasks = (planId) => dispatch(fetchTasks(planId));
  const uploadProof = (taskId, file, userId) => dispatch(submitProof({ taskId, file, userId }));
  const verifyTaskAction = (taskId, verificationId) => dispatch(verifyTask({ taskId, verificationId }));
  const checkFollow = (taskId, userId) => dispatch(checkFollowStatus({ taskId, userId }));
  const resetFollowTasks = () => dispatch(resetTasks());
  const updateFollowStats = () => dispatch(updateStats());
  const saveProof = (taskId, file) => dispatch(addProof({ taskId, file }));
  const markComplete = (taskId) => dispatch(completeTask(taskId));
  const clearFollowError = () => dispatch(clearError());

  const completedCount = Object.keys(completedTasks).length;
  const pendingCount = Object.keys(pendingVerification).length;

  return {
    tasks,
    completedTasks,
    pendingVerification,
    proofs,
    loading,
    error,
    stats,
    completedCount,
    pendingCount,
    getTasks,
    uploadProof,
    verifyTask: verifyTaskAction,
    checkFollow,
    resetFollowTasks,
    updateFollowStats,
    saveProof,
    markComplete,
    clearFollowError,
  };
};