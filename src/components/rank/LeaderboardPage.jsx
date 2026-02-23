// src/pages/rank/LeaderboardPage.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Leaderboard from "../../components/rank/Leaderboard";
import { fetchLeaderboard } from "../../store/leaderboardSlice";

export default function LeaderboardPage() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.leaderboard);

  useEffect(() => {
    dispatch(fetchLeaderboard());
  }, [dispatch]);

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Error loading leaderboard: {error}</p>
        <button 
          onClick={() => dispatch(fetchLeaderboard())}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return <Leaderboard />;
}