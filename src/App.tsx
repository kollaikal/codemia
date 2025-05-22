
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
import About from './pages/About';
import NotFound from './pages/NotFound';
import Learn from './pages/Learn';
import Profile from './pages/Profile';
import AuthGuard from './components/AuthGuard';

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

const AppRoutes = () => {
  const { toggleDarkMode, isDarkMode } = useTheme();
  
  return (
    <Router>
      <ErrorBoundary>
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/about" element={<About toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            
            {/* Protected routes - require authentication */}
            <Route 
              path="/update-profile" 
              element={
                <AuthGuard>
                  <UpdateProfile toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
                </AuthGuard>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <AuthGuard>
                  <Dashboard toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
                </AuthGuard>
              } 
            />
            <Route 
              path="/practice" 
              element={
                <AuthGuard>
                  <Practice toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
                </AuthGuard>
              } 
            />
            <Route 
              path="/challenges" 
              element={
                <AuthGuard>
                  <Challenges toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
                </AuthGuard>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <AuthGuard>
                  <Profile toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
                </AuthGuard>
              } 
            />
            
            {/* Learn routes with AuthGuard in the Learn component */}
            <Route path="/learn/*" element={<Learn toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
            
            {/* Fallback route */}
            <Route path="*" element={<NotFound toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
};

export default App;
