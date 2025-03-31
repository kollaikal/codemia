
import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loading from '@/components/Loading';
import AuthGuard from '@/components/AuthGuard';
import { DarkModeProps } from '@/types/common';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTheme } from '@/contexts/ThemeContext';

// Import components directly instead of lazy loading
import CourseOverview from '@/components/learn/CourseOverview';
import CategoryView from '@/components/learn/CategoryView';
import LessonView from '@/components/learn/LessonView';
import QuizView from '@/components/learn/QuizView';
import FeedbackView from '@/components/learn/FeedbackView';
import CreateLesson from '@/components/learn/CreateLesson';
import EditLesson from '@/components/learn/EditLesson';
import ManageLessons from '@/components/learn/ManageLessons';

const Learn: React.FC<DarkModeProps> = ({ toggleDarkMode, isDarkMode }) => {
  // Fallback to context if props are not provided
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;

  console.log("Learn page rendered with darkMode:", finalIsDarkMode);
  
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col w-full">
        <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
        
        <div className="flex-grow w-full pt-16 pb-8">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<CourseOverview toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/category/:categoryId" element={<CategoryView toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/lesson/:lessonId" element={<LessonView toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/lesson/:lessonId/quiz" element={<QuizView toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/lesson/:lessonId/feedback" element={<FeedbackView toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/create" element={<CreateLesson toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/edit/:lessonId" element={<EditLesson toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="/manage" element={<ManageLessons toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />} />
              <Route path="*" element={<Navigate to="/learn" replace />} />
            </Routes>
          </Suspense>
        </div>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Learn;
