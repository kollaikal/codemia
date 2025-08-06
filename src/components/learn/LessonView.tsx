
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, PlayCircle, Code, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { marked } from 'marked';
import { getDifficultyColor } from '@/lib/utils';
import CodeEditor from '@/components/CodeEditor';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

// Define a proper interface for Lesson
interface Lesson {
  id: number;
  title: string;
  description: string;
  content: string;
  video_url: string;
  category: string;
  level: string;
  xp: number;
  created_at: string;
  sort_order: number;
  code_example?: string; // Make code_example optional
}

// Mock data for related videos
const relatedVideos = [
  {
    id: 1,
    title: "Python Functions Explained",
    url: "https://www.youtube.com/embed/9Os0o3wzS_I",
    thumbnail: "https://img.youtube.com/vi/9Os0o3wzS_I/maxresdefault.jpg",
    duration: "15:42"
  },
  {
    id: 2,
    title: "Python Data Structures",
    url: "https://www.youtube.com/embed/R-HLU9Fl5ug",
    thumbnail: "https://img.youtube.com/vi/R-HLU9Fl5ug/maxresdefault.jpg",
    duration: "22:18"
  }
];

interface LessonViewProps {
  toggleDarkMode?: () => void;
  isDarkMode?: boolean;
}

const LessonView = ({ toggleDarkMode, isDarkMode }: LessonViewProps = {}) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { toast } = useToast();
  const { user } = useAuth();
  const [completed, setCompleted] = useState(false);

  // Fetch the lesson data
  const {
    data: lesson,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['lesson', lessonId],
    queryFn: async () => {
      // For now, simply return mock data until Supabase is set up
      const mockLesson: Lesson = {
        id: Number(lessonId),
        title: 'Introduction to Python Basics',
        description: 'Learn the fundamental concepts of Python programming.',
        content: `
# Introduction to Python

Python is a high-level, interpreted programming language known for its readability and simplicity.

## Getting Started

To run Python code, you'll need to install Python on your machine. You can download it from [python.org](https://python.org).

## Variables and Data Types

Python has several built-in data types:
- Strings: \`"Hello World"\`
- Numbers: \`42\` or \`3.14\`
- Lists: \`[1, 2, 3]\`
- Dictionaries: \`{"name": "John", "age": 30}\`
- Booleans: \`True\` or \`False\`

## Example

\`\`\`python
# This is a simple Python program
name = "Student"
print(f"Hello, {name}!")

# A simple function
def greet(person):
    return f"Welcome, {person}!"

message = greet("Programmer")
print(message)
\`\`\`

Try running this code and experiment with different values!
        `,
        video_url: 'https://www.youtube.com/embed/kqtD5dpn9C8',
        category: 'Python',
        level: 'Beginner',
        xp: 50,
        created_at: new Date().toISOString(),
        sort_order: 1,
        code_example: `# This is a sample code
print("Hello, world!")
name = input("What's your name? ")
print(f"Nice to meet you, {name}!")
`
      };
      return mockLesson;
    }
  });

  const handleComplete = async () => {
    try {
      // In a real implementation, this would save to Supabase
      setCompleted(true);
      toast({
        title: "Lesson completed!",
        description: `You've earned ${lesson?.xp || 0} XP.`,
      });
    } catch (error) {
      console.error("Error marking lesson as complete:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to mark lesson as complete.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8 animate-pulse">
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-6 w-1/2 mb-8" />
        <div className="grid gap-8">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !lesson) {
    return (
      <div className="container py-8">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold mb-4">Error Loading Lesson</h2>
          <p className="mb-4">We couldn't load this lesson. Please try again later.</p>
          <Button asChild>
            <Link to="/learn">Back to Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <Link to="/learn" className="text-primary hover:underline flex items-center">
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to Courses
          </Link>
          <Badge
            variant="outline"
            className={`${getDifficultyColor(lesson.level)} px-3 py-1`}
          >
            {lesson.level}
          </Badge>
        </div>
        
        <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
        <p className="text-muted-foreground mb-4">{lesson.description}</p>
        
        <div className="flex items-center space-x-4 mb-6">
          <Badge variant="secondary" className="px-3 py-1">
            {lesson.category}
          </Badge>
          <div className="text-sm text-muted-foreground">
            {lesson.xp} XP
          </div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <Card className="p-6 mb-8">
            <div 
              className="prose dark:prose-invert max-w-none" 
              dangerouslySetInnerHTML={{ __html: marked(lesson.content) }} 
            />
          </Card>

          {lesson.code_example && (
            <Card className="p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Code className="mr-2 h-5 w-5" /> Practice Code
              </h2>
              <CodeEditor 
                defaultValue={lesson.code_example} 
                language="python"
                readOnly={true}
              />
            </Card>
          )}
          
          <div className="flex justify-between mt-8">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous Lesson
            </Button>
            
            {completed ? (
              <Button disabled className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="mr-2 h-4 w-4" /> Completed
              </Button>
            ) : (
              <Button onClick={handleComplete}>
                Mark as Complete
              </Button>
            )}
            
            <Button>
              Next Lesson <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="md:col-span-2">
          {lesson.video_url && (
            <Card className="p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <PlayCircle className="mr-2 h-5 w-5" /> Video Tutorial
              </h2>
              <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-md">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={lesson.video_url}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </Card>
          )}
          
          <Card className="p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <PlayCircle className="mr-2 h-5 w-5" /> Related Videos
            </h2>
            <div className="space-y-4">
              {relatedVideos.map(video => (
                <div key={video.id} className="flex gap-3">
                  <div className="relative flex-shrink-0 w-24 h-16 rounded overflow-hidden">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium line-clamp-2">{video.title}</h3>
                    <a 
                      href={video.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline mt-1 inline-block"
                    >
                      Watch now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Related Resources</h2>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="text-primary hover:underline">
                  Python Documentation
                </Link>
              </li>
              <li>
                <Link to="#" className="text-primary hover:underline">
                  Practice Exercises
                </Link>
              </li>
              <li>
                <Link to="#" className="text-primary hover:underline">
                  Community Forum
                </Link>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LessonView;
