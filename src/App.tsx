
import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Loading from './components/Loading';
import ErrorBoundary from './components/ErrorBoundary';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import LogoIcon from './components/LogoIcon';
import { QueryClientProvider } from './providers/QueryClientProvider';

// Import pages directly instead of using lazy loading
import Home from './pages/Index';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import UpdateProfile from './pages/UpdateProfile';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import Challenges from './pages/Challenges';
import Contact from './pages/Contact';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Learn from './pages/Learn';
import Profile from './pages/Profile';

const AppRoutes = () => {
  const { toggleDarkMode, isDarkMode } = useTheme();
  
  return (
    <Router>
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/update-profile" element={<UpdateProfile toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/dashboard" element={<Dashboard toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/practice" element={<Practice toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/challenges" element={<Challenges toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/learn/*" element={<Learn toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/profile" element={<Profile toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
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
          <QueryClientProvider>
            <AuthProvider>
              <AppRoutes />
            </AuthProvider>
          </QueryClientProvider>
        </ToastProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
