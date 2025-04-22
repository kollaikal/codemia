
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Book } from 'lucide-react';
import { DarkModeProps } from '@/types/common';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface EditLessonProps extends DarkModeProps {}

const EditLesson = ({ toggleDarkMode, isDarkMode }: EditLessonProps) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          <div className="mb-6">
            <Button variant="ghost" onClick={() => navigate(`/learn/lesson/${lessonId}`)}>
              <Book className="mr-2 h-4 w-4" />
              Back to Lesson
            </Button>
            <h1 className="text-3xl font-bold mt-2">Edit Lesson</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Edit Lesson {lessonId}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>This feature is under development. Please check back later.</p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EditLesson;
