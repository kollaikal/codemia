
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { runPythonCode, runSQLQuery } from "@/utils/codeSandbox";

interface UseCodeExecutionProps {
  onComplete?: () => void;
}

export const useCodeExecution = ({ onComplete }: UseCodeExecutionProps = {}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const { toast } = useToast();

  const checkTestCases = (output: string, testCases: any[]): boolean => {
    if (!output || !testCases || testCases.length === 0) return true;
    
    let allPassed = true;
    
    for (const testCase of testCases) {
      if (!output.includes(testCase.expectedOutput)) {
        allPassed = false;
        break;
      }
    }
    
    return allPassed;
  };

  const runCode = async (code: string, language: "python" | "sql", currentChallenge: any) => {
    setIsRunning(true);
    setOutput("");
    setHasError(false);
    setChallengeCompleted(false); // Reset completion status
    
    try {
      const result = language === "python" 
        ? await runPythonCode(code)
        : await runSQLQuery(code);
      
      setOutput(result.output);
      setHasError(result.error);
      
      const allTestsPassed = !result.error && checkTestCases(result.output, currentChallenge?.testCases);
      setChallengeCompleted(allTestsPassed);
      
      if (allTestsPassed) {
        toast({
          title: "Challenge completed! 🎉",
          description: "Congratulations! You've successfully completed this challenge.",
          variant: "default",
        });
        
        if (onComplete) {
          onComplete();
        }
      }
    } catch (error) {
      setOutput(`Unexpected error: ${error instanceof Error ? error.message : String(error)}`);
      setHasError(true);
    } finally {
      setIsRunning(false);
    }
  };

  return {
    isRunning,
    output,
    hasError,
    challengeCompleted,
    setChallengeCompleted,
    runCode
  };
};
