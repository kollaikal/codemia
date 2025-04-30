
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DarkModeProps } from "@/types/common";
import { useTheme } from "@/contexts/ThemeContext";
import AuthGuard from "@/components/AuthGuard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Code, Award, Star, Clock, Zap, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface ChallengeMeta {
  id: string;
  title: string;
  description: string;
  language: string;
  difficulty: string;
  estimatedTime: string;
  xp: number;
  completed?: boolean;
}

const Challenges = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  // Fallback to context if props are not provided
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;
  
  const [activeTab, setActiveTab] = useState("weekly");
  const navigate = useNavigate();
  const [challenges, setChallenges] = useState<Record<string, ChallengeMeta[]>>({
    weekly: [],
    competitive: [],
    interview: []
  });
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserAndChallenges = async () => {
      try {
        // Get current user
        const { data: sessionData } = await supabase.auth.getSession();
        const currentUserId = sessionData.session?.user?.id;
        setUserId(currentUserId || null);

        // Fetch challenges
        const { data: weeklyChallenges } = await supabase
          .from('challenges')
          .select('*')
          .eq('type', 'weekly')
          .order('created_at', { ascending: false });
          
        const { data: competitiveChallenges } = await supabase
          .from('challenges')
          .select('*')
          .eq('type', 'competitive')
          .order('created_at', { ascending: false });
          
        const { data: interviewChallenges } = await supabase
          .from('challenges')
          .select('*')
          .eq('type', 'interview')
          .order('created_at', { ascending: false });
          
        // If user is logged in, fetch their completed challenges
        let completedChallengeIds: string[] = [];
        if (currentUserId) {
          const { data: userChallenges } = await supabase
            .from('user_challenges')
            .select('challenge_id')
            .eq('user_id', currentUserId)
            .eq('completed', true);
            
          completedChallengeIds = userChallenges?.map(uc => uc.challenge_id) || [];
        }
        
        // Process and format challenges with completion status
        const processedChallenges = {
          weekly: mapChallenges(weeklyChallenges || [], completedChallengeIds),
          competitive: mapChallenges(competitiveChallenges || [], completedChallengeIds),
          interview: mapChallenges(interviewChallenges || [], completedChallengeIds)
        };
        
        setChallenges(processedChallenges);
      } catch (error) {
        console.error("Error fetching challenges:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserAndChallenges();
  }, []);
  
  const mapChallenges = (challengesData: any[], completedIds: string[]): ChallengeMeta[] => {
    return challengesData.map(challenge => ({
      id: challenge.id,
      title: challenge.title,
      description: challenge.description,
      language: challenge.language || "python",
      difficulty: challenge.difficulty || "medium",
      estimatedTime: challenge.estimated_time || "15-20 min",
      xp: challenge.xp || 25,
      completed: completedIds.includes(challenge.id)
    }));
  };
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
    }
  };
  
  const handleStartChallenge = (challenge: ChallengeMeta) => {
    navigate(`/practice?challengeId=${challenge.id}&language=${challenge.language}&difficulty=${challenge.difficulty}`);
  };

  const renderChallenges = (challengesList: ChallengeMeta[]) => {
    if (challengesList.length === 0) {
      return (
        <div className="text-center py-10">
          <Code className="h-16 w-16 mx-auto text-muted-foreground opacity-30 mb-3" />
          <h3 className="text-lg font-medium">No challenges available</h3>
          <p className="text-sm text-muted-foreground mt-1">Check back later for new challenges</p>
        </div>
      );
    }
    
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {challengesList.map((challenge) => (
          <Card 
            key={challenge.id} 
            className={`overflow-hidden transition-all duration-200 hover:shadow-md ${
              challenge.completed ? 'border-green-500/30 dark:border-green-700/30' : ''
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{challenge.title}</CardTitle>
                  <CardDescription className="line-clamp-2 mt-1">{challenge.description}</CardDescription>
                </div>
                {challenge.completed && (
                  <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    <Award className="mr-1 h-3 w-3" />
                    Completed
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="flex items-center gap-1.5">
                  <Code className="h-3 w-3" />
                  {challenge.language === 'python' ? 'Python' : 'SQL'} 
                </Badge>
                <Badge variant="outline" className={`flex items-center gap-1.5 ${getDifficultyColor(challenge.difficulty)}`}>
                  <Star className="h-3 w-3" />
                  {challenge.difficulty.charAt(0).toUpperCase() + challenge.difficulty.slice(1)}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  {challenge.estimatedTime}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1.5">
                  <Zap className="h-3 w-3" />
                  {challenge.xp} XP
                </Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full flex items-center justify-center gap-2" 
                onClick={() => handleStartChallenge(challenge)}
              >
                {challenge.completed ? 'Practice Again' : 'Start Challenge'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  };
  
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
        
        <main className="flex-1 py-16 pt-28">
          <div className="container px-4 md:px-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold">Coding Challenges</h1>
              <p className="text-muted-foreground mt-1">
                Test your skills with our programming challenges and improve your coding abilities
              </p>
            </div>
            
            <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="weekly">Weekly Challenges</TabsTrigger>
                <TabsTrigger value="competitive">Competitive Coding</TabsTrigger>
                <TabsTrigger value="interview">Interview Prep</TabsTrigger>
              </TabsList>
              
              <TabsContent value="weekly" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold">Weekly Challenges</h2>
                    <p className="text-sm text-muted-foreground">New challenges every week to keep your skills sharp</p>
                  </div>
                </div>
                
                {loading ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {[1, 2].map(i => (
                      <Card key={i} className="opacity-70">
                        <CardHeader>
                          <div className="h-6 bg-muted rounded w-3/4"></div>
                          <div className="h-4 bg-muted rounded w-1/2 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-2">
                            <div className="h-6 bg-muted rounded w-16"></div>
                            <div className="h-6 bg-muted rounded w-16"></div>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <div className="h-9 bg-muted rounded w-full"></div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                ) : (
                  renderChallenges(challenges.weekly)
                )}
              </TabsContent>
              
              <TabsContent value="competitive" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold">Competitive Coding</h2>
                    <p className="text-sm text-muted-foreground">Advanced problems for algorithm enthusiasts</p>
                  </div>
                </div>
                
                {loading ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {[1, 2].map(i => (
                      <Card key={i} className="opacity-70">
                        <CardHeader>
                          <div className="h-6 bg-muted rounded w-3/4"></div>
                          <div className="h-4 bg-muted rounded w-1/2 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-2">
                            <div className="h-6 bg-muted rounded w-16"></div>
                            <div className="h-6 bg-muted rounded w-16"></div>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <div className="h-9 bg-muted rounded w-full"></div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                ) : (
                  renderChallenges(challenges.competitive)
                )}
              </TabsContent>
              
              <TabsContent value="interview" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold">Interview Preparation</h2>
                    <p className="text-sm text-muted-foreground">Common technical interview questions and problems</p>
                  </div>
                </div>
                
                {loading ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {[1, 2].map(i => (
                      <Card key={i} className="opacity-70">
                        <CardHeader>
                          <div className="h-6 bg-muted rounded w-3/4"></div>
                          <div className="h-4 bg-muted rounded w-1/2 mt-2"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-2">
                            <div className="h-6 bg-muted rounded w-16"></div>
                            <div className="h-6 bg-muted rounded w-16"></div>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <div className="h-9 bg-muted rounded w-full"></div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                ) : (
                  renderChallenges(challenges.interview)
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Challenges;
