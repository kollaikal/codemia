
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LayoutDashboard, Book } from 'lucide-react';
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

const CourseOverview = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data: categoriesData, error: categoriesError } = await supabase
          .from('categories')
          .select('*')
          .order('sort_order', { ascending: true });

        if (categoriesError) {
          console.error("Error fetching categories:", categoriesError);
          toast({
            title: "Error fetching categories",
            description: "Failed to load categories. Please try again.",
            variant: "destructive",
          });
        } else {
          setCategories(categoriesData || []);
        }

        const { data: lessonsData, error: lessonsError } = await supabase
          .from('lessons')
          .select('*')
          .order('sort_order', { ascending: true });

        if (lessonsError) {
          console.error("Error fetching lessons:", lessonsError);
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
        toast({
          title: "Unexpected error",
          description: "An unexpected error occurred. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [toast]);

  const isAdmin = user?.email === 'admin@codemia.com';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Learn</h1>
            {isAdmin && (
              <Button onClick={() => navigate('/learn/manage')}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Manage Lessons
              </Button>
            )}
          </div>

          {loading ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <CardTitle><Skeleton className="h-5 w-4/5" /></CardTitle>
                    <CardDescription><Skeleton className="h-4 w-3/5" /></CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-24" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <>
              {categories.map((category) => (
                <div key={category.id} className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">{category.name}</h2>
                    <Link to={`/learn/category/${category.id}`} className="text-primary hover:underline">
                      View All
                    </Link>
                  </div>
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {lessons
                      .filter((lesson) => lesson.category === category.name)
                      .slice(0, 3)
                      .map((lesson) => (
                        <Card key={lesson.id} className="transition-shadow hover:shadow-md">
                          <CardHeader>
                            <CardTitle>{lesson.title}</CardTitle>
                            <CardDescription>{category.name}</CardDescription>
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
                </div>
              ))}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseOverview;
