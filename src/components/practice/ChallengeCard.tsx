
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeEditor from "@/components/CodeEditor";
import { Code } from "lucide-react";

interface ChallengeCardProps {
  challenge: any;
  difficulty: "easy" | "medium" | "hard";
  language: "python" | "sql";
  code: string;
  onCodeChange: (code: string) => void;
  onRun?: () => void;
}

const ChallengeCard = ({ 
  challenge, 
  difficulty, 
  language, 
  code, 
  onCodeChange,
  onRun
}: ChallengeCardProps) => {
  const difficultyColor = {
    easy: "bg-green-500",
    medium: "bg-yellow-500",
    hard: "bg-red-500",
  };

  return (
    <Card className="shadow-md h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg flex items-center gap-2">
            <Code className="h-5 w-5" />
            {challenge?.title || "Challenge"}
          </CardTitle>
          <Badge className={`${difficultyColor[difficulty]} hover:${difficultyColor[difficulty]}`}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CodeEditor 
          language={language}
          code={code}
          onChange={onCodeChange}
          height="300px"
          premium={challenge?.isPremium}
          onRun={onRun}
          autoRun={true}
        />
      </CardContent>
    </Card>
  );
};

export default ChallengeCard;
