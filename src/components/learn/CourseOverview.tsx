
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Book, BookOpen, Code, Database, Star, CircleCheck, CheckCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { DarkModeProps } from '@/types/common';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Enhanced learning modules with more realistic content
const learningModules = [
  {
    id: 1,
    category: "Python Fundamentals",
    description: "Master the basics of Python programming with interactive lessons",
    modules: [
      {
        id: 101,
        title: "Introduction to Python",
        description: "Learn about variables, data types, and basic operations",
        level: "beginner",
        xp: 50,
        duration: "2 hours",
        topics: ["Variables", "Data Types", "Operators"],
        completed: false
      },
      {
        id: 102,
        title: "Control Flow",
        description: "Master if statements, loops, and conditional logic",
        level: "beginner",
        xp: 75,
        duration: "3 hours",
        topics: ["If Statements", "Loops", "Break/Continue"],
        completed: false
      },
      {
        id: 103,
        title: "Functions and Modules",
        description: "Learn to write reusable code with functions",
        level: "intermediate",
        xp: 100,
        duration: "4 hours",
        topics: ["Function Definition", "Parameters", "Return Values"],
        completed: false
      },
      {
        id: 104,
        title: "Object-Oriented Programming",
        description: "Understand classes, objects, inheritance, and encapsulation",
        level: "intermediate",
        xp: 150,
        duration: "5 hours",
        topics: ["Classes", "Objects", "Inheritance", "Encapsulation"],
        completed: false
      },
      {
        id: 105,
        title: "Exception Handling",
        description: "Learn to handle errors and exceptions gracefully",
        level: "intermediate",
        xp: 100,
        duration: "3 hours",
        topics: ["Try/Except", "Exception Types", "Custom Exceptions"],
        completed: false
      }
    ]
  },
  {
    id: 2,
    category: "Data Structures",
    description: "Learn essential data structures in Python for efficient data management",
    modules: [
      {
        id: 201,
        title: "Lists and Tuples",
        description: "Master Python's sequence data types",
        level: "beginner",
        xp: 75,
        duration: "3 hours",
        topics: ["List Operations", "Tuple Basics", "Slicing"],
        completed: false
      },
      {
        id: 202,
        title: "Dictionaries and Sets",
        description: "Work with key-value pairs and unique collections",
        level: "intermediate",
        xp: 100,
        duration: "4 hours",
        topics: ["Dictionary Methods", "Set Operations", "Use Cases"],
        completed: false
      },
      {
        id: 203,
        title: "Advanced List Operations",
        description: "Master list comprehensions and advanced manipulations",
        level: "intermediate",
        xp: 125,
        duration: "4 hours",
        topics: ["List Comprehensions", "Nested Lists", "Sorting"],
        completed: false
      },
      {
        id: 204,
        title: "Custom Data Structures",
        description: "Build your own data structures for specialized needs",
        level: "advanced",
        xp: 200,
        duration: "6 hours",
        topics: ["Linked Lists", "Trees", "Graphs"],
        completed: false
      }
    ]
  },
  {
    id: 3,
    category: "SQL Essentials",
    description: "Master database operations with SQL for data management",
    modules: [
      {
        id: 301,
        title: "Basic Queries",
        description: "Learn fundamental SQL query operations",
        level: "beginner",
        xp: 50,
        duration: "2 hours",
        topics: ["SELECT", "WHERE", "ORDER BY"],
        completed: false
      },
      {
        id: 302,
        title: "Joins and Relations",
        description: "Master table relationships and joins",
        level: "intermediate",
        xp: 100,
        duration: "4 hours",
        topics: ["INNER JOIN", "LEFT JOIN", "Subqueries"],
        completed: false
      },
      {
        id: 303,
        title: "Aggregations and Group By",
        description: "Analyze data with aggregation functions",
        level: "intermediate",
        xp: 125,
        duration: "4 hours",
        topics: ["SUM", "AVG", "GROUP BY", "HAVING"],
        completed: false
      },
      {
        id: 304,
        title: "Database Design",
        description: "Learn how to design efficient database schemas",
        level: "advanced",
        xp: 175,
        duration: "5 hours",
        topics: ["Normalization", "Indexing", "Constraints"],
        completed: false
      },
      {
        id: 305,
        title: "Advanced SQL",
        description: "Master complex queries and performance optimization",
        level: "advanced",
        xp: 200,
        duration: "6 hours",
        topics: ["Window Functions", "CTEs", "Query Optimization"],
        completed: false
      }
    ]
  },
  {
    id: 4,
    category: "Data Analysis with Python",
    description: "Learn to analyze and visualize data using Python libraries",
    modules: [
      {
        id: 401,
        title: "Introduction to NumPy",
        description: "Master numerical computing with NumPy arrays",
        level: "beginner",
        xp: 100,
        duration: "3 hours",
        topics: ["Arrays", "Vectorization", "Broadcasting"],
        completed: false
      },
      {
        id: 402,
        title: "Data Manipulation with Pandas",
        description: "Learn to work with structured data in DataFrames",
        level: "intermediate",
        xp: 150,
        duration: "5 hours",
        topics: ["Series", "DataFrames", "Data Cleaning"],
        completed: false
      },
      {
        id: 403,
        title: "Data Visualization",
        description: "Create insightful visualizations with Matplotlib and Seaborn",
        level: "intermediate",
        xp: 125,
        duration: "4 hours",
        topics: ["Line Plots", "Bar Charts", "Heatmaps"],
        completed: false
      }
    ]
  }
];

