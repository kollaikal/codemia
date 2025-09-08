import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Trophy, 
  Target, 
  BookOpen,
  Code,
  Brain,
  Zap,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface Challenge {
  id: number;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  language: string;
  topic_tags: string[];
  description: string;
  starter_code: string;
  test_cases: any;
  hints: string[];
}

interface UserProgress {
  challengeId: number;
  attempts: number;
  completed: boolean;
  bestTime: number;
  hintsUsed: number;
  lastAttempt: Date;
}

interface ChallengeProgressTrackerProps {
  language: string;
  currentTopics: string[];
  onChallengeSelect: (challenge: Challenge) => void;
}

const ChallengeProgressTracker: React.FC<ChallengeProgressTrackerProps> = ({
  language,
  currentTopics,
  onChallengeSelect
}) => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  useEffect(() => {
    loadChallenges();
    loadUserProgress();
  }, [language, currentTopics]);

  const loadChallenges = async () => {
    try {
      let query = supabase
        .from('coding_challenges')
        .select('*')
        .eq('language', language);

      if (currentTopics.length > 0) {
        query = query.overlaps('topic_tags', currentTopics);
      }

      const { data, error } = await query.order('difficulty').limit(20);

      if (error) throw error;
      setChallenges(data?.map(challenge => ({
        ...challenge,
        difficulty: challenge.difficulty as "easy" | "medium" | "hard",
        hints: Array.isArray(challenge.hints) ? challenge.hints.map(String) : 
               typeof challenge.hints === 'string' ? [challenge.hints] : 
               challenge.hints ? Object.values(challenge.hints as any).filter(h => typeof h === 'string').map(String) : []
      })) || []);
    } catch (error) {
      console.error('Error loading challenges:', error);
    }
  };

  const loadUserProgress = async () => {
    try {
      // This would typically come from a user_challenge_progress table
      // For now, we'll simulate some progress data
      setUserProgress([]);
    } catch (error) {
      console.error('Error loading user progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return <CheckCircle2 className="h-4 w-4" />;
      case 'medium': return <AlertTriangle className="h-4 w-4" />;
      case 'hard': return <XCircle className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  const getProgressForChallenge = (challengeId: number) => {
    return userProgress.find(p => p.challengeId === challengeId);
  };

  const calculateOverallProgress = () => {
    if (challenges.length === 0) return 0;
    const completed = userProgress.filter(p => p.completed).length;
    return Math.round((completed / challenges.length) * 100);
  };

  const filteredChallenges = selectedDifficulty === 'all' 
    ? challenges 
    : challenges.filter(c => c.difficulty === selectedDifficulty);

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Challenge Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">
                  {userProgress.filter(p => p.completed).length} / {challenges.length}
                </span>
              </div>
              <Progress value={calculateOverallProgress()} className="h-2" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {userProgress.filter(p => p.completed).length}
                </div>
                <div className="text-xs text-muted-foreground">Solved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {userProgress.filter(p => !p.completed && p.attempts > 0).length}
                </div>
                <div className="text-xs text-muted-foreground">In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-muted-foreground">
                  {challenges.length - userProgress.length}
                </div>
                <div className="text-xs text-muted-foreground">Not Started</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Filter by difficulty:</span>
            {['all', 'easy', 'medium', 'hard'].map((diff) => (
              <Button
                key={diff}
                variant={selectedDifficulty === diff ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedDifficulty(diff)}
                className="capitalize"
              >
                {diff}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Challenge List */}
      <div className="space-y-3">
        {filteredChallenges.map((challenge) => {
          const progress = getProgressForChallenge(challenge.id);
          const isCompleted = progress?.completed || false;
          const attempts = progress?.attempts || 0;

          return (
            <Card 
              key={challenge.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isCompleted ? 'border-green-200 bg-green-50/30' : ''
              }`}
              onClick={() => onChallengeSelect(challenge)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm">{challenge.title}</h3>
                      {isCompleted && (
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {challenge.description}
                    </p>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getDifficultyColor(challenge.difficulty)}`}
                      >
                        {getDifficultyIcon(challenge.difficulty)}
                        <span className="ml-1 capitalize">{challenge.difficulty}</span>
                      </Badge>
                      
                      {challenge.topic_tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      
                      {challenge.topic_tags.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{challenge.topic_tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2 ml-4">
                    {attempts > 0 && (
                      <div className="text-xs text-muted-foreground">
                        {attempts} attempt{attempts > 1 ? 's' : ''}
                      </div>
                    )}
                    
                    {progress?.bestTime && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {Math.round(progress.bestTime / 60)}m
                      </div>
                    )}
                    
                    <Button size="sm" variant="outline">
                      {isCompleted ? 'Review' : attempts > 0 ? 'Continue' : 'Start'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        {filteredChallenges.length === 0 && (
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No challenges found for the selected criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ChallengeProgressTracker;