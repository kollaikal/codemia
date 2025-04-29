
import { useLocation, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { DarkModeProps } from "@/types/common";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, FileQuestion } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

const NotFound = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const themeContext = useTheme();

  // Fallback to context if props are not provided
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;

  // Track 404 errors for debugging purposes
  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  // Suggest possible pages based on the current path
  const getSuggestions = () => {
    const path = location.pathname.toLowerCase();
    const suggestions = [];

    if (path.includes('learn')) {
      suggestions.push({ name: 'Learning Dashboard', path: '/learn' });
    }
    
    if (path.includes('practice')) {
      suggestions.push({ name: 'Practice Exercises', path: '/practice' });
    }
    
    if (path.includes('challenge')) {
      suggestions.push({ name: 'Coding Challenges', path: '/challenges' });
    }
    
    if (path.includes('profile') || path.includes('user') || path.includes('account')) {
      suggestions.push({ name: 'Your Profile', path: '/profile' });
    }
    
    // Always include these common pages
    suggestions.push({ name: 'Home Page', path: '/' });
    suggestions.push({ name: 'About Us', path: '/about' });
    suggestions.push({ name: 'Contact Support', path: '/contact' });
    
    return suggestions.slice(0, 4); // Limit to 4 suggestions
  };

  const suggestions = getSuggestions();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
      
      <div className="flex-grow flex items-center justify-center py-16">
        <div className="text-center max-w-md px-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
            <FileQuestion className="h-10 w-10 text-primary" />
          </div>
          
          <h1 className="text-5xl font-bold mb-2">404</h1>
          <h2 className="text-2xl font-medium mb-4">Page not found</h2>
          
          <p className={`text-lg mb-6 ${finalIsDarkMode ? "text-gray-300" : "text-gray-600"}`}>
            We couldn't find the page you're looking for.
          </p>
          
          <div className="space-y-4">
            <Link to="/">
              <Button className="w-full flex items-center justify-center gap-2">
                <Home size={18} />
                Return to Homepage
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              className="w-full flex items-center justify-center gap-2"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={18} />
              Go Back
            </Button>
          </div>
          
          {suggestions.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">You might be looking for:</h3>
              <div className="space-y-2">
                {suggestions.map((suggestion, index) => (
                  <Link 
                    key={index}
                    to={suggestion.path}
                    className="block p-2 rounded-md hover:bg-accent text-sm transition-colors"
                  >
                    {suggestion.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="flex items-center gap-1 text-sm text-primary hover:underline">
              <Search size={14} />
              Need help finding something?
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default NotFound;
