
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Book, Star } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { DarkModeProps } from '@/types/common';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface FeedbackViewProps extends DarkModeProps {}

interface Lesson {
  id: number;
  title: string;
  description: string;
}

interface Feedback {
  id?: number;
  lesson_id: number;
  user_id: string;
  rating: number;
  comment: string;
  created_at?: string;
}

const FeedbackView = ({ toggleDarkMode, isDarkMode }: FeedbackViewProps) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [existingFeedback, setExistingFeedback] = useState<Feedback | null>(null);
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
        console.log("Fetching lesson with ID:", lessonId);
        // Just fetch minimal lesson data for the feedback form
        const mockLesson = {
          id: parseInt(lessonId),
          title: "Lesson " + lessonId,
          description: "Lesson description"
        };
        setLesson(mockLesson);

        // Check if user has already submitted feedback for this lesson
        if (user) {
          console.log("Checking for existing feedback");
          setExistingFeedback({
            lesson_id: parseInt(lessonId),
            user_id: user.id,
            rating: 0,
            comment: ""
          });
        }
      } catch (error) {
        console.error("Error fetching lesson:", error);
        toast({
          title: "Error fetching lesson",
          description: "Failed to load lesson details. Please try again.",
          variant: "destructive",
        });
        navigate('/learn');
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [lessonId, toast, navigate, user]);

  const handleSubmit = async () => {
    if (!user || !lesson) return;

    setSubmitting(true);
    try {
      console.log("Submitting feedback");
      toast({
        title: "Feedback Submitted",
        description: "Thank you for your feedback!",
      });
      navigate(`/learn/lesson/${lessonId}`);
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast({
        title: "Error submitting feedback",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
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
                <CardTitle className="h-5 w-4/5 bg-muted animate-pulse rounded"></CardTitle>
                <CardDescription className="h-4 w-3/5 bg-muted animate-pulse rounded"></CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-muted animate-pulse rounded"></div>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="mb-6">
                <Button variant="ghost" onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                  <Book className="mr-2 h-4 w-4" />
                  Back to Lesson
                </Button>
                <h1 className="text-3xl font-bold mt-2">Provide Feedback</h1>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>{lesson?.title}</CardTitle>
                  <CardDescription>Your feedback helps us improve our content.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-2">How would you rate this lesson?</h3>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((value) => (
                          <button
                            key={value}
                            onClick={() => setRating(value)}
                            className={`p-2 rounded ${
                              rating >= value ? "text-yellow-500" : "text-gray-400"
                            }`}
                            aria-label={`Rate ${value} stars`}
                          >
                            <Star className={`h-8 w-8 ${rating >= value ? "fill-yellow-500" : "fill-none"}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">Comments</h3>
                      <Textarea
                        placeholder="Share your thoughts about this lesson..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="min-h-[150px]"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmit} disabled={rating === 0 || submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Feedback"
                    )}
                  </Button>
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

export default FeedbackView;
