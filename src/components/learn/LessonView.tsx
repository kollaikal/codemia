
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Book, Edit, Trash2, CheckCircle, Loader2, Play, Code } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useCodeExecution } from "@/hooks/use-code-execution";
import { addUserXP } from '@/lib/utils';
import { DarkModeProps } from '@/types/common';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CodeEditor from '@/components/CodeEditor';
import OutputTerminal from '@/components/OutputTerminal';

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
  code_example?: string; // Added this property to match the type
}

interface UserProgress {
  lesson_id: number;
  completed: boolean;
}

const LessonView = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("content");
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const { 
    isRunning, 
    output, 
    hasError, 
    runCode 
  } = useCodeExecution();

  useEffect(() => {
    const fetchLesson = async () => {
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
          setLesson(lessonData as Lesson);
          // Set initial code example
          let initialCode = '# Write your code here';
          
          // Check if code_example exists in the lesson data
          if (lessonData.code_example) {
            initialCode = lessonData.code_example;
          } else {
            // Default code based on category
            if (lessonData.category?.toLowerCase().includes('python')) {
              initialCode = '# Try your Python code here\nprint("Hello, world!")';
            } else if (lessonData.category?.toLowerCase().includes('sql')) {
              initialCode = '-- Try your SQL query here\nSELECT * FROM users LIMIT 5;';
            }
          }
          
          setCode(initialCode);
        }

        // Fetch user progress
        if (user) {
          const { data: progressData, error: progressError } = await supabase
            .from('user_lessons')
            .select('*')
            .eq('lesson_id', parseInt(lessonId))
            .eq('user_id', user.id)
            .maybeSingle();

          if (progressError && !progressError.message.includes('No rows found')) {
            console.error("Error fetching user progress:", progressError);
          } else if (progressData) {
            setUserProgress({
              lesson_id: progressData.lesson_id,
              completed: progressData.completed
            });
            setCompleted(progressData.completed || false);
          }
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

    fetchLesson();
  }, [lessonId, toast, navigate, user]);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };

  const handleRunCode = () => {
    const language = lesson?.category?.toLowerCase().includes('sql') ? 'sql' : 'python';
    runCode(code, language, null);
  };

  const markAsComplete = async () => {
    if (!user || !lesson) return;

    setIsSaving(true);
    try {
      if (userProgress) {
        // Update existing progress
        const { error } = await supabase
          .from('user_lessons')
          .update({ completed: true })
          .eq('lesson_id', parseInt(lessonId || '0'))
          .eq('user_id', user.id);

        if (error) {
          console.error("Error updating lesson progress:", error);
          toast({
            title: "Error updating progress",
            description: "Failed to update lesson progress. Please try again.",
            variant: "destructive",
          });
        } else {
          setCompleted(true);
          setUserProgress({ ...userProgress, completed: true });
          toast({
            title: "Lesson Completed",
            description: `Congratulations! You've completed ${lesson.title}.`,
          });
          
          // Award XP
          addUserXP(lesson.xp);
        }
      } else {
        // Create new progress record
        const { error } = await supabase
          .from('user_lessons')
          .insert({
            lesson_id: parseInt(lessonId || '0'),
            user_id: user.id,
            completed: true,
            attempts: 0,
            score: 0,
            last_attempted: new Date().toISOString(),
          });

        if (error) {
          console.error("Error creating lesson progress:", error);
          toast({
            title: "Error creating progress",
            description: "Failed to create lesson progress. Please try again.",
            variant: "destructive",
          });
        } else {
          setCompleted(true);
          setUserProgress({ lesson_id: parseInt(lessonId || '0'), completed: true });
          toast({
            title: "Lesson Completed",
            description: `Congratulations! You've completed ${lesson.title}.`,
          });
          
          // Award XP
          addUserXP(lesson.xp);
        }
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      toast({
        title: "Unexpected error",
        description: "An unexpected error occurred. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const isAdmin = user?.email === 'admin@codemia.com';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          {loading ? (
            <Card>
              <CardHeader>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-4 w-3/5" />
                </div>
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
                  <Button variant="ghost" onClick={() => navigate(`/learn/category/${lesson?.category}`)}>
                    <Book className="mr-2 h-4 w-4" />
                    Back to Category
                  </Button>
                  <h1 className="text-3xl font-bold mt-2">{lesson?.title}</h1>
                </div>
                {isAdmin && (
                  <div className="space-x-2">
                    <Button variant="outline" onClick={() => navigate(`/learn/edit/${lessonId}`)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Lesson
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Lesson
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the lesson
                            and all associated data.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={async () => {
                            try {
                              const { error } = await supabase
                                .from('lessons')
                                .delete()
                                .eq('id', parseInt(lessonId || '0'));

                              if (error) {
                                console.error("Error deleting lesson:", error);
                                toast({
                                  title: "Error deleting lesson",
                                  description: "Failed to delete lesson. Please try again.",
                                  variant: "destructive",
                                });
                              } else {
                                toast({
                                  title: "Lesson Deleted",
                                  description: "The lesson has been successfully deleted.",
                                });
                                navigate(`/learn/category/${lesson?.category}`);
                              }
                            } catch (error) {
                              console.error("Unexpected error:", error);
                              toast({
                                title: "Unexpected error",
                                description: "An unexpected error occurred. Please try again later.",
                                variant: "destructive",
                              });
                            }
                          }}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                )}
              </div>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>{lesson?.title}</CardTitle>
                  <CardDescription>{lesson?.description}</CardDescription>
                  <div className="mt-2">
                    <Badge variant="outline" className="mr-2">
                      Level: {lesson?.level}
                    </Badge>
                    <Badge variant="outline" className="mr-2">
                      XP: {lesson?.xp}
                    </Badge>
                    <Badge variant="outline">
                      Category: {lesson?.category}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="content">
                    <Book className="mr-2 h-4 w-4" />
                    Lesson Content
                  </TabsTrigger>
                  <TabsTrigger value="practice">
                    <Code className="mr-2 h-4 w-4" />
                    Practice Coding
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="content" className="mt-0">
                  <Card>
                    <CardContent className="pt-6">
                      {lesson?.video_url && (
                        <div className="aspect-w-16 aspect-h-9 mb-4">
                          <iframe
                            src={lesson.video_url}
                            title="Lesson Video"
                            allowFullScreen
                            className="rounded-md w-full h-[400px]"
                          ></iframe>
                        </div>
                      )}
                      <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: lesson?.content || '' }} />
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="practice" className="mt-0">
                  <div className="grid gap-6 md:grid-cols-1">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Code className="mr-2 h-5 w-5" />
                          Practice Area
                        </CardTitle>
                        <CardDescription>
                          Try out the concepts you've learned in this interactive coding environment
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <CodeEditor
                            language={lesson?.category?.toLowerCase().includes('sql') ? 'sql' : 'python'}
                            code={code}
                            onChange={handleCodeChange}
                            height="300px"
                          />
                          <div className="flex justify-end">
                            <Button onClick={handleRunCode} disabled={isRunning}>
                              {isRunning ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              ) : (
                                <Play className="mr-2 h-4 w-4" />
                              )}
                              Run Code
                            </Button>
                          </div>
                          <OutputTerminal 
                            output={output} 
                            isRunning={isRunning} 
                            hasError={hasError}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-between items-center mt-6">
                <div>
                  {completed ? (
                    <Badge variant="outline" className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                      Completed
                    </Badge>
                  ) : (
                    <Button onClick={() => setShowConfirmation(true)} disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Mark as Complete"
                      )}
                    </Button>
                  )}
                </div>
                <div className="space-x-2">
                  <Link to={`/learn/lesson/${lessonId}/quiz`}>
                    <Button variant="secondary" size="sm">
                      Take Quiz
                    </Button>
                  </Link>
                  <Link to={`/learn/lesson/${lessonId}/feedback`}>
                    <Button variant="outline" size="sm">
                      Give Feedback
                    </Button>
                  </Link>
                </div>
              </div>

              <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Mark Lesson as Complete?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to mark this lesson as complete? You will earn {lesson?.xp} XP.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setShowConfirmation(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => {
                      markAsComplete();
                      setShowConfirmation(false);
                    }} disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Confirm"
                      )}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LessonView;
