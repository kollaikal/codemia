
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, RotateCw, Trophy } from "lucide-react";
import CodeEditor from "@/components/CodeEditor";
import ChallengeInstructions from "./ChallengeInstructions";
import ChallengeSettings from "./ChallengeSettings";
import AIFeedback from "./AIFeedback";
import OutputCard from "./OutputCard";

interface ChallengeContainerProps {
  language: "python" | "sql";
  difficulty: "easy" | "medium" | "hard";
  currentChallenge: any;
  code: string;
  isRunning: boolean;
  output: string;
  hasError: boolean;
  challengeCompleted: boolean;
  onLanguageChange: (language: "python" | "sql") => void;
  onDifficultyChange: (difficulty: "easy" | "medium" | "hard") => void;
  onCodeChange: (code: string) => void;
  onRunCode: () => void;
  onLoadNewChallenge: () => void;
  onShowCertificate: () => void;
}

const ChallengeContainer = ({
  language,
  difficulty,
  currentChallenge,
  code,
  isRunning,
  output,
  hasError,
  challengeCompleted,
  onLanguageChange,
  onDifficultyChange,
  onCodeChange,
  onRunCode,
  onLoadNewChallenge,
  onShowCertificate,
}: ChallengeContainerProps) => {
  const [showAIFeedback, setShowAIFeedback] = useState(true);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <ChallengeSettings
            language={language}
            difficulty={difficulty}
            onLanguageChange={onLanguageChange}
            onDifficultyChange={onDifficultyChange}
          />
          
          <Card className="mt-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl flex justify-between items-center">
                <span>Challenge</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onLoadNewChallenge}
                  disabled={isRunning}
                  title="New Challenge"
                >
                  <RotateCw className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChallengeInstructions challenge={currentChallenge} />
            </CardContent>
          </Card>

          {challengeCompleted && (
            <Button
              onClick={onShowCertificate}
              className="mt-6 w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700"
            >
              <Trophy className="mr-2 h-4 w-4" />
              View Certificate
            </Button>
          )}
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-xl">Solution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <CodeEditor
                  language={language}
                  code={code}
                  onChange={onCodeChange}
                  height="350px"
                />

                <Button
                  onClick={onRunCode}
                  disabled={isRunning}
                  className="w-full"
                >
                  {isRunning ? (
                    <div className="flex items-center">
                      <div className="animate-spin mr-2 h-4 w-4 border-2 border-gray-200 border-t-blue-500 rounded-full"></div>
                      Running...
                    </div>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Run Code
                    </>
                  )}
                </Button>
                
                <OutputCard 
                  output={output}
                  isRunning={isRunning}
                  hasError={hasError}
                  challengeCompleted={challengeCompleted}
                />
                
                {showAIFeedback && (
                  <AIFeedback
                    code={code}
                    language={language}
                    output={output}
                    hasError={hasError}
                    isRunning={isRunning}
                    testsPassed={challengeCompleted}
                    currentChallenge={currentChallenge}
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ChallengeContainer;
