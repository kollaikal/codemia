
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const HeroSection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const handleStartPracticing = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please sign in to start practicing.",
        variant: "default"
      });
      navigate("/login", {
        state: {
          from: "/practice"
        }
      });
    } else {
      navigate("/practice");
    }
  };
  
  return (
    <section className="relative bg-background py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
      <div className="absolute top-0 w-full h-[100px] bg-gradient-to-b from-background to-transparent" aria-hidden="true"></div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl">
              Master{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Python
              </span>{" "}
              and{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                SQL
              </span>{" "}
              with Interactive Challenges
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
              Build real-world programming skills through hands-on practice,
              interactive lessons, and AI-powered feedback on your code.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="h-12 px-8 text-base rounded-lg" onClick={handleStartPracticing}>
              Start Practicing Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base rounded-lg" asChild>
              <Link to="/learn">Explore Curriculum</Link>
            </Button>
          </div>

          <div className="relative w-full max-w-5xl overflow-hidden rounded-xl border shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
              alt="Programming interface screenshot" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
