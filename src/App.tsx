
import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Loading from './components/Loading';
import ErrorBoundary from './components/ErrorBoundary';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import LogoIcon from './components/LogoIcon';

const Home = lazy(() => import('./pages/Index'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const UpdateProfile = lazy(() => import('./pages/UpdateProfile'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Practice = lazy(() => import('./pages/Practice'));
const Challenges = lazy(() => import('./pages/Challenges'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Learn = lazy(() => import('./pages/Learn'));

// Inner app component to access theme context
const AppRoutes = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  
  return (
    <Router>
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/login" element={<Login toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/register" element={<Register toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/forgot-password" element={<ForgotPassword toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/update-profile" element={<UpdateProfile toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/dashboard" element={<Dashboard toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/practice" element={<Practice toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/challenges" element={<Challenges toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/learn/*" element={<Learn toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/contact" element={<Contact toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/about" element={<About toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="*" element={<NotFound toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
};

function App() {
  return (
    <>
      <LogoIcon />
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
