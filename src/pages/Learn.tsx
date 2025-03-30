
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loading from '@/components/Loading';

// Lazy load components to improve initial page load time
const CourseOverview = lazy(() => import('@/components/learn/CourseOverview'));
const CategoryView = lazy(() => import('@/components/learn/CategoryView'));
const LessonView = lazy(() => import('@/components/learn/LessonView'));
const QuizView = lazy(() => import('@/components/learn/QuizView'));
const FeedbackView = lazy(() => import('@/components/learn/FeedbackView'));
const CreateLesson = lazy(() => import('@/components/learn/CreateLesson'));
const EditLesson = lazy(() => import('@/components/learn/EditLesson'));
const ManageLessons = lazy(() => import('@/components/learn/ManageLessons'));

const Learn: React.FC = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<CourseOverview />} />
        <Route path="/category/:categoryId" element={<CategoryView />} />
        <Route path="/lesson/:lessonId" element={<LessonView />} />
        <Route path="/lesson/:lessonId/quiz" element={<QuizView />} />
        <Route path="/lesson/:lessonId/feedback" element={<FeedbackView />} />
        <Route path="/create" element={<CreateLesson />} />
        <Route path="/edit/:lessonId" element={<EditLesson />} />
        <Route path="/manage" element={<ManageLessons />} />
        <Route path="*" element={<Navigate to="/learn" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Learn;
