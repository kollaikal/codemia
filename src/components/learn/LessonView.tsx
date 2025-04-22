
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Book, Edit, Trash2, CheckCircle, Loader2 } from 'lucide-react';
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
import { useToast } from "@/hooks/use-toast";
import { addUserXP } from '@/lib/utils';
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
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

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
          setLesson(lessonData);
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

              <Card>
                <CardHeader>
                  <CardTitle>{lesson?.title}</CardTitle>
                  <CardDescription>{lesson?.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {lesson?.video_url && (
                    <div className="aspect-w-16 aspect-h-9 mb-4">
                      <iframe
                        src={lesson.video_url}
                        title="Lesson Video"
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}
                  <div dangerouslySetInnerHTML={{ __html: lesson?.content || '' }} />
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                  <div>
                    {completed ? (
                      <Badge variant="outline">
                        <CheckCircle className="mr-2 h-4 w-4" />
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
                      <Button variant="secondary" size="sm">
                        Give Feedback
                      </Button>
                    </Link>
                  </div>
                </CardFooter>
              </Card>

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
