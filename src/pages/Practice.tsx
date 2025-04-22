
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

const Practice = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [showCertificate, setShowCertificate] = useState(false);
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
    loadRandomChallenge
  } = useChallenge(initialLanguage, initialDifficulty, challengeId);

  const {
    isRunning,
    output,
    hasError,
    challengeCompleted,
    runCode
  } = useCodeExecution({
    onComplete: () => setShowCertificate(true)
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
    </PracticeLayout>
  );
};

export default Practice;
