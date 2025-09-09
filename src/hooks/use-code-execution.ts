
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
    
    // Check if all test cases pass
    for (const testCase of testCases) {
      if (!testCase.expectedOutput) continue;
      
      // For exact match, trim whitespace and compare
      const cleanExpected = testCase.expectedOutput.trim();
      const cleanOutput = output.trim();
      
      // Check if the output contains the expected output
      if (!cleanOutput.includes(cleanExpected)) {
        console.log(`Test case failed. Expected to contain: "${cleanExpected}", but got: "${cleanOutput}"`);
        return false;
      }
    }
    
    return true; // All test cases passed
  };

  const runCode = async (code: string, language: "python" | "typescript" | "c" | "cpp" | "javascript", currentChallenge: any) => {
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
      
      // For now, only Python is supported for execution
      const result = await runPythonCode(code);
      
      console.log("Execution result:", result);
      setOutput(result.output);
      setHasError(result.error);
      
      // Check if the code has any execution errors first
      if (result.error) {
        setChallengeCompleted(false);
        return;
      }
      
      // Only check test cases if there are no errors
      const allTestsPassed = checkTestCases(result.output, currentChallenge?.testCases);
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
      } else if (!result.error) {
        // If code executed without errors but tests didn't pass
        toast({
          title: "Tests failed",
          description: "Your code ran, but it didn't produce the expected output. Try again!",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error running code:", error);
      setOutput(`Unexpected error: ${error instanceof Error ? error.message : String(error)}`);
      setHasError(true);
      setChallengeCompleted(false);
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
