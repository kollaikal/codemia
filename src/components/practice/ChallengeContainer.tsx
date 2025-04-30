
import ChallengeSettings from "@/components/practice/ChallengeSettings";
import ChallengeInstructions from "@/components/practice/ChallengeInstructions";
import ChallengeCard from "@/components/practice/ChallengeCard";
import OutputCard from "@/components/practice/OutputCard";
import AIFeedback from "@/components/practice/AIFeedback";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";

interface ChallengeContainerProps {
  language: "python" | "sql";
  difficulty: "easy" | "medium" | "hard";
  currentChallenge: any;
  code: string;
  isRunning: boolean;
  output: string;
  hasError: boolean;
  challengeCompleted: boolean;
  onLanguageChange: (value: "python" | "sql") => void;
  onDifficultyChange: (value: "easy" | "medium" | "hard") => void;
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
  onShowCertificate
}: ChallengeContainerProps) => {
  if (!currentChallenge) {
    return (
      <div className="flex justify-center items-center h-64 w-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        <p className="ml-3">Loading challenge...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1 space-y-4">
        <ChallengeSettings 
          language={language}
          difficulty={difficulty}
          onLanguageChange={onLanguageChange}
          onDifficultyChange={onDifficultyChange}
        />
        <ChallengeInstructions 
          challenge={currentChallenge}
          isRunning={isRunning}
          challengeCompleted={challengeCompleted}
          onRunCode={onRunCode}
          onLoadNewChallenge={onLoadNewChallenge}
          onShowCertificate={onShowCertificate}
        />
      </div>
      
      <div className="lg:col-span-3">
        <ResizablePanelGroup 
          direction="vertical" 
          className="min-h-[800px]"
        >
          {/* Code Editor Panel */}
          <ResizablePanel defaultSize={60}>
            <ChallengeCard 
              challenge={currentChallenge}
              difficulty={difficulty}
              language={language}
              code={code}
              onCodeChange={onCodeChange}
              onRun={onRunCode}
            />
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          {/* Output Panel */}
          <ResizablePanel defaultSize={40}>
            <div className="space-y-6">
              <OutputCard 
                output={output}
                isRunning={isRunning}
                hasError={hasError}
                language={language}
              />
              
              <AIFeedback
                code={code}
                language={language}
                output={output}
                hasError={hasError}
                isRunning={isRunning}
                testsPassed={challengeCompleted}
              />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default ChallengeContainer;
