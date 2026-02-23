// src/hooks/useRank.js
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaderboard, updateUserRank, clearRankError } from "../store/rankSlice";

export const useRank = () => {
  const dispatch = useDispatch();
  const { leaderboard, loading, error } = useSelector((state) => state.rank);

  const getLeaderboard = () => dispatch(fetchLeaderboard());
  const updateRank = (userId) => dispatch(updateUserRank(userId));
  const clearError = () => dispatch(clearRankError());

  // Get current user's rank from auth context
  const { user } = useSelector((state) => state.auth);
  const userRankData = leaderboard.find(u => u.id === user?.id);

  return {
    leaderboard,
    userRank: userRankData?.rank,
    userScore: userRankData?.rankScore,
    loading,
    error,
    getLeaderboard,
    updateRank,
    clearError,
  };
};