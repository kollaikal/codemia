import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { PlayCircle, BookOpen, Code, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface InternalTutorial {
  id: string;
  title: string;
  description: string;
  language: 'python' | 'typescript' | 'c' | 'cpp' | 'dsa' | 'systemDesign';
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  realWorldExample: string;
}

const internalTutorials: InternalTutorial[] = [
  {
    id: 'python-basics',
    title: 'Python Fundamentals',
    description: 'Master Python basics with AI-powered feedback loops and real-time code analysis.',
    language: 'python',
    level: 'beginner',
    duration: '2 hours',
    realWorldExample: 'Build a data processing script for e-commerce analytics'
  },
  {
    id: 'typescript-development',
    title: 'TypeScript Development',
    description: 'Build type-safe applications with modern TypeScript techniques.',
    language: 'typescript',
    level: 'intermediate',
    duration: '2.5 hours',
    realWorldExample: 'Create a scalable web application with type safety'
  },
  {
    id: 'c-programming',
    title: 'C Programming Mastery',
    description: 'Learn system programming and memory management with C.',
    language: 'c',
    level: 'intermediate',
    duration: '3 hours',
    realWorldExample: 'Build a file system utility'
  },
  {
    id: 'cpp-development',
    title: 'C++ Object-Oriented Programming',
    description: 'Master object-oriented programming with modern C++.',
    language: 'cpp',
    level: 'advanced',
    duration: '4 hours',
    realWorldExample: 'Create a game engine architecture'
  },
  {
    id: 'dsa-mastery',
    title: 'Data Structures & Algorithms',
    description: 'Master algorithmic thinking and problem-solving techniques.',
    language: 'dsa',
    level: 'intermediate',
    duration: '5 hours',
    realWorldExample: 'Optimize a search and recommendation system'
  },
  {
    id: 'system-design',
    title: 'System Design Principles',
    description: 'Learn to design scalable and resilient distributed systems.',
    language: 'systemDesign',
    level: 'advanced',
    duration: '3 hours',
    realWorldExample: 'Design a social media platform architecture'
  }
];

const getLanguageIcon = (language: string) => {
  switch (language) {
    case 'python': return <Code className="h-5 w-5 text-blue-500" />;
    case 'typescript': return <Code className="h-5 w-5 text-cyan-500" />;
    case 'c': return <Code className="h-5 w-5 text-gray-600" />;
    case 'cpp': return <Code className="h-5 w-5 text-blue-700" />;
    case 'dsa': return <BookOpen className="h-5 w-5 text-green-600" />;
    case 'systemDesign': return <Zap className="h-5 w-5 text-purple-600" />;
    default: return <Code className="h-5 w-5" />;
  }
};

const getLevelColor = (level: string) => {
  switch (level) {
    case 'beginner': return 'bg-green-100 text-green-800';
    case 'intermediate': return 'bg-yellow-100 text-yellow-800';
    case 'advanced': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const InternalTutorials = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            AI-Powered Learning Paths
          </h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Master programming languages through personalized AI feedback and real-world applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {internalTutorials.map((tutorial) => (
            <Card key={tutorial.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-card to-card/50">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getLanguageIcon(tutorial.language)}
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{tutorial.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(tutorial.level)}`}>
                          {tutorial.level}
                        </span>
                        <span className="text-xs text-muted-foreground">{tutorial.duration}</span>
                      </div>
                    </div>
                  </div>
                  <PlayCircle className="h-8 w-8 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {tutorial.description}
                </p>

                <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Real-world Example:</p>
                  <p className="text-sm text-foreground">{tutorial.realWorldExample}</p>
                </div>

                <Button className="w-full group-hover:scale-105 transition-transform" asChild>
                  <Link to={`/learn/language/${tutorial.language}`}>
                    Start Learning
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild className="bg-background/50 backdrop-blur-sm">
            <Link to="/learn">
              Explore Full Curriculum
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InternalTutorials;