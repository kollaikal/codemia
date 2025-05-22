import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { PlayCircle, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface Tutorial {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  category: string;
  duration: string;
}

const tutorials: Tutorial[] = [
  {
    id: '1',
    title: 'Python Basics for Beginners',
    description: 'Learn the fundamentals of Python programming including variables, data types, and control structures.',
    thumbnail: 'https://img.youtube.com/vi/kqtD5dpn9C8/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
    category: 'Python',
    duration: '45 min'
  },
  {
    id: '2',
    title: 'SQL Fundamentals',
    description: 'Master SQL queries, joins, and database management in this comprehensive tutorial.',
    thumbnail: 'https://img.youtube.com/vi/HXV3zeQKqGY/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/HXV3zeQKqGY',
    category: 'SQL',
    duration: '1h 12min'
  },
  {
    id: '3',
    title: 'Data Analysis with Python',
    description: 'Learn how to analyze data using Python libraries like Pandas and NumPy.',
    thumbnail: 'https://img.youtube.com/vi/r-uOLxNrNk8/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/r-uOLxNrNk8',
    category: 'Python',
    duration: '58 min'
  }
];

const VideoTutorials = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/20">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
            Video Tutorials
          </h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Enhance your learning with our curated collection of free video tutorials on Python and SQL programming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {tutorials.map((tutorial) => (
            <Card key={tutorial.id} className="overflow-hidden flex flex-col h-full">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={tutorial.thumbnail}
                  alt={tutorial.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <PlayCircle className="h-16 w-16 text-white" />
                </div>
              </div>
              <CardContent className="flex flex-col flex-grow p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-primary/10 text-primary">
                    {tutorial.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {tutorial.duration}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2 line-clamp-2">{tutorial.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{tutorial.description}</p>
                <div className="mt-auto flex flex-col sm:flex-row gap-2">
                  <Button className="w-full" asChild>
                    <a href={tutorial.videoUrl} target="_blank" rel="noopener noreferrer">
                      Watch Now <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link to="/learn">
              View All Tutorials <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideoTutorials;
