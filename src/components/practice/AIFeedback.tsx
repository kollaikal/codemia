
import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lightbulb, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface AIFeedbackProps {
  code: string;
  language: "python" | "sql";
  output: string;
  hasError: boolean;
  isRunning: boolean;
  testsPassed: boolean;
  currentChallenge?: any;
}

const AIFeedback = ({ 
  code, 
  language, 
  output, 
  hasError, 
  isRunning, 
  testsPassed,
  currentChallenge 
}: AIFeedbackProps) => {
  const [feedback, setFeedback] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [feedbackType, setFeedbackType] = useState<"error" | "improvement" | "success">("improvement");
  const [lastAnalyzedCode, setLastAnalyzedCode] = useState<string>("");
  const [predictionId, setPredictionId] = useState<string | null>(null);
  const [pollingInterval, setPollingInterval] = useState<number | null>(null);

  useEffect(() => {
    // Only generate feedback when code has run, is not currently running,
    // and the code has changed since the last analysis
    if (output && !isRunning && code && code !== lastAnalyzedCode) {
      generateFeedback();
      setLastAnalyzedCode(code);
    }
  }, [output, isRunning, code, hasError, testsPassed]);

  // Clean up polling interval on unmount
  useEffect(() => {
    return () => {
      if (pollingInterval !== null) {
        clearInterval(pollingInterval);
      }
    };
  }, [pollingInterval]);

  // Poll for prediction status
  useEffect(() => {
    if (predictionId) {
      const interval = setInterval(async () => {
        try {
          const { data, error } = await supabase.functions.invoke('ai-feedback', {
            body: { predictionId }
          });
          
          if (error) {
            console.error("Error polling prediction:", error);
            return;
          }
          
          console.log("Prediction status:", data.status);
          
          if (data.status === "succeeded") {
            clearInterval(interval);
            setPollingInterval(null);
            setPredictionId(null);
            
            // Set appropriate feedback type
            if (hasError) {
              setFeedbackType("error");
            } else if (testsPassed) {
              setFeedbackType("success");
            } else {
              setFeedbackType("improvement");
            }
            
            setFeedback(data.output || "Feedback not available at this time.");
            setIsGenerating(false);
          } else if (data.status === "failed" || data.status === "canceled") {
            clearInterval(interval);
            setPollingInterval(null);
            setPredictionId(null);
            setIsGenerating(false);
            
            // Fallback to simple feedback
            generateSimpleFeedback();
          }
        } catch (error) {
          console.error("Error checking prediction status:", error);
        }
      }, 2000); // Check every 2 seconds
      
      setPollingInterval(interval);
    }
  }, [predictionId]);

  const generateFeedback = async () => {
    setIsGenerating(true);
    
    try {
      // Call our AI Feedback edge function
      const { data, error } = await supabase.functions.invoke('ai-feedback', {
        body: { 
          code, 
          language, 
          output,
          challenge: currentChallenge 
        }
      });
      
      if (error) {
        console.error("Error generating AI feedback:", error);
        // Fallback to simple feedback
        generateSimpleFeedback();
        return;
      }
      
      console.log("AI Feedback API response:", data);
      
      if (data.id) {
        // Store the prediction ID and wait for results
        setPredictionId(data.id);
      } else if (data.error) {
        console.error("API Error:", data.error);
        // Fallback to simple feedback
        generateSimpleFeedback();
      }
    } catch (error) {
      console.error("Error generating feedback:", error);
      // Fallback to simple feedback
      generateSimpleFeedback();
    }
  };

  const generateSimpleFeedback = () => {
    try {
      // Simple algorithm to generate feedback based on code and output
      if (hasError) {
        setFeedbackType("error");
        const errorFeedback = analyzeErrorSimple(output, code, language);
        setFeedback(errorFeedback);
      } else if (testsPassed) {
        setFeedbackType("success");
        const optimizationFeedback = analyzeForOptimizationSimple(code, language);
        if (optimizationFeedback) {
          setFeedback(optimizationFeedback);
        } else {
          setFeedback("Great job! Your code is working correctly and appears to be well-optimized.");
        }
      } else {
        setFeedbackType("improvement");
        const logic = analyzeLogicSimple(code, output, language);
        setFeedback(logic);
      }
    } catch (error) {
      console.error("Error generating simple feedback:", error);
      setFeedback("Unable to generate feedback at this time.");
    } finally {
      setIsGenerating(false);
    }
  };

  const analyzeErrorSimple = (errorOutput: string, code: string, language: "python" | "sql"): string => {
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

  const analyzeForOptimizationSimple = (code: string, language: "python" | "sql"): string => {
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

  const analyzeLogicSimple = (code: string, output: string, language: "python" | "sql"): string => {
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

  // Choose icon based on feedback type
  const getFeedbackIcon = () => {
    switch (feedbackType) {
      case "error":
        return <AlertCircle className="h-5 w-5 mr-2 text-red-500" />;
      case "improvement":
        return <Lightbulb className="h-5 w-5 mr-2 text-blue-500" />;
      case "success":
        return <CheckCircle className="h-5 w-5 mr-2 text-green-500" />;
      default:
        return <Lightbulb className="h-5 w-5 mr-2 text-blue-500" />;
    }
  };

  // If there's no feedback yet, or if we're generating it, show a loading state
  if (!feedback || isGenerating) {
    return (
      <Card className="mt-4 border-l-4 border-l-blue-500 animate-fade-in">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center">
            <Lightbulb className="h-5 w-5 mr-2 text-blue-500" />
            AI Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            {isGenerating ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin text-blue-500" />
                Generating AI feedback...
              </>
            ) : (
              "Run your code to get AI feedback"
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Border color based on feedback type
  const getBorderColor = () => {
    switch (feedbackType) {
      case "error": return "border-l-red-500";
      case "improvement": return "border-l-blue-500";
      case "success": return "border-l-green-500";
      default: return "border-l-blue-500";
    }
  };

  return (
    <Card className={`mt-4 border-l-4 ${getBorderColor()} animate-fade-in`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center">
          {getFeedbackIcon()}
          AI Feedback
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-sm leading-relaxed p-2 rounded-md bg-muted/50">
          {feedback}
        </div>
      </CardContent>
    </Card>
  );
};

export default AIFeedback;
