
import { CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Play, Award } from "lucide-react";

interface ChallengeInstructionsProps {
  challenge: any;
  isRunning: boolean;
  challengeCompleted: boolean;
  onRunCode: () => void;
  onLoadNewChallenge: () => void;
  onShowCertificate: () => void;
}

const ChallengeInstructions = ({
  challenge,
  isRunning,
  challengeCompleted,
  onRunCode,
  onLoadNewChallenge,
  onShowCertificate,
}: ChallengeInstructionsProps) => {
  if (!challenge) return null;
  
  return (
    <CardFooter className="flex-col space-y-4">
      <div className="w-full p-4 rounded-lg bg-muted">
        <h3 className="font-medium mb-2 flex items-center gap-1">
          <BookOpen className="h-4 w-4" />
          Instructions
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{challenge.description}</p>
        <div className="text-xs text-muted-foreground border-t pt-2 mt-2">
          <div className="font-medium mb-1">Example Output:</div>
          <pre className="bg-muted p-2 rounded text-xs whitespace-pre-wrap">
            {challenge.testCases[0].expectedOutput}
          </pre>
        </div>
      </div>
      
      <Button 
        onClick={onRunCode} 
        className="w-full" 
        disabled={isRunning}
      >
        {isRunning ? (
          <>Running...</>
        ) : (
          <>
            <Play className="mr-2 h-4 w-4" />
            Run Code
          </>
        )}
      </Button>
      
      <Button 
        onClick={onLoadNewChallenge}
        variant="outline" 
        className="w-full"
      >
        Load New Challenge
      </Button>
      
      {challengeCompleted && (
        <Button 
          onClick={onShowCertificate} 
          variant="outline" 
          className="w-full flex items-center gap-2"
        >
          <Award className="h-4 w-4 text-yellow-500" />
          View Certificate
        </Button>
      )}
    </CardFooter>
  );
};

export default ChallengeInstructions;
