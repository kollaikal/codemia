
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { isLoggedInSync } from "@/lib/utils";
import CertificateDialog from "@/components/CertificateDialog";
import { DarkModeProps } from "@/types/common";
import { useChallenge } from "@/hooks/use-challenge";
import { useCodeExecution } from "@/hooks/use-code-execution";
import PracticeLayout from "@/components/practice/PracticeLayout";
import PracticeHeader from "@/components/practice/PracticeHeader";
import ChallengeContainer from "@/components/practice/ChallengeContainer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, Trophy, ArrowRight } from "lucide-react";

const Practice: React.FC<DarkModeProps> = ({ toggleDarkMode, isDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [showCertificate, setShowCertificate] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [challengeId, setChallengeId] = useState<string | null>(null);
  
  // Parse URL parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const langParam = params.get('language');
    const diffParam = params.get('difficulty');
    const idParam = params.get('challengeId');
    
    if (langParam && (langParam === 'python' || langParam === 'sql')) {
      setInitialLanguage(langParam as "python" | "sql");
    }
    
    if (diffParam && (diffParam === 'easy' || diffParam === 'medium' || diffParam === 'hard')) {
      setInitialDifficulty(diffParam as "easy" | "medium" | "hard");
    }
    
    if (idParam) {
      setChallengeId(idParam);
    }
  }, [location]);

  // Initial state for language and difficulty
  const [initialLanguage, setInitialLanguage] = useState<"python" | "sql">("python");
  const [initialDifficulty, setInitialDifficulty] = useState<"easy" | "medium" | "hard">("easy");

  // Authentication check
  useEffect(() => {
    const isAuthenticated = isLoggedInSync();
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to access the practice page.",
        variant: "destructive",
      });
      navigate("/login");
    }
  }, [navigate, toast]);

  // Use our custom hooks
  const {
    language,
    setLanguage,
    difficulty,
    setDifficulty,
    currentChallenge,
    code,
    setCode,
    isPremiumUser,
    stats,
    loadRandomChallenge,
    markChallengeCompleted
  } = useChallenge(initialLanguage, initialDifficulty, challengeId);

  const {
    isRunning,
    output,
    hasError,
    challengeCompleted,
    runCode
  } = useCodeExecution({
    onComplete: (completedId) => {
      if (currentChallenge) {
        console.log(`Challenge completed: ${completedId}`);
        markChallengeCompleted(completedId);
        setShowCelebration(true);
      }
    }
  });

  // Update URL when language or difficulty changes
  const handleLanguageChange = (value: "python" | "sql") => {
    console.log(`Practice component: Language changed to ${value}`);
    const params = new URLSearchParams(location.search);
    params.set('language', value);
    navigate(`/practice?${params.toString()}`);
    setLanguage(value);
  };

  const handleDifficultyChange = (value: "easy" | "medium" | "hard") => {
    console.log(`Practice component: Difficulty changed to ${value}`);
    const params = new URLSearchParams(location.search);
    params.set('difficulty', value);
    navigate(`/practice?${params.toString()}`);
    setDifficulty(value);
  };

  // Run code handler
  const handleRunCode = () => {
    runCode(code, language, currentChallenge);
  };

  // Handle proceeding to next challenge after completion
  const handleNextChallenge = () => {
    setShowCelebration(false);
    loadRandomChallenge();
  };

  return (
    <PracticeLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
      <PracticeHeader 
        stats={stats}
        isPremiumUser={isPremiumUser}
      />
      
      <ChallengeContainer
        language={language}
        difficulty={difficulty}
        currentChallenge={currentChallenge}
        code={code}
        isRunning={isRunning}
        output={output}
        hasError={hasError}
        challengeCompleted={challengeCompleted}
        onLanguageChange={handleLanguageChange}
        onDifficultyChange={handleDifficultyChange}
        onCodeChange={setCode}
        onRunCode={handleRunCode}
        onLoadNewChallenge={loadRandomChallenge}
        onShowCertificate={() => setShowCertificate(true)}
      />
      
      <CertificateDialog 
        isOpen={showCertificate}
        onOpenChange={setShowCertificate}
        courseName={`${language.toUpperCase()} Programming`}
        difficulty={difficulty}
      />
      
      {/* Success Celebration Dialog */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-900 dark:to-slate-950 border-2 border-indigo-300 dark:border-indigo-800">
          <DialogHeader>
            <div className="flex justify-center mb-2">
              <div className="rounded-full p-3 bg-green-100 dark:bg-green-900">
                <Trophy className="h-8 w-8 text-yellow-500" />
              </div>
            </div>
            <DialogTitle className="text-center text-xl">Challenge Completed! 🎉</DialogTitle>
            <DialogDescription className="text-center">
              <div className="py-3 flex justify-center">
                <Sparkles className="h-5 w-5 text-yellow-500 animate-pulse" />
                <span className="mx-2 font-medium text-md">
                  +{difficulty === "easy" ? 10 : difficulty === "medium" ? 25 : 50} XP earned
                </span>
                <Sparkles className="h-5 w-5 text-yellow-500 animate-pulse" />
              </div>
              <p className="mt-2">You've successfully solved this challenge. Ready for the next one?</p>
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center mt-4 space-x-4">
            <Button
              variant="outline"
              onClick={() => setShowCertificate(true)}
              className="flex items-center gap-2 border-indigo-300 dark:border-indigo-700"
            >
              <Trophy className="h-4 w-4 text-yellow-500" />
              View Certificate
            </Button>
            <Button 
              onClick={handleNextChallenge}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
              Next Challenge
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PracticeLayout>
  );
};

export default Practice;
