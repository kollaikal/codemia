
import { Button } from "@/components/ui/button";
import { ChevronRight, Code, Database, Trophy, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const HeroSection = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };
    
    checkAuth();
    
    // Set up auth listener
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session);
    });
    
    return () => {
      // Clean up the subscription
      if (authListener && authListener.subscription) {
        authListener.subscription.unsubscribe();
      }
    };
  }, []);

  return (
    <div className="relative overflow-hidden pt-24 md:pt-32">
      <div className="absolute inset-0 bg-grid-black/[0.02] -z-10"></div>
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary/20 to-primary/40 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <div className="space-y-2 animate-fade-in">
            <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
              Learning reimagined
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
              Learn SQL & Python, Practice with
              <span className="text-primary"> Live Code Execution</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Master coding skills with interactive challenges, real-time feedback, and a supportive community.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in">
            <Link to={isLoggedIn ? "/practice" : "/signup"}>
              <Button size="lg" className="rounded-lg h-12 px-6">
                Start Practicing Now
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/learn">
              <Button variant="outline" size="lg" className="rounded-lg h-12 px-6">
                Explore Curriculum
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-8 max-w-4xl animate-slide-up">
            <div className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-6 flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Live Compilers</h3>
              <p className="text-muted-foreground text-sm">
                Execute Python code and SQL queries with real-time feedback
              </p>
            </div>
            
            <div className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-6 flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Structured Learning</h3>
              <p className="text-muted-foreground text-sm">
                Progress through curated learning paths at your own pace
              </p>
            </div>
            
            <div className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-6 flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Certifications</h3>
              <p className="text-muted-foreground text-sm">
                Earn certificates to showcase your programming skills
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container px-4 md:px-6 pt-20 md:pt-32 animate-fade-in">
        <div className="relative rounded-xl border border-border overflow-hidden bg-card/60 backdrop-blur-sm">
          <div className="absolute inset-0 bg-grid-black/[0.02] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.8))]"></div>
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tighter">Trusted by Thousands of Learners</h2>
                <p className="text-muted-foreground">
                  Join our community of coders and improve your skills with real-world practice.
                </p>
                
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Over 500+ SQL and Python challenges</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Industry-relevant problems and datasets</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Expert-crafted learning paths for all levels</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Earn certificates recognized by employers</span>
                  </li>
                </ul>
                
                <div className="pt-4">
                  <Link to={isLoggedIn ? "/practice" : "/login"}>
                    <Button size="lg" className="rounded-lg">
                      Join Codemia Today
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-black">
                <div className="absolute inset-0 flex items-center justify-center font-mono text-sm opacity-70">
                  Code preview (mock)
                </div>
                <pre className="text-xs md:text-sm p-4 overflow-x-auto text-white font-mono">
{`# Python example
def fibonacci(n):
    if n <= 0:
        return "Input must be positive"
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[i-1] + fib[i-2])
    
    return fib

# Generate first 10 Fibonacci numbers
result = fibonacci(10)
print(result)

# Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
