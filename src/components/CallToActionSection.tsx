
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const CallToActionSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-primary">
          <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.7))]"></div>
          
          <div className="absolute inset-0">
            <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
              <div
                className="relative left-[calc(50%-20rem)] aspect-[1155/678] w-[40rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary-foreground/10 to-primary-foreground/30 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[80rem]"
                style={{
                  clipPath:
                    "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                }}
              />
            </div>
          </div>
          
          <div className="relative px-6 py-12 md:py-16 md:px-8 lg:px-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary-foreground mb-4 max-w-2xl mx-auto">
              Ready to Advance Your Programming Skills?
            </h2>
            <p className="text-primary-foreground/90 md:text-lg max-w-2xl mx-auto mb-8">
              Join thousands of learners who have transformed their careers through interactive 
              SQL and Python practice on CodeSprint.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 rounded-lg w-full sm:w-auto"
                >
                  Start Learning for Free
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/learn">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 rounded-lg w-full sm:w-auto"
                >
                  Explore Curriculum
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
