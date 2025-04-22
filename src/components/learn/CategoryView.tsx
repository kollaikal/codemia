
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LayoutDashboard, Book, ArrowLeft } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { getLevelColor } from '@/lib/utils';
import { DarkModeProps } from '@/types/common';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface Category {
  id: number;
  name: string;
  description: string;
  sort_order: number;
}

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

const CategoryView = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const fetchCategoryAndLessons = async () => {
      if (!categoryId) {
        setError("The category ID is missing.");
        toast({
          title: "Invalid Category",
          description: "The category ID is missing.",
          variant: "destructive",
        });
        navigate('/learn');
        return;
      }

      try {
        // First fetch the category
        const { data: categoryData, error: categoryError } = await supabase
          .from('categories')
          .select('*')
          .eq('id', parseInt(categoryId))
          .single();

        if (categoryError) {
          console.error("Error fetching category:", categoryError);
          setError("Failed to load category. Please try again.");
          toast({
            title: "Error fetching category",
            description: "Failed to load category. Please try again.",
            variant: "destructive",
          });
          navigate('/learn');
          return;
        } else {
          setCategory(categoryData);
        }

        // Then fetch the lessons for this category
        const { data: lessonsData, error: lessonsError } = await supabase
          .from('lessons')
          .select('*')
          .eq('category', categoryData?.name)
          .order('sort_order', { ascending: true });

        if (lessonsError) {
          console.error("Error fetching lessons:", lessonsError);
          setError("Failed to load lessons. Please try again.");
          toast({
            title: "Error fetching lessons",
            description: "Failed to load lessons. Please try again.",
            variant: "destructive",
          });
        } else {
          setLessons(lessonsData || []);
        }
      } catch (error) {
        console.error("Unexpected error:", error);
        setError("An unexpected error occurred. Please try again later.");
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

    fetchCategoryAndLessons();
  }, [categoryId, toast, navigate]);

  const isAdmin = user?.email === 'admin@codemia.com';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Button variant="ghost" onClick={() => navigate('/learn')} className="mb-2">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Course Overview
              </Button>
              <h1 className="text-3xl font-bold mt-2">
                {loading ? <Skeleton className="h-9 w-64" /> : category?.name}
              </h1>
              {category?.description && (
                <p className="text-muted-foreground mt-2">{category.description}</p>
              )}
            </div>
            {isAdmin && (
              <Button onClick={() => navigate('/learn/manage')}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Manage Lessons
              </Button>
            )}
          </div>

          {error && (
            <div className="my-8 p-4 bg-destructive/10 border border-destructive rounded-md text-destructive">
              {error}
            </div>
          )}

          {loading ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="border border-border/50">
                  <CardHeader>
                    <Skeleton className="h-6 w-4/5 mb-2" />
                    <Skeleton className="h-4 w-3/5" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-24 w-full" />
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Skeleton className="h-9 w-24" />
                    <Skeleton className="h-4 w-16" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : lessons.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => (
                <Card key={lesson.id} className="transition-shadow hover:shadow-md">
                  <CardHeader>
                    <CardTitle>{lesson.title}</CardTitle>
                    <CardDescription>{category?.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{lesson.description}</p>
                    <Badge className="mt-2" variant="secondary">
                      <span className={getLevelColor(lesson.level)}>{lesson.level}</span>
                    </Badge>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <Link to={`/learn/lesson/${lesson.id}`}>
                      <Button size="sm">Start Learning</Button>
                    </Link>
                    <span className="text-sm text-muted-foreground">{lesson.xp} XP</span>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Book className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No lessons found</h3>
              <p className="text-muted-foreground mt-1">This category doesn't have any lessons yet.</p>
              {isAdmin && (
                <Button className="mt-4" onClick={() => navigate('/learn/create')}>
                  Create a lesson
                </Button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryView;
