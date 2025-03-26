
import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';

// Import components directly rather than using React.lazy to ensure faster initial loading
import Loading from '@/components/Loading';
import CreateLesson from '@/components/learn/CreateLesson';
import EditLesson from '@/components/learn/EditLesson';
import ManageLessons from '@/components/learn/ManageLessons';
import FeedbackView from '@/components/learn/FeedbackView';
import CourseOverview from '@/components/learn/CourseOverview';
import CategoryView from '@/components/learn/CategoryView';
import LessonView from '@/components/learn/LessonView';
import QuizView from '@/components/learn/QuizView';

const Learn: React.FC = () => {
  const { toggleDarkMode, isDarkMode } = useTheme();
  
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<CourseOverview toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/category/:categoryId" element={<CategoryView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/lesson/:lessonId" element={<LessonView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/lesson/:lessonId/quiz" element={<QuizView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/lesson/:lessonId/feedback" element={<FeedbackView toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/create" element={<CreateLesson toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/edit/:lessonId" element={<EditLesson toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/manage" element={<ManageLessons toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="*" element={<Navigate to="/learn" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Learn;
