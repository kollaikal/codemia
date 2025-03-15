
import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Mail } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { DarkModeProps } from "@/types/common";

const Auth = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  
  const isLogin = location.pathname === "/login";
  const defaultTab = isLogin ? "login" : "signup";
  
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  // Check for redirect path
  useEffect(() => {
    const redirectPath = localStorage.getItem("redirect_after_login");
    if (redirectPath) {
      toast({
        title: "Login Required",
        description: `Please log in to access ${redirectPath}`,
      });
    }
  }, [toast]);

  // Function to check if email exists in database
  const checkEmailExists = (email: string): boolean => {
    // Get all users from localStorage (in a real app, this would be a DB query)
    const allUsers = localStorage.getItem("codemia_users");
    if (!allUsers) return false;
    
    try {
      const users = JSON.parse(allUsers);
      return users.some((user: any) => user.email.toLowerCase() === email.toLowerCase());
    } catch (e) {
      console.error("Error checking email:", e);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setEmailError("");
    
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      if (activeTab === "login") {
        // Check if the email exists for login
        if (!checkEmailExists(email)) {
          setEmailError("Email not found. Please register instead.");
          setIsLoading(false);
          return;
        }
        
        // In a real app, you would validate the password here
        // For simplicity, we'll just simulate a successful login
        
        // Get existing user info
        const allUsers = localStorage.getItem("codemia_users") || "[]";
        const users = JSON.parse(allUsers);
        const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        
        // Set current logged in user
        localStorage.setItem("codemia_user", JSON.stringify(user));
        
        toast({
          title: "Welcome back!",
          description: "You have successfully logged in.",
        });
      } else {
        // For sign up, check if email already exists
        if (checkEmailExists(email)) {
          setEmailError("Email already registered. Please log in instead.");
          setIsLoading(false);
          return;
        }
        
        // Create a new user object
        const newUser = {
          name,
          email,
          xp: 0,
          subscription: "free", // Default to free subscription
          createdAt: new Date().toISOString()
        };
        
        // Get existing users or create empty array
        const allUsers = localStorage.getItem("codemia_users") || "[]";
        const users = JSON.parse(allUsers);
        
        // Add new user to the array
        users.push(newUser);
        
        // Save back to localStorage
        localStorage.setItem("codemia_users", JSON.stringify(users));
        localStorage.setItem("codemia_user", JSON.stringify(newUser));
        
        toast({
          title: "Account created!",
          description: "Your account has been successfully created.",
        });
      }
      
      // Check if there's a redirect path
      const redirectPath = localStorage.getItem("redirect_after_login");
      if (redirectPath) {
        localStorage.removeItem("redirect_after_login");
        navigate(redirectPath);
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4 sm:p-6 md:p-8">
      <div className="absolute inset-0 bg-grid-black/[0.02] -z-10"></div>
      
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground w-8 h-8 rounded-md flex items-center justify-center font-bold">
              CM
            </div>
            <span className="font-semibold text-lg">Codemia</span>
          </Link>
        </div>
        
        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden animate-fade-in">
          <div className="p-6 sm:p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-2 mb-8 w-full">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="johndoe@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError("");
                      }}
                      required
                      className={emailError ? "border-red-500" : ""}
                    />
                    {emailError && (
                      <p className="text-xs text-red-500 mt-1">{emailError}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Link
                        to="/forgot-password"
                        className="text-xs text-primary hover:underline"
                      >
                        Forgot Password?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Login"}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="signup">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="johndoe@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError("");
                      }}
                      required
                      className={emailError ? "border-red-500" : ""}
                    />
                    {emailError && (
                      <p className="text-xs text-red-500 mt-1">{emailError}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Password must be at least 8 characters long.
                    </p>
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Creating account..." : "Create Account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
            
            <div className="relative mt-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-card text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
              <Button variant="outline" className="w-full">
                <Mail className="mr-2 h-4 w-4" />
                Google
              </Button>
            </div>
            
            <p className="mt-6 text-center text-sm text-muted-foreground">
              By continuing, you agree to our{" "}
              <Link to="/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
