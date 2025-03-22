
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Star } from "lucide-react";
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { DarkModeProps } from '@/types/common';

interface Feedback {
  id?: number;
  lesson_id: number;
  user_id: string;
  rating: number;
  comment: string;
  created_at?: string;
}

interface Lesson {
  id: number;
  title: string;
}

const FeedbackView = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [existingFeedback, setExistingFeedback] = useState<Feedback | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchLesson = async () => {
      if (!lessonId) return;
      
      try {
        // Convert lessonId to number for the query
        const lessonIdNum = parseInt(lessonId);
        
        const { data, error } = await supabase
          .from('lessons')
          .select('id, title')
          .eq('id', lessonIdNum)
          .single();
          
        if (error) {
          console.error('Error fetching lesson:', error);
          toast({
            title: 'Error',
            description: 'Failed to load lesson details',
            variant: 'destructive',
          });
          return;
        }
        
        setLesson(data);
        
        if (user) {
          // Check for existing feedback
          const { data: feedbackData, error: feedbackError } = await supabase
            .from('lesson_feedback')
            .select('*')
            .eq('lesson_id', lessonIdNum)
            .eq('user_id', user.id)
            .maybeSingle();
            
          if (feedbackError && !feedbackError.message.includes('No rows found')) {
            console.error('Error fetching feedback:', feedbackError);
            return;
          }
          
          if (feedbackData) {
            setExistingFeedback(feedbackData);
            setRating(feedbackData.rating);
            setComment(feedbackData.comment || '');
          }
        }
      } catch (error) {
        console.error('Unexpected error:', error);
      }
    };
    
    fetchLesson();
  }, [lessonId, user, toast]);

  const handleSubmit = async () => {
    if (!user || !lesson) {
      toast({
        title: 'Error',
        description: 'You must be logged in to submit feedback',
        variant: 'destructive',
      });
      return;
    }
    
    if (rating === 0) {
      toast({
        title: 'Rating Required',
        description: 'Please provide a rating before submitting',
        variant: 'destructive',
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const feedbackData = {
        lesson_id: parseInt(lessonId!),
        user_id: user.id,
        rating,
        comment,
      };
      
      let result;
      
      if (existingFeedback) {
        // Update existing feedback
        result = await supabase
          .from('lesson_feedback')
          .update(feedbackData)
          .eq('id', existingFeedback.id)
          .select();
      } else {
        // Insert new feedback
        result = await supabase
          .from('lesson_feedback')
          .insert(feedbackData)
          .select();
      }
      
      if (result.error) {
        throw result.error;
      }
      
      toast({
        title: 'Thank You!',
        description: 'Your feedback has been submitted successfully',
      });
      
      // Navigate back to the lesson
      navigate(`/learn/lesson/${lessonId}`);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit feedback. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6 max-w-3xl">
          <Button 
            variant="ghost" 
            onClick={() => navigate(`/learn/lesson/${lessonId}`)}
            className="mb-4"
          >
            ← Back to Lesson
          </Button>
          
          <Card>
            <CardHeader>
              <CardTitle>Feedback</CardTitle>
              <CardDescription>
                {lesson ? `Share your thoughts about "${lesson.title}"` : 'Loading...'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Your Rating</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`p-1 rounded-full transition-colors ${
                        rating >= star 
                          ? 'text-yellow-400 hover:text-yellow-500' 
                          : 'text-gray-300 hover:text-gray-400'
                      }`}
                    >
                      <Star className="h-8 w-8 fill-current" />
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label htmlFor="comment" className="block text-sm font-medium mb-2">
                  Your Comments (Optional)
                </label>
                <Textarea
                  id="comment"
                  placeholder="Tell us what you liked or how we could improve..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={5}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : existingFeedback ? 'Update Feedback' : 'Submit Feedback'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FeedbackView;
