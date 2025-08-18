import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Brain, 
  Loader2, 
  MessageCircle, 
  Lightbulb, 
  Target,
  TrendingUp,
  Clock,
  Zap 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface RealTimeTutorProps {
  code: string;
  language: string;
  lessonId?: number;
  userId?: string;
  onEngagementIncrease: () => void;
}

interface TutorMessage {
  id: string;
  type: 'hint' | 'encouragement' | 'concept' | 'challenge';
  message: string;
  timestamp: Date;
  isRead: boolean;
}

interface LearningInsight {
  concept: string;
  confidence: number;
  needsReview: boolean;
  relatedTopics: string[];
}

const RealTimeTutor: React.FC<RealTimeTutorProps> = ({
  code,
  language,
  lessonId,
  userId,
  onEngagementIncrease
}) => {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [userQuestion, setUserQuestion] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [learningInsights, setLearningInsights] = useState<LearningInsight[]>([]);
  const [sessionTime, setSessionTime] = useState(0);
  const [strugglingConcepts, setStrugglingConcepts] = useState<string[]>([]);
  const { toast } = useToast();

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time code analysis
  useEffect(() => {
    if (code.trim().length > 50) {
      analyzeCodeInRealTime();
    }
  }, [code]);

  const analyzeCodeInRealTime = useCallback(async () => {
    if (isAnalyzing) return;
    
    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-coding-tutor', {
        body: {
          code,
          language,
          lessonId,
          feedbackType: 'real_time_analysis',
          sessionData: {
            sessionTime,
            strugglingConcepts,
            previousMessages: messages.slice(-5)
          }
        }
      });

      if (error) throw error;

      // Process AI response for real-time insights
      if (data.insights) {
        setLearningInsights(data.insights);
      }

      // Add contextual messages based on code patterns
      if (data.suggestions) {
        addTutorMessage(data.suggestions, 'hint');
      }

      // Track user progress
      if (userId && data.conceptMastery) {
        await supabase.from('user_progress').upsert({
          user_id: userId,
          lesson_id: lessonId,
          current_code: code,
          ai_interactions: messages.length + 1,
          struggle_points: data.strugglePoints || {},
          mastery_level: data.masteryLevel || 0,
          last_active: new Date().toISOString()
        });
      }

    } catch (error) {
      console.error('Real-time analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, [code, language, lessonId, userId, sessionTime, strugglingConcepts, messages, isAnalyzing]);

  const addTutorMessage = (message: string, type: TutorMessage['type']) => {
    const newMessage: TutorMessage = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date(),
      isRead: false
    };
    setMessages(prev => [...prev, newMessage]);
    onEngagementIncrease();
  };

  const handleQuestionSubmit = async () => {
    if (!userQuestion.trim()) return;

    const userMsg: TutorMessage = {
      id: Date.now().toString(),
      type: 'challenge',
      message: `Q: ${userQuestion}`,
      timestamp: new Date(),
      isRead: true
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      const { data, error } = await supabase.functions.invoke('ai-coding-tutor', {
        body: {
          code,
          language,
          lessonId,
          feedbackType: 'interactive_question',
          userQuestion,
          context: {
            sessionTime,
            strugglingConcepts,
            learningInsights
          }
        }
      });

      if (error) throw error;

      addTutorMessage(data.answer, 'concept');
      
      // Track this interaction
      if (userId) {
        await supabase.from('user_ai_feedback').insert({
          user_id: userId,
          lesson_id: lessonId,
          feedback_type: 'interactive_question',
          feedback_text: data.answer,
          code_snapshot: code,
          follow_up_questions: data.followUpQuestions || []
        });
      }

    } catch (error) {
      console.error('Question submission error:', error);
      toast({
        title: 'Question Error',
        description: 'Unable to process your question. Please try again.',
        variant: 'destructive',
      });
    }

    setUserQuestion('');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Session Stats */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{formatTime(sessionTime)}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{messages.length} interactions</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">
                  {learningInsights.length} insights
                </span>
              </div>
            </div>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-primary">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-xs">AI analyzing...</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Live AI Tutor */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Your AI Coding Tutor
            <Badge variant="outline" className="ml-auto">
              <Zap className="h-3 w-3 mr-1" />
              Live
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Learning Insights */}
          {learningInsights.length > 0 && (
            <div className="p-3 bg-muted/20 rounded-lg">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                <Target className="h-4 w-4" />
                Learning Progress
              </h4>
              <div className="space-y-2">
                {learningInsights.map((insight, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{insight.concept}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-muted rounded-full">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${insight.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {insight.confidence}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Question Input */}
          <div className="flex gap-2">
            <Input
              placeholder="Ask your AI tutor anything about your code..."
              value={userQuestion}
              onChange={(e) => setUserQuestion(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleQuestionSubmit()}
            />
            <Button 
              onClick={handleQuestionSubmit}
              disabled={!userQuestion.trim()}
              size="sm"
            >
              Ask
            </Button>
          </div>

          {/* Tutor Messages */}
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {messages.length === 0 && (
              <div className="text-center py-4 text-muted-foreground">
                <Lightbulb className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Start coding and I'll provide real-time guidance!</p>
              </div>
            )}
            
            {messages.map((message) => (
              <div 
                key={message.id}
                className={`p-3 rounded-lg ${
                  message.type === 'hint' ? 'bg-blue-50 border-l-4 border-blue-500' :
                  message.type === 'encouragement' ? 'bg-green-50 border-l-4 border-green-500' :
                  message.type === 'concept' ? 'bg-purple-50 border-l-4 border-purple-500' :
                  'bg-orange-50 border-l-4 border-orange-500'
                }`}
              >
                <div className="flex items-start gap-2">
                  {message.type === 'hint' && <Lightbulb className="h-4 w-4 mt-0.5 text-blue-500" />}
                  {message.type === 'encouragement' && <TrendingUp className="h-4 w-4 mt-0.5 text-green-500" />}
                  {message.type === 'concept' && <Brain className="h-4 w-4 mt-0.5 text-purple-500" />}
                  {message.type === 'challenge' && <Target className="h-4 w-4 mt-0.5 text-orange-500" />}
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed">{message.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealTimeTutor;