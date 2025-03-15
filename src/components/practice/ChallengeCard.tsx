
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeEditor from "@/components/CodeEditor";
import { Database, Code, Sparkles, Trophy, LightbulbIcon } from "lucide-react";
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

  const languageIcon = language === "python" ? (
    <Code className="h-5 w-5 text-blue-500" />
  ) : (
    <Database className="h-5 w-5 text-orange-500" />
  );

  const difficultyIcon = {
    easy: <LightbulbIcon className="h-3 w-3 mr-1" />,
    medium: <Sparkles className="h-3 w-3 mr-1" />,
    hard: <Trophy className="h-3 w-3 mr-1" />
  };

  return (
    <Card className="shadow-md h-full flex flex-col overflow-hidden border-t-4 animate-fade-in" 
      style={{ borderTopColor: difficulty === "easy" ? "#22c55e" : difficulty === "medium" ? "#eab308" : "#ef4444" }}>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <CardTitle className="text-lg flex items-center gap-2">
            {languageIcon}
            {challenge?.title || "Challenge"}
          </CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            {challenge?.database && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge variant="outline" className="text-xs hover:bg-muted/80 transition-colors">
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
              <Badge variant="outline" className="text-xs hover:bg-muted/80 transition-colors">
                {challenge.category}
              </Badge>
            )}
            
            <Badge className={`${difficultyColor[difficulty]} hover:opacity-90 transition-colors flex items-center gap-1`}>
              {difficultyIcon[difficulty]}
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge variant="secondary" className="flex items-center gap-1 bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300 transition-all hover:shadow-sm">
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
        <ScrollArea className="mb-4 max-h-[200px] pr-2">
          <div className="text-sm text-muted-foreground">
            <p className="leading-relaxed">{challenge?.description}</p>
            
            {challenge?.exampleInput && challenge?.exampleOutput && (
              <div className="mt-4 border-t pt-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-muted/50 p-3 rounded-md">
                    <h4 className="text-xs font-medium mb-2 flex items-center">
                      <span className="inline-block h-2 w-2 bg-blue-500 rounded-full mr-2"></span>
                      Example Input:
                    </h4>
                    <pre className="bg-background p-2 rounded text-xs whitespace-pre-wrap overflow-x-auto border">
                      {challenge.exampleInput}
                    </pre>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-md">
                    <h4 className="text-xs font-medium mb-2 flex items-center">
                      <span className="inline-block h-2 w-2 bg-green-500 rounded-full mr-2"></span>
                      Expected Output:
                    </h4>
                    <pre className="bg-background p-2 rounded text-xs whitespace-pre-wrap overflow-x-auto border">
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
          premium={false}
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
