
import { ChallengeStats } from "@/hooks/use-challenge";
import ChallengeStatus from "@/components/practice/ChallengeStatus";

interface PracticeHeaderProps {
  stats: ChallengeStats;
  isPremiumUser: boolean;
}

const PracticeHeader = ({ stats, isPremiumUser }: PracticeHeaderProps) => {
  return (
    <div className="mb-8 space-y-2">
      <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Practice Coding</h1>
      <p className="text-muted-foreground">
        Enhance your coding skills by solving SQL and Python challenges.
      </p>
      <ChallengeStatus stats={stats} isPremiumUser={isPremiumUser} />
    </div>
  );
};

export default PracticeHeader;
