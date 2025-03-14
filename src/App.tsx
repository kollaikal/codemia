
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
import { DarkModeProps } from "./types/common";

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

  const darkModeProps: DarkModeProps = {
    toggleDarkMode,
    isDarkMode
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index {...darkModeProps} />} />
        <Route path="/dashboard" element={<Dashboard {...darkModeProps} />} />
        <Route path="/login" element={<Auth {...darkModeProps} />} />
        <Route path="/signup" element={<Auth {...darkModeProps} />} />
        <Route path="/practice" element={<Practice {...darkModeProps} />} />
        <Route path="/practice/:id" element={<Practice {...darkModeProps} />} />
        <Route path="/learn" element={<Learn {...darkModeProps} />} />
        <Route path="/learn/:courseId" element={<Learn {...darkModeProps} />} />
        <Route path="/learn/:courseId/:lessonId" element={<Learn {...darkModeProps} />} />
        <Route path="/leaderboard" element={<Leaderboard {...darkModeProps} />} />
        <Route path="*" element={<NotFound {...darkModeProps} />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
