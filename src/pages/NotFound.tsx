
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { DarkModeProps } from "@/types/common";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

const NotFound = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const location = useLocation();
  const themeContext = useTheme();

  // Fallback to context if props are not provided
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
      
      <div className="flex-grow flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <h1 className="text-5xl font-bold mb-6">404</h1>
          <p className={`text-xl mb-8 ${finalIsDarkMode ? "text-gray-300" : "text-gray-600"}`}>
            We couldn't find the page you're looking for.
          </p>
          
          <div className="space-y-4">
            <Link to="/">
              <Button className="w-full flex items-center justify-center gap-2">
                <Home size={18} />
                Go to Homepage
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              className="w-full flex items-center justify-center gap-2"
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={18} />
              Go Back
            </Button>
          </div>
          
          <div className="mt-8 text-sm text-muted-foreground">
            <p>Looking for something specific? Try using the navigation menu above.</p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default NotFound;
