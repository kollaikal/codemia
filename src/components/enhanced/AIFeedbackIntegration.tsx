import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Loader2, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface AIFeedbackIntegrationProps {
  code: string;
  language: 'python' | 'typescript' | 'c' | 'cpp' | 'javascript';
  lessonId?: number;
}

const AIFeedbackIntegration: React.FC<AIFeedbackIntegrationProps> = ({
  code,
  language,
  lessonId
}) => {
  const [feedback, setFeedback] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'code_review' | 'hint' | 'explanation' | 'debugging'>('code_review');
  const { toast } = useToast();

  const handleGetFeedback = async () => {
    if (!code.trim()) {
      toast({
        title: 'No Code',
        description: 'Please write some code first to get AI feedback.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setFeedback('');

    try {
      const { data, error } = await supabase.functions.invoke('ai-coding-tutor', {
        body: {
          code,
          language,
          lessonId,
          feedbackType
        }
      });

      if (error) {
        throw error;
      }

      setFeedback(data.feedback);
      
      toast({
        title: 'AI Feedback Generated',
        description: 'Your personalized feedback is ready!',
      });

    } catch (error) {
      console.error('Error getting AI feedback:', error);
      toast({
        title: 'Feedback Error',
        description: 'Unable to generate feedback. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getFeedbackTypeConfig = () => {
    switch (feedbackType) {
      case 'code_review':
        return {
          icon: <CheckCircle className="h-4 w-4" />,
          label: 'Code Review',
          description: 'Get comprehensive feedback on your code quality'
        };
      case 'hint':
        return {
          icon: <Sparkles className="h-4 w-4" />,
          label: 'Hint',
          description: 'Get a helpful hint without spoiling the solution'
        };
      case 'explanation':
        return {
          icon: <Brain className="h-4 w-4" />,
          label: 'Explanation',
          description: 'Understand how your code works'
        };
      case 'debugging':
        return {
          icon: <AlertCircle className="h-4 w-4" />,
          label: 'Debug Help',
          description: 'Find and fix issues in your code'
        };
    }
  };

  const config = getFeedbackTypeConfig();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          AI-Powered Feedback
          <Badge variant="secondary" className="ml-auto">
            Horizon Beta
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {['code_review', 'hint', 'explanation', 'debugging'].map((type) => (
            <Button
              key={type}
              variant={feedbackType === type ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFeedbackType(type as any)}
              className="text-xs"
            >
              {type === 'code_review' && <CheckCircle className="h-3 w-3 mr-1" />}
              {type === 'hint' && <Sparkles className="h-3 w-3 mr-1" />}
              {type === 'explanation' && <Brain className="h-3 w-3 mr-1" />}
              {type === 'debugging' && <AlertCircle className="h-3 w-3 mr-1" />}
              {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Button>
          ))}
        </div>

        <div className="text-sm text-muted-foreground mb-3">
          {config.description}
        </div>

        <Button 
          onClick={handleGetFeedback} 
          disabled={isLoading || !code.trim()}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Analyzing Code...
            </>
          ) : (
            <>
              {config.icon}
              <span className="ml-2">Get {config.label}</span>
            </>
          )}
        </Button>

        {feedback && (
          <Card className="bg-muted/20 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-start gap-2 mb-2">
                <Brain className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm font-medium">AI Feedback</div>
              </div>
              <div className="text-sm leading-relaxed whitespace-pre-wrap">
                {feedback}
              </div>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
                <div className="text-xs text-muted-foreground">
                  Powered by OpenRouter Horizon Beta
                </div>
                <Badge variant="outline" className="text-xs">
                  {language.toUpperCase()}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
};

export default AIFeedbackIntegration;