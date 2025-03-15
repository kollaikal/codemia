
import { Lock } from "lucide-react";

interface ChallengeStatusProps {
  stats: {
    availableCount: number;
    totalCount: number;
    freeCount: number;
    premiumCount: number;
  };
  isPremiumUser: boolean;
}

const ChallengeStatus = ({ stats, isPremiumUser }: ChallengeStatusProps) => {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <span className="text-sm">Access to:</span>
      <span className="text-sm bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
        {stats.freeCount} Free Challenges
      </span>
      {isPremiumUser ? (
        <span className="text-sm bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
          {stats.premiumCount} Premium Challenges
        </span>
      ) : (
        <span className="text-sm bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full flex items-center">
          <Lock className="h-3 w-3 mr-1" />
          {stats.premiumCount} Premium Challenges
        </span>
      )}
    </div>
  );
};

export default ChallengeStatus;
