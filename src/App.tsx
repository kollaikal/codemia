
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Practice from "./pages/Practice";
import Learn from "./pages/Learn";
import Leaderboard from "./pages/Leaderboard";
import Challenges from "./pages/Challenges";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Cookies from "./pages/Cookies";
import Contact from "./pages/Contact";
import LogoPage from "./pages/LogoPage";
import "./App.css";
import { Toaster } from "./components/ui/toaster";
import { DarkModeProps } from "./types/common";
import { supabase } from "./integrations/supabase/client";

function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    
    darkModeMediaQuery.addEventListener('change', handleChange);
    return () => darkModeMediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Set up auth listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const darkModeProps: DarkModeProps = {
    toggleDarkMode,
    isDarkMode
  };

  // Check for redirect after login
  useEffect(() => {
    if (session) {
      const redirectPath = localStorage.getItem("redirect_after_login");
      if (redirectPath) {
        localStorage.removeItem("redirect_after_login");
        window.location.href = redirectPath;
      }
    }
  }, [session]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/dashboard" element={<Dashboard {...darkModeProps} />} />
        <Route path="/login" element={<Auth {...darkModeProps} />} />
        <Route path="/signup" element={<Auth {...darkModeProps} />} />
        <Route path="/profile" element={<Profile {...darkModeProps} />} />
        <Route path="/practice" element={<Practice {...darkModeProps} />} />
        <Route path="/practice/:id" element={<Practice {...darkModeProps} />} />
        <Route path="/learn" element={<Learn {...darkModeProps} />} />
        <Route path="/learn/:courseId" element={<Learn {...darkModeProps} />} />
        <Route path="/learn/:courseId/:lessonId" element={<Learn {...darkModeProps} />} />
        <Route path="/challenges" element={<Challenges {...darkModeProps} />} />
        <Route path="/leaderboard" element={<Leaderboard {...darkModeProps} />} />
        <Route path="/about" element={<About {...darkModeProps} />} />
        <Route path="/privacy" element={<Privacy {...darkModeProps} />} />
        <Route path="/terms" element={<Terms {...darkModeProps} />} />
        <Route path="/cookies" element={<Cookies {...darkModeProps} />} />
        <Route path="/contact" element={<Contact {...darkModeProps} />} />
        <Route path="/logo" element={<LogoPage {...darkModeProps} />} />
        <Route path="*" element={<NotFound {...darkModeProps} />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
