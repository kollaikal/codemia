import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Wand2, BookOpen, Clock, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface AILessonGeneratorProps {
  onLessonGenerated: (lesson: any) => void;
}

const AILessonGenerator: React.FC<AILessonGeneratorProps> = ({ onLessonGenerated }) => {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('beginner');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast({
        variant: "destructive",
        title: "Topic Required",
        description: "Please enter a topic for your lesson.",
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const response = await supabase.functions.invoke('ai-lesson-generator', {
        body: {
          topic: topic.trim(),
          level,
          learningObjectives: [
            'Understand core concepts',
            'Practice with examples',
            'Build practical skills'
          ]
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      const { lesson } = response.data;
      onLessonGenerated(lesson);
      
      toast({
        title: "✨ Lesson Generated!",
        description: `Created a personalized ${level} lesson on "${topic}"`,
      });
      
      // Reset form
      setTopic('');
      setLevel('beginner');
      
    } catch (error) {
      console.error('Error generating lesson:', error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate lesson. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const suggestedTopics = [
    'Python Variables and Data Types',
    'JavaScript Functions and Scope',
    'HTML Semantic Elements',
    'CSS Flexbox Layout',
    'React State Management', 
    'SQL Database Queries',
    'Git Version Control',
    'API Integration Basics'
  ];

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-purple-500" />
          AI Lesson Generator
        </CardTitle>
        <p className="text-muted-foreground">
          Create personalized programming lessons tailored to your learning goals
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="topic">What would you like to learn?</Label>
          <Input
            id="topic"
            placeholder="e.g., Python loops and conditionals"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="text-base"
          />
          
          {/* Suggested Topics */}
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs text-muted-foreground">Suggestions:</span>
            {suggestedTopics.slice(0, 4).map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => setTopic(suggestion)}
                className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded-md transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="level">Difficulty Level</Label>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Beginner - New to programming
                </div>
              </SelectItem>
              <SelectItem value="intermediate">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  Intermediate - Some experience
                </div>
              </SelectItem>
              <SelectItem value="advanced">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Advanced - Experienced developer
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
          <div className="text-center">
            <BookOpen className="h-6 w-6 text-blue-500 mx-auto mb-2" />
            <p className="text-xs font-medium">Interactive</p>
            <p className="text-xs text-muted-foreground">Hands-on exercises</p>
          </div>
          <div className="text-center">
            <Clock className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="text-xs font-medium">20-30 min</p>
            <p className="text-xs text-muted-foreground">Perfect length</p>
          </div>
          <div className="text-center">
            <Award className="h-6 w-6 text-purple-500 mx-auto mb-2" />
            <p className="text-xs font-medium">XP Rewards</p>
            <p className="text-xs text-muted-foreground">Track progress</p>
          </div>
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating || !topic.trim()}
          className="w-full h-12 text-base"
        >
          {isGenerating ? (
            <>
              <Wand2 className="h-4 w-4 mr-2 animate-spin" />
              Generating Your Perfect Lesson...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" />
              Generate AI Lesson
            </>
          )}
        </Button>
        
        <p className="text-xs text-center text-muted-foreground">
          Each lesson includes step-by-step explanations, interactive code examples, 
          quizzes, and practice exercises tailored to your level.
        </p>
      </CardContent>
    </Card>
  );
};

export default AILessonGenerator;