
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loading from '@/components/Loading';
import AuthGuard from '@/components/AuthGuard';
import { DarkModeProps } from '@/types/common';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Lazy load components to improve initial page load time
const CourseOverview = lazy(() => import('@/components/learn/CourseOverview'));
const CategoryView = lazy(() => import('@/components/learn/CategoryView'));
const LessonView = lazy(() => import('@/components/learn/LessonView'));
const QuizView = lazy(() => import('@/components/learn/QuizView'));
const FeedbackView = lazy(() => import('@/components/learn/FeedbackView'));
const CreateLesson = lazy(() => import('@/components/learn/CreateLesson'));
const EditLesson = lazy(() => import('@/components/learn/EditLesson'));
const ManageLessons = lazy(() => import('@/components/learn/ManageLessons'));

const Learn: React.FC<DarkModeProps> = ({ toggleDarkMode, isDarkMode }) => {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
        
        <div className="flex-grow w-full pt-16 pb-8">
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
        </div>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Learn;
