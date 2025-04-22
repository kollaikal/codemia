
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Book, BookOpen, Code, Database, Star, CircleCheck } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { DarkModeProps } from '@/types/common';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const learningModules = [
  {
    id: 1,
    category: "Python Fundamentals",
    description: "Master the basics of Python programming",
    modules: [
      {
        id: 101,
        title: "Introduction to Python",
        description: "Learn about variables, data types, and basic operations",
        level: "beginner",
        xp: 50,
        duration: "2 hours",
        topics: ["Variables", "Data Types", "Operators"]
      },
      {
        id: 102,
        title: "Control Flow",
        description: "Master if statements, loops, and conditional logic",
        level: "beginner",
        xp: 75,
        duration: "3 hours",
        topics: ["If Statements", "Loops", "Break/Continue"]
      },
      {
        id: 103,
        title: "Functions and Modules",
        description: "Learn to write reusable code with functions",
        level: "intermediate",
        xp: 100,
        duration: "4 hours",
        topics: ["Function Definition", "Parameters", "Return Values"]
      }
    ]
  },
  {
    id: 2,
    category: "Data Structures",
    description: "Learn essential data structures in Python",
    modules: [
      {
        id: 201,
        title: "Lists and Tuples",
        description: "Master Python's sequence data types",
        level: "beginner",
        xp: 75,
        duration: "3 hours",
        topics: ["List Operations", "Tuple Basics", "Slicing"]
      },
      {
        id: 202,
        title: "Dictionaries and Sets",
        description: "Work with key-value pairs and unique collections",
        level: "intermediate",
        xp: 100,
        duration: "4 hours",
        topics: ["Dictionary Methods", "Set Operations", "Use Cases"]
      }
    ]
  },
  {
    id: 3,
    category: "SQL Essentials",
    description: "Master database operations with SQL",
    modules: [
      {
        id: 301,
        title: "Basic Queries",
        description: "Learn fundamental SQL query operations",
        level: "beginner",
        xp: 50,
        duration: "2 hours",
        topics: ["SELECT", "WHERE", "ORDER BY"]
      },
      {
        id: 302,
        title: "Joins and Relations",
        description: "Master table relationships and joins",
        level: "intermediate",
        xp: 100,
        duration: "4 hours",
        topics: ["INNER JOIN", "LEFT JOIN", "Subqueries"]
      }
    ]
  }
];

const CourseOverview = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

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
    return <Book className="h-5 w-5 text-purple-500" />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

      <main className="flex-1 py-16 pt-28">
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
                            <CardTitle className="text-lg">{module.title}</CardTitle>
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
                          >
                            Start Learning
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

      <Footer />
    </div>
  );
};

export default CourseOverview;
