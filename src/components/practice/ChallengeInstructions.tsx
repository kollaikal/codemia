
import React from "react";
import { Badge } from "@/components/ui/badge";

interface ChallengeInstructionsProps {
  challenge: any;
}

const ChallengeInstructions = ({ challenge }: ChallengeInstructionsProps) => {
  if (!challenge) {
    return <div className="text-muted-foreground">Loading challenge...</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">{challenge.title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{challenge.description}</p>
      </div>

      {challenge.hints && challenge.hints.length > 0 && (
        <div>
          <h4 className="text-sm font-medium mb-2">Hints:</h4>
          <div className="space-y-2">
            {challenge.hints.map((hint: string, index: number) => (
              <div key={index} className="text-xs p-2 bg-muted/50 rounded-md">
                {hint}
              </div>
            ))}
          </div>
        </div>
      )}

      {challenge.examples && (
        <div>
          <h4 className="text-sm font-medium mb-2">Example:</h4>
          <div className="text-xs font-mono p-2 bg-muted/50 rounded-md">
            {challenge.examples}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallengeInstructions;
