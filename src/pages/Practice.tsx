
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificateDialog from "@/components/CertificateDialog";
import { DarkModeProps } from "@/types/common";
import { getRandomChallenge, getChallengeStats } from "@/data/challenges";
import { isLoggedInSync, getUserSubscriptionStatus } from "@/lib/utils";
import { runPythonCode, runSQLQuery } from "@/utils/codeSandbox";

import ChallengeSettings from "@/components/practice/ChallengeSettings";
import ChallengeInstructions from "@/components/practice/ChallengeInstructions";
import ChallengeStatus from "@/components/practice/ChallengeStatus";
import ChallengeCard from "@/components/practice/ChallengeCard";
import OutputCard from "@/components/practice/OutputCard";
import AIFeedback from "@/components/practice/AIFeedback";

const Practice = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [language, setLanguage] = useState<"python" | "sql">("python");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const { toast } = useToast();
  const [code, setCode] = useState("");
  const [showCertificate, setShowCertificate] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<any>(null);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [stats, setStats] = useState({
    availableCount: 0,
    totalCount: 0,
    freeCount: 0,
    premiumCount: 0
  });

  // Extract URL parameters when component mounts
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const langParam = params.get('language');
    const diffParam = params.get('difficulty');
    const idParam = params.get('challengeId');
    
    if (langParam && (langParam === 'python' || langParam === 'sql')) {
      setLanguage(langParam);
    }
    
    if (diffParam && (diffParam === 'easy' || diffParam === 'medium' || diffParam === 'hard')) {
      setDifficulty(diffParam);
    }
    
    if (idParam) {
      setChallengeId(idParam);
    }
  }, [location]);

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
    // Check if user is premium from their subscription status
    const subscription = getUserSubscriptionStatus();
    setIsPremiumUser(subscription === "premium");
    setStats(getChallengeStats(subscription === "premium"));
  }, []);

  useEffect(() => {
    // Reset challenge state when language or difficulty changes
    loadRandomChallenge();
  }, [language, difficulty, isPremiumUser, challengeId]);

  const loadRandomChallenge = () => {
    // If we have a specific challengeId, we could use it to load a specific challenge
    // Currently just using the random challenge generator with the selected language and difficulty
    const challenge = getRandomChallenge(language, difficulty, isPremiumUser);
    setCurrentChallenge(challenge);
    setCode(challenge.initialCode);
    setOutput("");
    setChallengeCompleted(false);
  };

  const handleLanguageChange = (value: "python" | "sql") => {
    // Update URL when language changes
    const params = new URLSearchParams(location.search);
    params.set('language', value);
    navigate(`/practice?${params.toString()}`);
    setLanguage(value);
  };

  const handleDifficultyChange = (value: "easy" | "medium" | "hard") => {
    // Update URL when difficulty changes
    const params = new URLSearchParams(location.search);
    params.set('difficulty', value);
    navigate(`/practice?${params.toString()}`);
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
        ? await runPythonCode(code)
        : await runSQLQuery(code);
      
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
      }
    } catch (error) {
      setOutput(`Unexpected error: ${error instanceof Error ? error.message : String(error)}`);
      setHasError(true);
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
                onRun={runCode}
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
