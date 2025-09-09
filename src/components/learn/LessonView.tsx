
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, PlayCircle, Code, CheckCircle, BookOpen, Clock, Award, Sparkles, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getDifficultyColor } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import InteractiveLessonStep from './InteractiveLessonStep';

// Enhanced Lesson interface for AI-generated content
interface AILesson {
  title: string;
  description: string;
  level: string;
  estimatedTime: string;
  category: string;
  xp: number;
  sections: Array<{
    type: string;
    title: string;
    content: string;
    keyPoints?: string[];
    code?: string;
    language?: string;
    explanation?: string;
    challenge?: string;
    starterCode?: string;
    hints?: string[];
    solution?: string;
    questions?: Array<{
      question: string;
      options: string[];
      correct: number;
      explanation: string;
    }>;
  }>;
  practiceExercises?: Array<{
    title: string;
    description: string;
    difficulty: string;
    starterCode: string;
    solution: string;
    hints?: string[];
  }>;
  resources?: Array<{
    title: string;
    url: string;
    description: string;
  }>;
}

// Mock data for related videos
const relatedVideos = [
  {
    id: 1,
    title: "Python Functions Explained",
    url: "https://www.youtube.com/embed/9Os0o3wzS_I",
    thumbnail: "https://img.youtube.com/vi/9Os0o3wzS_I/maxresdefault.jpg",
    duration: "15:42"
  },
  {
    id: 2,
    title: "Python Data Structures",
    url: "https://www.youtube.com/embed/R-HLU9Fl5ug",
    thumbnail: "https://img.youtube.com/vi/R-HLU9Fl5ug/maxresdefault.jpg",
    duration: "22:18"
  }
];

interface LessonViewProps {
  toggleDarkMode?: () => void;
  isDarkMode?: boolean;
}