const CourseOverview = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [loading, setLoading] = useState(true);
  const [userCompletedLessons, setUserCompletedLessons] = useState<number[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    // Simulate loading and fetch user progress
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    const fetchUserProgress = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from('user_lessons')
          .select('lesson_id')
          .eq('user_id', user.id)
          .eq('completed', true);
          
        if (error) {
          console.error("Error fetching user progress:", error);
          return;
        }
        
        if (data) {
          const completedLessonIds = data.map(item => item.lesson_id);
          setUserCompletedLessons(completedLessonIds);
        }
      } catch (error) {
        console.error("Error fetching user progress:", error);
      }
    };

    fetchUserProgress();
    
    return () => clearTimeout(timer);
  }, [user]);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    }
  };

  const getModuleIcon = (category: string) => {
    if (category.includes('Python')) return <Code className="h-5 w-5 text-blue-500" />;
    if (category.includes('SQL')) return <Database className="h-5 w-5 text-orange-500" />;
    if (category.includes('Data')) return <Book className="h-5 w-5 text-purple-500" />;
    return <Book className="h-5 w-5 text-purple-500" />;
  };

  const isModuleCompleted = (moduleId: number) => {
    return userCompletedLessons.includes(moduleId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 py-16 pt-10">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold">Learning Path</h1>
              <p className="text-muted-foreground mt-2">
                Start your journey from beginner to pro with our structured learning path
              </p>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <CardTitle><Skeleton className="h-5 w-4/5" /></CardTitle>
                    <CardDescription><Skeleton className="h-4 w-3/5" /></CardDescription>
                  </CardHeader>
                  <CardContent><Skeleton className="h-32" /></CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-10">
              {learningModules.map((category) => (
                <div key={category.id} className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    {getModuleIcon(category.category)}
                    <h2 className="text-2xl font-semibold">{category.category}</h2>
                  </div>
                  <p className="text-muted-foreground mb-6">{category.description}</p>
                  
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {category.modules.map((module) => (
                      <Card key={module.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-lg flex items-start gap-2">
                              {isModuleCompleted(module.id) && (
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                              )}
                              <span>{module.title}</span>
                            </CardTitle>
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              {module.xp} XP
                            </Badge>
                          </div>
                          <CardDescription>{module.description}</CardDescription>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                              <Badge className={getLevelColor(module.level)}>
                                {module.level.charAt(0).toUpperCase() + module.level.slice(1)}
                              </Badge>
                              <Badge variant="outline" className="flex items-center gap-1">
                                <BookOpen className="h-3 w-3" />
                                {module.duration}
                              </Badge>
                            </div>
                            
                            <div className="space-y-2">
                              <p className="text-sm font-medium">Topics covered:</p>
                              <div className="flex flex-wrap gap-2">
                                {module.topics.map((topic, index) => (
                                  <Badge key={index} variant="outline" className="bg-background">
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                        
                        <CardFooter className="flex justify-between items-center">
                          <Button 
                            onClick={() => navigate(`/learn/lesson/${module.id}`)}
                            className="w-full"
                            variant={isModuleCompleted(module.id) ? "outline" : "default"}
                          >
                            {isModuleCompleted(module.id) ? "Review Lesson" : "Start Learning"}
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CourseOverview;
