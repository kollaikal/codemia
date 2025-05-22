
import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Mail, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DarkModeProps } from "@/types/common";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface AuthProps extends DarkModeProps {
  type: "login" | "register";
}

const Auth = ({ toggleDarkMode, isDarkMode, type }: AuthProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  
  const isLogin = location.pathname === "/login" || type === "login";
  const defaultTab = isLogin ? "login" : "signup";
  
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [oauthError, setOauthError] = useState("");

  console.log("Auth component loaded, type:", type);

  // Parse redirect path from URL params
  const getRedirectPath = () => {
    const searchParams = new URLSearchParams(location.search);
    const redirectPath = searchParams.get("redirect");
    return redirectPath || "/dashboard";
  };

  // Check for redirect path
  useEffect(() => {
    const redirectPath = getRedirectPath();
    if (redirectPath && redirectPath !== "/dashboard") {
      toast({
        title: "Login Required",
        description: `Please log in to access ${redirectPath}`,
      });
    }
    
    // Check for OAuth errors in URL (will show if OAuth fails)
    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');
    const errorDescription = urlParams.get('error_description');
    
    if (error && errorDescription) {
      setOauthError(decodeURIComponent(errorDescription));
    }
  }, [toast, location.search]);

  // Check if user is already logged in
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        // User is already logged in, redirect to dashboard
        handleSuccessfulAuth();
      }
    };
    
    checkSession();
  }, []);

  // Listen for auth state changes
  useEffect(() => {
    console.log("Setting up auth listener");
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth state changed:", event);
      if ((event === 'SIGNED_IN' || event === 'USER_UPDATED') && session) {
        console.log("User signed in:", session.user.id);
        // Store user info in localStorage for easy access
        setTimeout(async () => {
          try {
            const { data: { user } } = await supabase.auth.getUser();
            
            // Get user profile from database to check subscription status
            const { data: profileData } = await supabase
              .from('profiles')
              .select('subscription_status')
              .eq('id', user?.id)
              .maybeSingle();
            
            // Get user metadata or set defaults
            const userData = {
              id: user?.id,
              name: user?.user_metadata?.username || user?.user_metadata?.name || user?.user_metadata?.full_name || name || "Student",
              email: user?.email || email,
              subscription: profileData?.subscription_status || "free"
            };
            
            // Save to localStorage
            localStorage.setItem("codemia_user", JSON.stringify(userData));
            
            // Handle successful login
            handleSuccessfulAuth();
          } catch (error) {
            console.error("Error setting user data:", error);
            handleSuccessfulAuth(); // Still redirect even if there's an error
          }
        }, 0);
      }
    });
    
    return () => {
      // Clean up subscription
      if (authListener && authListener.subscription) {
        authListener.subscription.unsubscribe();
      }
    };
  }, []);

  const handleSuccessfulAuth = () => {
    console.log("Handling successful auth");
    
    // Check if there's a redirect path
    const redirectPath = getRedirectPath();
    console.log("Redirecting to:", redirectPath);
    navigate(redirectPath);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setEmailError("");
    
    try {
      if (activeTab === "login") {
        console.log("Attempting login with:", email);
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (error) {
          throw error;
        }
        
        toast({
          title: "Welcome back!",
          description: "You have successfully logged in.",
        });
        
        // Auth listener will handle redirect
      } else {
        // For signup
        console.log("Attempting signup with:", email, name);
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username: name,
              email: email
            },
            emailRedirectTo: `${window.location.origin}/dashboard`,
          },
        });
        
        if (signUpError) {
          throw signUpError;
        }
        
        toast({
          title: "Account created!",
          description: "Your account has been successfully created. Please verify your email if required.",
        });
        
        // Auth listener will handle redirect if auto-signed in
      }
    } catch (error: any) {
      console.error("Auth error:", error);
      
      // Handle specific error cases
      if (error.message.includes("email")) {
        setEmailError(error.message);
      } else {
        toast({
          variant: "destructive",
          title: "Authentication failed",
          description: error.message || "Please check your credentials and try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: 'github' | 'google') => {
    setIsLoading(true);
    setOauthError("");
    try {
      console.log(`Attempting to sign in with ${provider}`);
      const redirectPath = getRedirectPath();
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard?redirect=${encodeURIComponent(redirectPath)}`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent'
          }
        },
      });
      
      if (error) {
        throw error;
      }
      
      // The redirect will happen automatically
    } catch (error: any) {
      console.error(`${provider} login error:`, error);
      setOauthError(error.message || `Failed to authenticate with ${provider}.`);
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
        
        {oauthError && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Authentication Error</AlertTitle>
            <AlertDescription>{oauthError}</AlertDescription>
          </Alert>
        )}
        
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
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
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
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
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
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleOAuthSignIn('github')}
                disabled={isLoading}
              >
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleOAuthSignIn('google')}
                disabled={isLoading}
              >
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
