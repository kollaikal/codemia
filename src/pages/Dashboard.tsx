import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Code, Database, Trophy, User, BarChart3, GraduationCap, Clock, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DarkModeProps } from "@/types/common";

const Dashboard = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const userStats = {
    name: "John Doe",
    level: 12,
    xp: 3620,
    nextLevelXp: 5000,
    streak: 8,
    totalCompletedChallenges: 42,
    rank: 237,
  };

  const learningPaths = [
    {
      id: 1,
      title: "SQL Fundamentals",
      icon: <Database className="h-5 w-5" />,
      progress: 70,
      completedLessons: 7,
      totalLessons: 10,
      level: "Beginner",
    },
    {
      id: 2,
      title: "Python Basics",
      icon: <Code className="h-5 w-5" />,
      progress: 40,
      completedLessons: 4,
      totalLessons: 10,
      level: "Beginner",
    },
    {
      id: 3,
      title: "Data Analysis with SQL",
      icon: <BarChart3 className="h-5 w-5" />,
      progress: 20,
      completedLessons: 2,
      totalLessons: 10,
      level: "Intermediate",
    },
    {
      id: 4,
      title: "Python for Data Science",
      icon: <BookOpen className="h-5 w-5" />,
      progress: 10,
      completedLessons: 1,
      totalLessons: 10,
      level: "Advanced",
    },
  ];

  const recentChallenges = [
    {
      id: 1,
      title: "SELECT Basics",
      category: "SQL",
      difficulty: "Easy",
      completed: true,
      date: "2 days ago",
    },
    {
      id: 2,
      title: "JOIN Operations",
      category: "SQL",
      difficulty: "Medium",
      completed: true,
      date: "3 days ago",
    },
    {
      id: 3,
      title: "Python Lists",
      category: "Python",
      difficulty: "Easy",
      completed: true,
      date: "5 days ago",
    },
    {
      id: 4,
      title: "Advanced Filtering",
      category: "SQL",
      difficulty: "Hard",
      completed: false,
      date: "In progress",
    },
  ];

  const certifications = [
    {
      id: 1,
      title: "SQL Fundamentals",
      progress: 70,
      status: "In Progress",
    },
    {
      id: 2,
      title: "Python Basics",
      progress: 40,
      status: "In Progress",
    },
  ];

  const leaderboard = [
    { rank: 1, name: "Alexandra S.", xp: 12500, avatar: "https://randomuser.me/api/portraits/women/32.jpg" },
    { rank: 2, name: "Michael T.", xp: 11200, avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
    { rank: 3, name: "Sofia R.", xp: 10800, avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
    { rank: 4, name: "James L.", xp: 9600, avatar: "https://randomuser.me/api/portraits/men/22.jpg" },
    { rank: 5, name: "Emma C.", xp: 9100, avatar: "https://randomuser.me/api/portraits/women/29.jpg" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* User Profile Card */}
            <Card className="lg:col-span-3 animate-fade-in">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-semibold">
                      {userStats.name.split(" ").map(name => name[0]).join("")}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold">{userStats.name}</h2>
                    <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>Level {userStats.level}</span>
                      <span className="mx-1">•</span>
                      <Trophy className="h-4 w-4" />
                      <span>Rank #{userStats.rank}</span>
                      <span className="mx-1">•</span>
                      <Clock className="h-4 w-4" />
                      <span>{userStats.streak} day streak</span>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>XP: {userStats.xp} / {userStats.nextLevelXp}</span>
                        <span>{Math.round((userStats.xp / userStats.nextLevelXp) * 100)}%</span>
                      </div>
                      <Progress value={(userStats.xp / userStats.nextLevelXp) * 100} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap md:flex-nowrap gap-2 mt-4 md:mt-0">
                    <Link to="/practice">
                      <Button className="w-full md:w-auto">Practice Now</Button>
                    </Link>
                    <Link to="/profile">
                      <Button variant="outline" className="w-full md:w-auto">View Profile</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Main Dashboard Content */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="learning" className="w-full animate-fade-in">
                <TabsList className="w-full grid grid-cols-2">
                  <TabsTrigger value="learning">Learning Paths</TabsTrigger>
                  <TabsTrigger value="recent">Recent Challenges</TabsTrigger>
                </TabsList>
                
                <TabsContent value="learning" className="mt-6 space-y-4">
                  {learningPaths.map((path) => (
                    <Card key={path.id} className="hover:shadow-md transition-all duration-200">
                      <CardHeader className="p-5 pb-3">
                        <div className="flex justify-between">
                          <div className="flex items-center gap-2">
                            <div className="p-2 rounded-md bg-primary/10 text-primary">
                              {path.icon}
                            </div>
                            <div>
                              <CardTitle className="text-lg">{path.title}</CardTitle>
                              <CardDescription className="flex items-center mt-1">
                                <span className="text-xs rounded-full px-2 py-0.5 bg-muted">
                                  {path.level}
                                </span>
                                <span className="mx-2">•</span>
                                <span>{path.completedLessons}/{path.totalLessons} lessons</span>
                              </CardDescription>
                            </div>
                          </div>
                          <div className="text-2xl font-bold text-primary">
                            {path.progress}%
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="px-5 pb-1">
                        <Progress value={path.progress} className="h-2" />
                      </CardContent>
                      <CardFooter className="p-5 pt-3 flex justify-between">
                        <span className="text-sm text-muted-foreground">
                          {path.totalLessons - path.completedLessons} lessons remaining
                        </span>
                        <Link to={`/learn/${path.id}`}>
                          <Button variant="ghost" size="sm">
                            Continue Learning
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </TabsContent>
                
                <TabsContent value="recent" className="mt-6 space-y-4">
                  {recentChallenges.map((challenge) => (
                    <Card key={challenge.id} className="hover:shadow-md transition-all duration-200">
                      <CardHeader className="p-5 pb-3">
                        <div className="flex justify-between">
                          <div>
                            <CardTitle className="text-lg">{challenge.title}</CardTitle>
                            <CardDescription className="flex items-center mt-1">
                              <span className={`text-xs rounded-full px-2 py-0.5 ${
                                challenge.category === "SQL" 
                                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" 
                                  : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                              }`}>
                                {challenge.category}
                              </span>
                              <span className="mx-2">•</span>
                              <span className={`text-xs rounded-full px-2 py-0.5 ${
                                challenge.difficulty === "Easy" 
                                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                                  : challenge.difficulty === "Medium"
                                  ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                                  : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                              }`}>
                                {challenge.difficulty}
                              </span>
                            </CardDescription>
                          </div>
                          <div className={`text-sm font-medium ${
                            challenge.completed 
                              ? "text-green-600 dark:text-green-400" 
                              : "text-muted-foreground"
                          }`}>
                            {challenge.completed ? "Completed" : "In Progress"}
                          </div>
                        </div>
                      </CardHeader>
                      <CardFooter className="p-5 pt-3 flex justify-between">
                        <span className="text-sm text-muted-foreground">
                          {challenge.date}
                        </span>
                        <Link to={`/practice/${challenge.id}`}>
                          <Button variant="ghost" size="sm">
                            {challenge.completed ? "View Solution" : "Continue"}
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
              
              <Card className="animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Certifications
                  </CardTitle>
                  <CardDescription>
                    Complete your learning paths to earn professional certificates
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium">{cert.title}</div>
                          <div className="text-sm text-muted-foreground">{cert.status}</div>
                        </div>
                        <div className="text-sm font-medium">{cert.progress}%</div>
                      </div>
                      <Progress value={cert.progress} className="h-2" />
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    View All Certifications
                  </Button>
                </CardFooter>
              </Card>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Leaderboard
                  </CardTitle>
                  <CardDescription>
                    Top performers this week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaderboard.map((user, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3"
                      >
                        <div className="flex-shrink-0 w-5 text-center font-medium text-muted-foreground">
                          {user.rank}
                        </div>
                        <div className="h-9 w-9 rounded-full overflow-hidden">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 truncate">
                          <div className="font-medium truncate">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.xp.toLocaleString()} XP</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to="/leaderboard" className="w-full">
                    <Button variant="outline" className="w-full">
                      View Full Leaderboard
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
              
              <Card className="animate-fade-in">
                <CardHeader>
                  <CardTitle>Daily Streak</CardTitle>
                  <CardDescription>
                    You're on a {userStats.streak} day streak!
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between">
                    {[...Array(7)].map((_, i) => {
                      const isActive = i < userStats.streak % 7;
                      return (
                        <div
                          key={i}
                          className={`h-10 w-10 rounded-full flex items-center justify-center border ${
                            isActive
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-muted border-border"
                          }`}
                        >
                          {isActive && <Check className="h-5 w-5" />}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">
                    Complete Today's Challenge
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
