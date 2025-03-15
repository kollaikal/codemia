
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificateDialog from "@/components/CertificateDialog";
import { DarkModeProps } from "@/types/common";
import { getRandomChallenge, getChallengeStats } from "@/data/challenges";
import { isLoggedInSync } from "@/lib/utils";
import { createSandbox } from "@/utils/codeSandbox";

// Import custom components
import ChallengeSettings from "@/components/practice/ChallengeSettings";
import ChallengeInstructions from "@/components/practice/ChallengeInstructions";
import ChallengeStatus from "@/components/practice/ChallengeStatus";
import ChallengeCard from "@/components/practice/ChallengeCard";
import OutputCard from "@/components/practice/OutputCard";
import AIFeedback from "@/components/practice/AIFeedback";

const Practice = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<"python" | "sql">("python");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const { toast } = useToast();
  const [code, setCode] = useState("");
  const [sandbox] = useState(createSandbox());
  const [showCertificate, setShowCertificate] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<any>(null);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [stats, setStats] = useState({
    availableCount: 0,
    totalCount: 0,
    freeCount: 0,
    premiumCount: 0
  });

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

  useEffect(() => {
    setIsPremiumUser(isLoggedInSync());
    setStats(getChallengeStats(isPremiumUser));
  }, [isPremiumUser]);

  useEffect(() => {
    loadRandomChallenge();
  }, [language, difficulty, isPremiumUser]);

  const loadRandomChallenge = () => {
    const challenge = getRandomChallenge(language, difficulty, isPremiumUser);
    setCurrentChallenge(challenge);
    setCode(challenge.initialCode);
    setOutput("");
    setChallengeCompleted(false);
  };

  const handleLanguageChange = (value: "python" | "sql") => {
    setLanguage(value);
  };

  const handleDifficultyChange = (value: "easy" | "medium" | "hard") => {
    setDifficulty(value);
  };

  const checkTestCases = (output: string): boolean => {
    if (!output || !currentChallenge) return false;
    
    const testCases = currentChallenge.testCases;
    if (!testCases || testCases.length === 0) return true;
    
    let allPassed = true;
    
    for (const testCase of testCases) {
      if (!output.includes(testCase.expectedOutput)) {
        allPassed = false;
        break;
      }
    }
    
    return allPassed;
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput("");
    setHasError(false);
    
    try {
      const result = language === "python" 
        ? await sandbox.runPython(code)
        : await sandbox.runSQL(code);
      
      setOutput(result.output);
      setHasError(result.error);
      
      const allTestsPassed = !result.error && checkTestCases(result.output);
      setChallengeCompleted(allTestsPassed);
      
      if (allTestsPassed) {
        toast({
          title: "Challenge completed! 🎉",
          description: "Congratulations! You've successfully completed this challenge.",
          variant: "default",
        });
        
        setShowCertificate(true);
      } else {
        toast({
          title: result.error ? "Execution completed with errors" : "Code executed, but not all tests passed",
          description: result.error 
            ? "Your code ran but encountered errors." 
            : "Your solution needs some work to pass all test cases.",
          variant: result.error ? "destructive" : "default",
        });
      }
    } catch (error) {
      setOutput(`Unexpected error: ${error instanceof Error ? error.message : String(error)}`);
      setHasError(true);
      
      toast({
        title: "Execution failed",
        description: "An unexpected error occurred while running your code.",
        variant: "destructive",
      });
    } finally {
      setIsRunning(false);
    }
  };

  if (!currentChallenge) {
    return <div>Loading challenges...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6 max-w-7xl">
          <div className="mb-8 space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Practice Coding</h1>
            <p className="text-muted-foreground">
              Enhance your coding skills by solving SQL and Python challenges.
            </p>
            <ChallengeStatus stats={stats} isPremiumUser={isPremiumUser} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <ChallengeSettings 
                language={language}
                difficulty={difficulty}
                onLanguageChange={handleLanguageChange}
                onDifficultyChange={handleDifficultyChange}
              />
              <ChallengeInstructions 
                challenge={currentChallenge}
                isRunning={isRunning}
                challengeCompleted={challengeCompleted}
                onRunCode={runCode}
                onLoadNewChallenge={loadRandomChallenge}
                onShowCertificate={() => setShowCertificate(true)}
              />
            </div>
            
            <div className="lg:col-span-3 space-y-6">
              <ChallengeCard 
                challenge={currentChallenge}
                difficulty={difficulty}
                language={language}
                code={code}
                onCodeChange={setCode}
              />
              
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
          </div>
        </div>
      </main>
      
      <CertificateDialog 
        isOpen={showCertificate}
        onOpenChange={setShowCertificate}
        courseName={`${language.toUpperCase()} Programming`}
        difficulty={difficulty}
      />
      
      <Footer />
    </div>
  );
};

export default Practice;
