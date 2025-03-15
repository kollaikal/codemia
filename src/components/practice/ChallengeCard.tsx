
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeEditor from "@/components/CodeEditor";
import { Database, Code, Sparkles } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/hooks/use-mobile";

interface TestCase {
  input: string;
  expectedOutput: string;
  hidden?: boolean;
}

interface ChallengeCardProps {
  challenge: {
    id: string;
    title: string;
    description: string;
    category?: string;
    testCases: TestCase[];
    isPremium: boolean;
    initialCode: string;
    exampleInput?: string;
    exampleOutput?: string;
    database?: string;
  };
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
  const isMobile = useIsMobile();
  
  const difficultyColor = {
    easy: "bg-green-500",
    medium: "bg-yellow-500",
    hard: "bg-red-500",
  };
  
  const difficultyXP = {
    easy: 10,
    medium: 25,
    hard: 50,
  };

  return (
    <Card className="shadow-md h-full flex flex-col overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <CardTitle className="text-lg flex items-center gap-2">
            {language === "python" ? (
              <Code className="h-5 w-5 text-blue-500" />
            ) : (
              <Database className="h-5 w-5 text-orange-500" />
            )}
            {challenge?.title || "Challenge"}
          </CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            {challenge?.database && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="outline" className="text-xs">
                      {challenge.database}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Database: {challenge.database}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
            
            {challenge?.category && (
              <Badge variant="outline" className="text-xs">
                {challenge.category}
              </Badge>
            )}
            
            <Badge className={`${difficultyColor[difficulty]} hover:${difficultyColor[difficulty]}`}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge variant="secondary" className="flex items-center gap-1 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                    <Sparkles className="h-3 w-3" />
                    {difficultyXP[difficulty]} XP
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>
                  <p>XP awarded for solving this challenge</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="mb-4 max-h-[200px]">
          <div className="text-sm text-muted-foreground">
            <p>{challenge?.description}</p>
            
            {challenge?.exampleInput && challenge?.exampleOutput && (
              <div className="mt-3 border-t pt-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <h4 className="text-xs font-medium mb-1">Example Input:</h4>
                    <pre className="bg-muted p-2 rounded text-xs whitespace-pre-wrap overflow-x-auto">
                      {challenge.exampleInput}
                    </pre>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium mb-1">Expected Output:</h4>
                    <pre className="bg-muted p-2 rounded text-xs whitespace-pre-wrap overflow-x-auto">
                      {challenge.exampleOutput}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <CodeEditor 
          language={language}
          code={code}
          onChange={onCodeChange}
          height={isMobile ? "200px" : "300px"}
          premium={challenge?.isPremium}
          onRun={onRun}
          autoRun={false}
          placeholder={language === "python" 
            ? "# Write your Python solution here" 
            : "-- Write your SQL query here"}
        />
      </CardContent>
    </Card>
  );
};

export default ChallengeCard;