const LessonView = ({ toggleDarkMode, isDarkMode }: LessonViewProps = {}) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { toast } = useToast();
  const { user } = useAuth();
  const [completed, setCompleted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<boolean[]>([]);
  const [isGeneratingLesson, setIsGeneratingLesson] = useState(false);

  // Fetch AI-generated lesson data
  const {
    data: aiLesson,
    isLoading,
    isError,
    refetch: regenerateLesson
  } = useQuery({
    queryKey: ['ai-lesson', lessonId],
    queryFn: async () => {
      setIsGeneratingLesson(true);
      try {
        // Generate lesson topic based on lessonId or use default
        const topics = {
          '101': 'Python Variables and Data Types',
          '102': 'Python Control Flow and Loops', 
          '103': 'Python Functions and Modules',
          '201': 'Python Lists and Tuples',
          '202': 'Python Dictionaries and Sets',
          '301': 'SQL SELECT and WHERE Clauses',
          '302': 'SQL Joins and Relations'
        };
        
        const topic = topics[lessonId as keyof typeof topics] || 'Python Programming Basics';
        
        const response = await supabase.functions.invoke('ai-lesson-generator', {
          body: {
            topic,
            level: 'beginner',
            learningObjectives: ['Understand core concepts', 'Practice with examples', 'Build confidence']
          }
        });

        if (response.error) {
          throw new Error(response.error.message);
        }

        return response.data.lesson as AILesson;
      } finally {
        setIsGeneratingLesson(false);
      }
    }
  });

  // Initialize completed steps when lesson loads
  useEffect(() => {
    if (aiLesson?.sections) {
      setCompletedSteps(new Array(aiLesson.sections.length).fill(false));
    }
  }, [aiLesson]);

  const handleStepComplete = (stepIndex: number) => {
    const newCompletedSteps = [...completedSteps];
    newCompletedSteps[stepIndex] = true;
    setCompletedSteps(newCompletedSteps);
    
    // Move to next step if not the last one
    if (stepIndex < (aiLesson?.sections.length || 0) - 1) {
      setCurrentStep(stepIndex + 1);
    } else {
      // All steps completed
      handleComplete();
    }
  };

  const handleComplete = async () => {
    try {
      setCompleted(true);
      toast({
        title: "🎉 Lesson completed!",
        description: `Amazing work! You've earned ${aiLesson?.xp || 0} XP and unlocked new concepts!`,
      });
    } catch (error) {
      console.error("Error marking lesson as complete:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to mark lesson as complete.",
      });
    }
  };

  const progressPercentage = aiLesson ? 
    Math.round((completedSteps.filter(Boolean).length / aiLesson.sections.length) * 100) : 0;

  const handleRegenerateLesson = async () => {
    setCurrentStep(0);
    setCompletedSteps([]);
    setCompleted(false);
    await regenerateLesson();
  };

  if (isLoading || isGeneratingLesson) {
    return (
      <div className="container py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
              <Sparkles className="h-8 w-8 text-white animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Creating Your Perfect Lesson</h2>
            <p className="text-muted-foreground mb-8">Our AI is crafting a personalized learning experience just for you...</p>
            <div className="grid gap-4 max-w-md mx-auto">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !aiLesson) {
    return (
      <div className="container py-8">
        <div className="max-w-2xl mx-auto text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full mb-6">
            <RefreshCw className="h-8 w-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Oops! Something went wrong</h2>
          <p className="text-muted-foreground mb-6">We couldn't generate your lesson. Let's try again!</p>
          <div className="flex gap-3 justify-center">
            <Button onClick={handleRegenerateLesson}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button variant="outline" asChild>
              <Link to="/learn">Back to Courses</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link to="/learn" className="text-primary hover:underline flex items-center group">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> 
              Back to Courses
            </Link>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRegenerateLesson}
                className="text-xs"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Regenerate
              </Button>
              <Badge
                variant="outline"
                className={`${getDifficultyColor(aiLesson.level)} px-3 py-1`}
              >
                {aiLesson.level}
              </Badge>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                {aiLesson.title}
              </h1>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                {aiLesson.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge variant="secondary" className="px-3 py-1 flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  {aiLesson.category}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {aiLesson.estimatedTime}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1">
                  <Award className="h-3 w-3" />
                  {aiLesson.xp} XP
                </Badge>
              </div>
            </div>
            
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Your Progress</h3>
                <span className="text-sm text-muted-foreground">
                  {completedSteps.filter(Boolean).length} / {aiLesson.sections.length}
                </span>
              </div>
              <Progress value={progressPercentage} className="mb-4" />
              <p className="text-sm text-muted-foreground">
                {progressPercentage}% Complete
              </p>
              {completed && (
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Lesson Completed!</span>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-6">
            {aiLesson.sections.map((section, index) => (
              <div
                key={index}
                className={index > currentStep ? 'opacity-50 pointer-events-none' : ''}
              >
                <InteractiveLessonStep
                  section={section}
                  stepNumber={index + 1}
                  totalSteps={aiLesson.sections.length}
                  onComplete={() => handleStepComplete(index)}
                  isCompleted={completedSteps[index] || false}
                />
              </div>
            ))}
            
            {completed && (
              <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-green-900 dark:text-green-100 mb-2">
                    Congratulations! 🎉
                  </h2>
                  <p className="text-green-700 dark:text-green-300 mb-4">
                    You've completed this lesson and earned {aiLesson.xp} XP!
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button>
                      Next Lesson <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline">
                      <Link to="/learn">Back to Courses</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Practice Exercises */}
            {aiLesson.practiceExercises && aiLesson.practiceExercises.length > 0 && (
              <Card className="p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5 text-blue-500" />
                    Practice Exercises
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-3">
                  {aiLesson.practiceExercises.map((exercise, idx) => (
                    <div key={idx} className="p-3 border rounded-lg">
                      <h4 className="font-medium text-sm mb-1">{exercise.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{exercise.description}</p>
                      <Badge variant="outline" className="text-xs">
                        {exercise.difficulty}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
            
            {/* Resources */}
            {aiLesson.resources && aiLesson.resources.length > 0 && (
              <Card className="p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-purple-500" />
                    Additional Resources
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ul className="space-y-3">
                    {aiLesson.resources.map((resource, idx) => (
                      <li key={idx}>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3 border rounded-lg hover:border-primary transition-colors"
                        >
                          <h4 className="font-medium text-sm text-primary hover:underline">
                            {resource.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {resource.description}
                          </p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonView;
