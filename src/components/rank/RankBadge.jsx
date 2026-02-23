import { CheckCircle } from "lucide-react";

export default function RankBadge({ rank, verified = false, showIcon = true }) {
  const getRankStyles = (rank) => {
    switch(rank?.toUpperCase()) {
      case 'PLATINUM':
        return 'bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white animate-pulse shadow-lg shadow-purple-500/50';
      case 'GOLD':
        return 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-lg shadow-yellow-500/30';
      case 'SILVER':
        return 'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800';
      case 'BRONZE':
        return 'bg-gradient-to-r from-amber-600 to-amber-700 text-white';
      default:
        return 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${getRankStyles(rank)}`}>
      {showIcon && (
        <span>
          {rank === 'PLATINUM' && '👑'}
          {rank === 'GOLD' && '⭐'}
          {rank === 'SILVER' && '🥈'}
          {rank === 'BRONZE' && '🥉'}
        </span>
      )}
      {rank || 'UNRANKED'}
      {verified && (
        <CheckCircle className="w-3 h-3 ml-1 text-white" />
      )}
    </span>
  );
}