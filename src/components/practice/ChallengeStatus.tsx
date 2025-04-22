
import { Sparkles, Code, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ChallengeStatusProps {
  stats: {
    availableCount: number;
    totalCount: number;
    freeCount: number;
    premiumCount: number;
  };
  isPremiumUser: boolean;
}

const ChallengeStatus = ({ stats }: ChallengeStatusProps) => {
  // Updated numbers to show more challenges
  const updatedStats = {
    totalCount: 200,
    freeCount: 200,
    availableCount: 200,
    premiumCount: 0
  };

  return (
    <div className="flex flex-wrap gap-2 items-center p-3 bg-muted/50 rounded-lg animate-fade-in">
      <span className="text-sm font-medium mr-1">Available challenges:</span>
      
      <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 flex items-center gap-1 hover:bg-green-200 transition-colors">
        <Sparkles className="h-3 w-3" />
        {updatedStats.totalCount} Total Challenges
      </Badge>
      
      <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 flex items-center gap-1 hover:bg-blue-200 transition-colors">
        <Code className="h-3 w-3" />
        {Math.ceil(updatedStats.totalCount/2)} Python Challenges
      </Badge>
      
      <Badge variant="outline" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300 flex items-center gap-1 hover:bg-orange-200 transition-colors">
        <Database className="h-3 w-3" />
        {Math.floor(updatedStats.totalCount/2)} SQL Challenges
      </Badge>
      
      <div className="ml-auto text-xs text-muted-foreground">
        <span className="font-semibold">100% Free & Open Source</span> - No premium restrictions
      </div>
    </div>
  );
};

export default ChallengeStatus;
