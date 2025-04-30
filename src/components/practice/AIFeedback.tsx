
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot, AlertTriangle } from "lucide-react";

interface AIFeedbackProps {
  code: string;
  language: string;
  output: string;
  hasError: boolean;
  isRunning: boolean;
  testsPassed: boolean;
  currentChallenge: any;
}

const AIFeedback = ({
  code,
  language,
  output,
  hasError,
  isRunning,
  testsPassed,
  currentChallenge,
}: AIFeedbackProps) => {
  const [feedback, setFeedback] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [feedbackTimer, setFeedbackTimer] = useState<number>(0);

  // Reset feedback when challenge changes
  useEffect(() => {
    setFeedback("");
    setError(null);
    
    // Clear any existing timeout
    if (feedbackTimer) {
      window.clearTimeout(feedbackTimer);
    }
  }, [currentChallenge, feedbackTimer]);

  // Request AI feedback when code is run
  useEffect(() => {
    if (isRunning) {
      return;
    }

    if (!code || code.trim().length < 20) {
      return;
    }

    // Clear any existing timeout
    if (feedbackTimer) {
      window.clearTimeout(feedbackTimer);
    }

    // Set a delay before requesting feedback to avoid too many requests
    const timerId = window.setTimeout(() => {
      requestAIFeedback();
    }, 1500);

    // Store the timer ID
    setFeedbackTimer(timerId as unknown as number);

    return () => {
      if (feedbackTimer) {
        window.clearTimeout(feedbackTimer);
      }
    };
  }, [code, output, hasError, isRunning]);

  const requestAIFeedback = async () => {
    setLoading(true);
    setError(null);

    try {
      const challenge = currentChallenge ? {
        title: currentChallenge.title || "",
        description: currentChallenge.description || "",
      } : null;

      const response = await fetch("https://wcpcfqqdaeaifnaylidg.supabase.co/functions/v1/ai-feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language,
          challenge,
          output
        }),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
      } else {
        // Handle Replicate API response format
        if (data.status === 'starting' || data.status === 'processing') {
          setFeedback("AI is analyzing your code, please wait...");
          // Poll for results
          pollForResults(data.id);
        } else if (data.output) {
          setFeedback(data.output);
        } else {
          setFeedback("Sorry, I couldn't analyze your code at this time.");
        }
      }
    } catch (err) {
      console.error("Error getting AI feedback:", err);
      setError("Failed to get AI feedback. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const pollForResults = async (predictionId: string) => {
    try {
      const response = await fetch(`https://wcpcfqqdaeaifnaylidg.supabase.co/functions/v1/ai-feedback-poll?id=${predictionId}`);
      
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.status === 'succeeded' && data.output) {
        setFeedback(data.output);
      } else if (data.status === 'failed') {
        setError("AI feedback generation failed. Please try again.");
      } else {
        // Still processing, poll again after a delay
        setTimeout(() => pollForResults(predictionId), 1000);
      }
    } catch (err) {
      console.error("Error polling for AI feedback:", err);
      setError("Failed to get AI feedback. Please try again later.");
    }
  };

  if (!code || code.trim().length < 20) {
    return null;
  }

  return (
    <Card className="bg-muted/30">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
          <Bot className="h-5 w-5 mt-0.5 text-primary" />
          <div className="flex-1">
            <h3 className="text-sm font-medium mb-2">AI Feedback</h3>
            
            {loading && (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            )}
            
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-500">
                <AlertTriangle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
            
            {feedback && !loading && !error && (
              <div className="text-sm space-y-2 whitespace-pre-wrap">
                {feedback}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIFeedback;
