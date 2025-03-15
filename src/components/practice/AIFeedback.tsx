import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lightbulb, CheckCircle, ThumbsUp } from "lucide-react";

interface AIFeedbackProps {
  code: string;
  language: "python" | "sql";
  output: string;
  hasError: boolean;
  isRunning: boolean;
  testsPassed: boolean;
}

const AIFeedback = ({ code, language, output, hasError, isRunning, testsPassed }: AIFeedbackProps) => {
  const [feedback, setFeedback] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [feedbackType, setFeedbackType] = useState<"error" | "improvement" | "success">("improvement");
  const [lastAnalyzedCode, setLastAnalyzedCode] = useState<string>("");

  useEffect(() => {
    // Only generate feedback when code has run, is not currently running,
    // and the code has changed since the last analysis
    if (output && !isRunning && code && code !== lastAnalyzedCode) {
      generateFeedback();
      setLastAnalyzedCode(code);
    }
  }, [output, isRunning, code, hasError, testsPassed]);

  const generateFeedback = async () => {
    setIsGenerating(true);
    
    try {
      // Simple algorithm to generate feedback based on code and output
      if (hasError) {
        setFeedbackType("error");
        const feedback = await analyzeError(output, code, language);
        setFeedback(feedback);
      } else if (testsPassed) {
        setFeedbackType("success");
        const optimizationFeedback = await analyzeForOptimization(code, language);
        if (optimizationFeedback) {
          setFeedback(optimizationFeedback);
        } else {
          setFeedback("Great job! Your code is working correctly and appears to be well-optimized.");
        }
      } else {
        setFeedbackType("improvement");
        const logic = await analyzeLogic(code, output, language);
        setFeedback(logic);
      }
    } catch (error) {
      console.error("Error generating feedback:", error);
      setFeedback("Unable to generate feedback at this time.");
    } finally {
      setIsGenerating(false);
    }
  };

  const analyzeError = async (errorOutput: string, code: string, language: "python" | "sql"): Promise<string> => {
    // Simple error analysis
    if (language === "python") {
      if (errorOutput.includes("Syntax error")) {
        return `It looks like you have a syntax error in your code. Check for ${errorOutput.toLowerCase()}.`;
      } else if (errorOutput.includes("TypeError")) {
        return "There's a type error in your code. Make sure you're using compatible data types in your operations.";
      } else {
        return `Your code has an error: ${errorOutput}. Try reviewing your logic and syntax.`;
      }
    } else { // SQL
      if (errorOutput.includes("Syntax error")) {
        return `There's a syntax error in your SQL query: ${errorOutput.toLowerCase()}. Check your SQL statement syntax.`;
      } else {
        return `Your SQL query has an error: ${errorOutput}. Verify your table names and query structure.`;
      }
    }
  };

  const analyzeForOptimization = async (code: string, language: "python" | "sql"): Promise<string> => {
    // Simple optimization suggestions
    if (language === "python") {
      if (code.includes("for") && code.includes("append") && !code.includes("list comprehension")) {
        return "Consider using list comprehensions instead of for loops with append for better readability and performance.";
      } else if (code.includes("if") && code.includes("==") && code.includes("True")) {
        return "Instead of 'if x == True:', you can simply use 'if x:' for cleaner code.";
      } else if (code.includes("print(") && code.includes("+") && code.includes("str(")) {
        return "Consider using f-strings for cleaner string formatting instead of concatenation.";
      }
    } else { // SQL
      if (code.includes("SELECT *") && !code.includes("WHERE")) {
        return "Consider selecting only the specific columns you need instead of using 'SELECT *' for better performance.";
      } else if (code.toLowerCase().includes("select") && !code.toLowerCase().includes("limit") && !code.toLowerCase().includes("where")) {
        return "Consider adding a LIMIT clause to your query if you don't need all rows.";
      }
    }
    
    // No obvious optimization needed
    return "";
  };

  const analyzeLogic = async (code: string, output: string, language: "python" | "sql"): Promise<string> => {
    // Simple logic analysis
    if (language === "python") {
      if (output.includes("[No output]") && !code.includes("print(")) {
        return "Your code doesn't have any print statements. Add print() to see your results.";
      } else if (code.includes("for") && code.includes("range") && code.includes("len")) {
        return "Consider using 'for item in items' instead of 'for i in range(len(items))' for cleaner code.";
      }
    } else { // SQL
      if (output.includes("no results") && code.toLowerCase().includes("where")) {
        return "Your query returned no results. Check your WHERE conditions to ensure they're not too restrictive.";
      }
    }
    
    return "Your code runs without errors but may not be producing the expected output. Check your logic.";
  };

  // If there's no feedback yet, or if we're generating it, show a loading state
  if (!feedback || isGenerating) {
    return (
      <Card className="mt-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center">
            <Lightbulb className="h-5 w-5 mr-2 text-yellow-500" />
            AI Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {isGenerating ? "Analyzing your code..." : "Run your code to get AI feedback"}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center">
          {feedbackType === "error" && <Lightbulb className="h-5 w-5 mr-2 text-yellow-500" />}
          {feedbackType === "improvement" && <Lightbulb className="h-5 w-5 mr-2 text-blue-500" />}
          {feedbackType === "success" && <CheckCircle className="h-5 w-5 mr-2 text-green-500" />}
          AI Feedback
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm">
          {feedback}
        </p>
      </CardContent>
    </Card>
  );
};

export default AIFeedback;
