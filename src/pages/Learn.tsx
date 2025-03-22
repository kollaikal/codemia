
import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation
} from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { cn, getLevelColor, getLevelXP, getUserXP, addUserXP } from '@/lib/utils';
import { ModeToggle } from '@/components/mode-toggle';
import { Sun, Moon, CheckCircle, Lock, Book, GraduationCap, FileCode2, HelpCircle, MessageSquare, User2, LayoutDashboard, Settings, Plus, Edit, Trash2, Loader2 } from 'lucide-react';
import { DarkModeProps } from '@/types/common';
import AuthGuard from '@/components/AuthGuard';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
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
} from "@/components/ui/alert-dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { PopoverAnchor } from "@radix-ui/react-popover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { NavigationMenu, NavigationMenuItem, NavigationMenuContent, NavigationMenuList, NavigationMenuLink, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import * as Collapsible from "@radix-ui/react-collapsible"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useSearchParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CreateLesson from '@/components/learn/CreateLesson';
import EditLesson from '@/components/learn/EditLesson';
import ManageLessons from '@/components/learn/ManageLessons';
import FeedbackView from '@/components/learn/FeedbackView';

interface LearnProps extends DarkModeProps {}

interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
  level: string;
  xp: number;
  category: string;
  order: number;
  video_url?: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
  order: number;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct_answer: string;
  lesson_id: number;
}

interface UserProgress {
  lesson_id: number;
  completed: boolean;
}

interface UserLessonData {
  lesson_id: number;
  user_id: string;
  completed: boolean;
  attempts: number;
  score: number;
  last_attempted: string | null;
}

interface UserProfile {
  id: string;
  username: string;
  email: string;
  full_name: string;
  avatar_url: string;
  updated_at: string;
  subscription_status: string;
}

interface Feedback {
  id?: number;
  lesson_id: number;
  user_id: string;
  rating: number;
  comment: string;
  created_at?: string;
}

const Learn = ({ toggleDarkMode, isDarkMode }: LearnProps) => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CourseOverview toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/category/:categoryId" element={<CategoryView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/lesson/:lessonId" element={<LessonView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/lesson/:lessonId/quiz" element={<QuizView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/lesson/:lessonId/feedback" element={<FeedbackView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/create" element={<CreateLesson toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/edit/:lessonId" element={<EditLesson toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/manage" element={<ManageLessons toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
      </Routes>
    </Router>
  );
};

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
          .order('order', { ascending: true });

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
          .order('order', { ascending: true });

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

const CategoryView = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const fetchCategoryAndLessons = async () => {
      if (!categoryId) {
        toast({
          title: "Invalid Category",
          description: "The category ID is missing.",
          variant: "destructive",
        });
        navigate('/learn');
        return;
      }

      try {
        const { data: categoryData, error: categoryError } = await supabase
          .from('categories')
          .select('*')
          .eq('id', categoryId)
          .single();

        if (categoryError) {
          console.error("Error fetching category:", categoryError);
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

        const { data: lessonsData, error: lessonsError } = await supabase
          .from('lessons')
          .select('*')
          .eq('category', categoryData?.name)
          .order('order', { ascending: true });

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
              <Button variant="ghost" onClick={() => navigate('/learn')}>
                <Book className="mr-2 h-4 w-4" />
                Back to Course Overview
              </Button>
              <h1 className="text-3xl font-bold mt-2">{category?.name}</h1>
            </div>
            {isAdmin && (
              <Button onClick={() => navigate('/learn/manage')}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Manage Lessons
              </Button>
            )}
          </div>

          {loading ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(9)].map((_, i) => (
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
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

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
          .eq('id', lessonId)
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
            .eq('lesson_id', lessonId)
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
          .eq('lesson_id', lessonId)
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
            lesson_id: Number(lessonId),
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
                                .eq('id', lessonId);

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

const QuizView = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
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
          .eq('id', lessonId)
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
          .eq('lesson_id', lessonId);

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
          setQuestions(quizData || []);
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
        .eq('lesson_id', lessonId)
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
          .eq('lesson_id', lessonId)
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
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="mb-4">
                    <Skeleton className="h-6 w-full mb-2" />
                    <div className="ml-4 space-y-2">
                      {[...Array(4)].map((_, j) => (
                        <Skeleton key={j} className="h-4 w-4/5" />
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Skeleton className="h-10 w-24" />
              </CardFooter>
            </Card>
          ) : (
            <>
              <div className="mb-6">
                <Button variant="ghost" onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                  <Book className="mr-2 h-4 w-4" />
                  Back to Lesson
                </Button>
                <h1 className="text-3xl font-bold mt-2">{lesson?.title} - Quiz</h1>
              </div>

              {questions.length === 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle>No Questions Available</CardTitle>
                    <CardDescription>This quiz doesn't have any questions yet.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>Please check back later or contact the instructor.</p>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                      Return to Lesson
                    </Button>
                  </CardFooter>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Quiz: {lesson?.title}</CardTitle>
                    <CardDescription>
                      {submitted
                        ? `Your Score: ${score?.toFixed(2)}%`
                        : `Answer all questions and submit to see your score.`}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {questions.map((question, index) => (
                        <div key={question.id} className="border rounded-lg p-4">
                          <h3 className="text-lg font-medium mb-2">
                            {index + 1}. {question.question}
                          </h3>
                          <div className="space-y-2">
                            {question.options.map((option) => (
                              <div key={option} className="flex items-center">
                                <input
                                  type="radio"
                                  id={`q${question.id}-${option}`}
                                  name={`question-${question.id}`}
                                  value={option}
                                  checked={answers[question.id] === option}
                                  onChange={() => handleAnswerChange(question.id, option)}
                                  disabled={submitted}
                                  className="mr-2"
                                />
                                <label htmlFor={`q${question.id}-${option}`}>
                                  {option}
                                  {submitted && option === question.correct_answer && (
                                    <span className="ml-2 text-green-500">✓ Correct</span>
                                  )}
                                  {submitted &&
                                    answers[question.id] === option &&
                                    option !== question.correct_answer && (
                                      <span className="ml-2 text-red-500">✗ Incorrect</span>
                                    )}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
                      Return to Lesson
                    </Button>
                    {!submitted && (
                      <Button onClick={handleSubmit}>
                        Submit Quiz
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Learn;
