
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { runPythonCode, runSQLQuery } from "@/utils/codeSandbox";

interface UseCodeExecutionProps {
  onComplete?: (challengeId: string) => void;
}

export const useCodeExecution = ({ onComplete }: UseCodeExecutionProps = {}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const { toast } = useToast();

  const checkTestCases = (output: string, testCases: any[]): boolean => {
    if (!output || !testCases || testCases.length === 0) return false;
    
    let allPassed = true;
    
    for (const testCase of testCases) {
      if (!testCase.expectedOutput || !output.includes(testCase.expectedOutput)) {
        console.log(`Test case failed. Expected to contain: "${testCase.expectedOutput}", but got: "${output}"`);
        allPassed = false;
        break;
      }
    }
    
    return allPassed;
  };

  const runCode = async (code: string, language: "python" | "sql", currentChallenge: any) => {
    if (!currentChallenge) {
      console.error("No challenge provided to runCode");
      return;
    }
    
    setIsRunning(true);
    setOutput("");
    setHasError(false);
    setChallengeCompleted(false); // Reset completion status
    
    try {
      console.log("Running code:", code);
      console.log("Language:", language);
      console.log("Challenge ID:", currentChallenge?.id);
      console.log("Test cases:", currentChallenge?.testCases);
      
      const result = language === "python" 
        ? await runPythonCode(code)
        : await runSQLQuery(code);
      
      console.log("Execution result:", result);
      setOutput(result.output);
      setHasError(result.error);
      
      const allTestsPassed = !result.error && checkTestCases(result.output, currentChallenge?.testCases);
      console.log("All tests passed?", allTestsPassed);
      
      setChallengeCompleted(allTestsPassed);
      
      if (allTestsPassed) {
        toast({
          title: "Challenge completed! 🎉",
          description: "Congratulations! You've successfully completed this challenge.",
          variant: "default",
        });
        
        if (onComplete) {
          onComplete(currentChallenge.id);
        }
      }
    } catch (error) {
      console.error("Error running code:", error);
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
