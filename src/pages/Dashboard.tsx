
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DarkModeProps } from "@/types/common";
import { useTheme } from "@/contexts/ThemeContext";
import AuthGuard from "@/components/AuthGuard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Code, Play, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  // Fallback to context if props are not provided
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;
  const [username, setUsername] = useState("Student");
  const [userStats, setUserStats] = useState({
    completedLessons: 0,
    completedChallenges: 0,
    totalXP: 0
  });
  
  useEffect(() => {
    const getUserData = async () => {
      try {
        // Get user data from localStorage
        const userData = localStorage.getItem("codemia_user");
        if (userData) {
          const parsedData = JSON.parse(userData);
          setUsername(parsedData.name || "Student");
        }
        
        // Get session to identify user
        const { data: sessionData } = await supabase.auth.getSession();
        
        if (sessionData.session?.user) {
          // Get user progress data from Supabase
          const userId = sessionData.session.user.id;
          
          // Query lessons completed
          const { data: lessonsData } = await supabase
            .from('user_lessons')
            .select('*')
            .eq('user_id', userId)
            .eq('completed', true);
            
          // Query challenges completed
          const { data: challengesData } = await supabase
            .from('user_challenges')
            .select('*')
            .eq('user_id', userId)
            .eq('completed', true);
            
          setUserStats({
            completedLessons: lessonsData?.length || 0,
            completedChallenges: challengesData?.length || 0,
            totalXP: (parseInt(localStorage.getItem("codemia_xp") || "0"))
          });
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    
    getUserData();
  }, []);
  
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
        
        <main className="flex-1 py-16 pt-28">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold">Welcome, {username}!</h1>
                <p className="text-muted-foreground mt-1">Track your progress and continue learning</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Link to="/profile">
                  <Button variant="outline" className="flex items-center gap-2">
                    <User size={16} />
                    View Profile
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">Completed Lessons</CardTitle>
                  <CardDescription>Your learning progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{userStats.completedLessons}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">Solved Challenges</CardTitle>
                  <CardDescription>Your coding achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{userStats.completedChallenges}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">Total XP</CardTitle>
                  <CardDescription>Your experience points</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{userStats.totalXP}</div>
                </CardContent>
              </Card>
            </div>
            
            <h2 className="text-2xl font-bold mb-6">Continue Learning</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle>Interactive Lessons</CardTitle>
                  <CardDescription>
                    Learn programming concepts with our step-by-step lessons
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>Continue where you left off or explore new topics.</p>
                  <Link to="/learn">
                    <Button className="mt-2 gap-2">
                      <Code className="h-4 w-4" />
                      Go to Lessons
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-800">
                <CardHeader>
                  <CardTitle>Coding Challenges</CardTitle>
                  <CardDescription>
                    Put your skills to the test with interactive challenges
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>Practice with real-world coding problems and receive AI feedback.</p>
                  <Link to="/practice">
                    <Button className="mt-2 gap-2" variant="secondary">
                      <Play className="h-4 w-4" />
                      Practice Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Dashboard;
