
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Book, CheckCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { DarkModeProps } from '@/types/common';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
  level: string;
  xp: number;
  category: string;
  sort_order: number;
  video_url?: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct_answer: string;
  lesson_id: number;
}

interface QuizViewProps extends DarkModeProps {}

const QuizView = ({ toggleDarkMode, isDarkMode }: QuizViewProps) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const fetchQuiz = async () => {
      if (!lessonId) {
        toast({
          title: "Invalid Lesson",
          description: "The lesson ID is missing.",
          variant: "destructive",
        });
        navigate('/learn');
        return;
      }

      try {
        const { data: lessonData, error: lessonError } = await supabase
          .from('lessons')
          .select('*')
          .eq('id', parseInt(lessonId))
          .single();

        if (lessonError) {
          console.error("Error fetching lesson:", lessonError);
          toast({
            title: "Error fetching lesson",
            description: "Failed to load lesson. Please try again.",
            variant: "destructive",
          });
          navigate('/learn');
          return;
        } else {
          setLesson(lessonData);
        }

        const { data: quizData, error: quizError } = await supabase
          .from('quiz_questions')
          .select('*')
          .eq('lesson_id', parseInt(lessonId));

        if (quizError) {
          console.error("Error fetching quiz questions:", quizError);
          toast({
            title: "Error fetching quiz",
            description: "Failed to load quiz questions. Please try again.",
            variant: "destructive",
          });
          navigate(`/learn/lesson/${lessonId}`);
          return;
        } else {
          // Convert options from JSON to array of strings if needed
          const processedQuestions = quizData?.map(q => ({
            ...q,
            options: Array.isArray(q.options) ? q.options : JSON.parse(q.options as unknown as string)
          })) as QuizQuestion[];
          
          setQuestions(processedQuestions || []);
        }
      } catch (error) {
        console.error("Unexpected error:", error);
        toast({
          title: "Unexpected error",
          description: "An unexpected error occurred. Please try again later.",
          variant: "destructive",
        });
        navigate('/learn');
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [lessonId, toast, navigate]);

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = async () => {
    if (!user || !lesson) return;

    let correctAnswers = 0;
    questions.forEach((question) => {
      if (answers[question.id] === question.correct_answer) {
        correctAnswers++;
      }
    });

    const calculatedScore = (correctAnswers / questions.length) * 100;
    setScore(calculatedScore);
    setSubmitted(true);

    try {
      // Fetch existing user lesson data
      let { data: lessonData, error: lessonError } = await supabase
        .from('user_lessons')
        .select('*')
        .eq('lesson_id', parseInt(lessonId || '0'))
        .eq('user_id', user.id)
        .maybeSingle();

      if (lessonError && !lessonError.message.includes('No rows found')) {
        console.error("Error fetching user lesson data:", lessonError);
        toast({
          title: "Error fetching data",
          description: "Failed to retrieve your previous attempts. Please try again.",
          variant: "destructive",
        });
        return;
      }

      if (lessonData) {
        // Update existing record
        const { error: updateError } = await supabase
          .from('user_lessons')
          .update({
            attempts: (lessonData.attempts || 0) + 1,
            score: calculatedScore,
            last_attempted: new Date().toISOString(),
          })
          .eq('lesson_id', parseInt(lessonId || '0'))
          .eq('user_id', user.id);

        if (updateError) {
          console.error("Error updating user lesson data:", updateError);
          toast({
            title: "Error updating data",
            description: "Failed to save your score. Please try again.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Quiz Submitted",
            description: `Your score: ${calculatedScore.toFixed(2)}%`,
          });
        }
      } else {
        // Create new record
        const { error: insertError } = await supabase
          .from('user_lessons')
          .insert({
            lesson_id: parseInt(lessonId || '0'),
            user_id: user.id,
            completed: false,
            attempts: 1,
            score: calculatedScore,
            last_attempted: new Date().toISOString(),
          });

        if (insertError) {
          console.error("Error inserting user lesson data:", insertError);
          toast({
            title: "Error saving data",
            description: "Failed to save your score. Please try again.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Quiz Submitted",
            description: `Your score: ${calculatedScore.toFixed(2)}%`,
          });
        }
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      toast({
        title: "Unexpected error",
        description: "An unexpected error occurred. Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          {loading ? (
            <Card>
              <CardHeader>
                <CardTitle><Skeleton className="h-5 w-4/5" /></CardTitle>
                <CardDescription><Skeleton className="h-4 w-3/5" /></CardDescription>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-48" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-10 w-24" />
              </CardFooter>
            </Card>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <Button variant="ghost" onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                    <Book className="mr-2 h-4 w-4" />
                    Back to Lesson
                  </Button>
                  <h1 className="text-3xl font-bold mt-2">{lesson?.title} Quiz</h1>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Quiz: {lesson?.title}</CardTitle>
                  <CardDescription>
                    Test your understanding of this lesson with the following questions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {questions.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        No questions are available for this lesson yet.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {questions.map((question, index) => (
                        <div key={question.id} className="p-4 border rounded-lg">
                          <h3 className="font-medium mb-2">
                            {index + 1}. {question.question}
                          </h3>
                          <RadioGroup
                            value={answers[question.id] || ""}
                            onValueChange={(value) => handleAnswerChange(question.id, value)}
                            disabled={submitted}
                          >
                            <div className="space-y-2">
                              {question.options.map((option) => (
                                <div
                                  key={option}
                                  className={cn(
                                    "flex items-center p-2 rounded-md",
                                    submitted && option === question.correct_answer
                                      ? "bg-green-50 dark:bg-green-900/20"
                                      : submitted && answers[question.id] === option && option !== question.correct_answer
                                      ? "bg-red-50 dark:bg-red-900/20"
                                      : ""
                                  )}
                                >
                                  <RadioGroupItem
                                    value={option}
                                    id={`q${question.id}-${option}`}
                                  />
                                  <Label
                                    htmlFor={`q${question.id}-${option}`}
                                    className="ml-2 flex-grow cursor-pointer"
                                  >
                                    {option}
                                  </Label>
                                  {submitted && option === question.correct_answer && (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                  )}
                                </div>
                              ))}
                            </div>
                          </RadioGroup>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                    Cancel
                  </Button>
                  {questions.length > 0 && !submitted && (
                    <Button onClick={handleSubmit}>Submit Quiz</Button>
                  )}
                  {submitted && (
                    <div className="flex items-center space-x-2">
                      <span>
                        Score: <strong>{score?.toFixed(2)}%</strong>
                      </span>
                      <Button onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                        Return to Lesson
                      </Button>
                    </div>
                  )}
                </CardFooter>
              </Card>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default QuizView;
