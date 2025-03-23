
import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { DarkModeProps } from '@/types/common';
import Loading from '@/components/Loading';

// Lazy load all learn components to improve performance
const CreateLesson = React.lazy(() => import('@/components/learn/CreateLesson'));
const EditLesson = React.lazy(() => import('@/components/learn/EditLesson'));
const ManageLessons = React.lazy(() => import('@/components/learn/ManageLessons'));
const FeedbackView = React.lazy(() => import('@/components/learn/FeedbackView'));
const CourseOverview = React.lazy(() => import('@/components/learn/CourseOverview'));
const CategoryView = React.lazy(() => import('@/components/learn/CategoryView'));
const LessonView = React.lazy(() => import('@/components/learn/LessonView'));
const QuizView = React.lazy(() => import('@/components/learn/QuizView'));

const Learn = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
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
      </Routes>
    </Suspense>
  );
};

export default Learn;
