
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Practice from "./pages/Practice";
import Learn from "./pages/Learn";
import Leaderboard from "./pages/Leaderboard";
import NotFound from "./pages/NotFound";
import "./App.css";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    
    darkModeMediaQuery.addEventListener('change', handleChange);
    return () => darkModeMediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/dashboard" element={<Dashboard toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/login" element={<Auth toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/signup" element={<Auth toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/practice" element={<Practice toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/practice/:id" element={<Practice toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/learn" element={<Learn toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/learn/:courseId" element={<Learn toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/learn/:courseId/:lessonId" element={<Learn toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="/leaderboard" element={<Leaderboard toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
        <Route path="*" element={<NotFound toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
