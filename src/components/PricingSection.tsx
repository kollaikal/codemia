
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { isLoggedInSync, updateUserSubscription, createSubscriptionRecord } from "@/lib/utils";

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const toggle = () => {
    setIsAnnual(!isAnnual);
  };

  const handleSubscription = async (planType: "free" | "premium") => {
    if (!isLoggedInSync()) {
      // Store plan selection for after login
      localStorage.setItem("selected_plan", planType);
      navigate("/login?redirect=pricing");
      return;
    }

    setIsLoading(true);
    
    try {
      // In a real app, this would go to a payment processor like Stripe
      // For demo purposes, we'll just update the user's subscription status
      
      if (planType === "premium") {
        const amount = isAnnual ? 99.99 : 9.99;
        
        // Create subscription record
        await createSubscriptionRecord(planType, amount.toString());
        
        // Update user profile
        const success = await updateUserSubscription(planType);
        
        if (success) {
          toast({
            title: "Premium Plan Activated!",
            description: `You now have access to all premium features. ${isAnnual ? 'Annual' : 'Monthly'} subscription activated.`,
            duration: 5000,
          });
          navigate("/dashboard");
        } else {
          throw new Error("Failed to update subscription");
        }
      } else {
        // For free plan
        const result = await updateUserSubscription("free");
        if (result) {
          navigate("/dashboard");
        }
      }
    } catch (error) {
      console.error("Subscription error:", error);
      toast({
        variant: "destructive",
        title: "Subscription Failed",
        description: "There was an error processing your subscription. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const plans = [
    {
      name: "Free",
      price: 0,
      description: "For casual learners and beginners",
      features: [
        "Access to 100+ coding challenges",
        "Basic Python and SQL compilers",
        "Community forum access",
        "Limited to 10 compiler runs per day",
        "Progress tracking",
      ],
      limitations: ["No certifications", "Limited compiler usage", "No premium content"],
      buttonText: "Get Started Free",
      buttonVariant: "outline",
      planType: "free" as const,
    },
    {
      name: "Premium",
      price: isAnnual ? 99.99 : 9.99,
      cycle: isAnnual ? "/year" : "/month",
      description: "For dedicated learners and professionals",
      features: [
        "Access to 500+ coding challenges",
        "Unlimited compiler usage",
        "Official certifications",
        "Advanced Python and SQL exercises",
        "Priority community support",
        "Personalized learning paths",
        "Interview preparation materials",
        "Premium content updates",
        "Download certificates as PDF",
      ],
      buttonText: "Go Premium",
      buttonVariant: "default",
      planType: "premium" as const,
      highlight: true,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Choose the plan that's right for your learning journey.
          </p>
          
          <div className="flex items-center justify-center mt-8">
            <span className={`mr-2 ${!isAnnual ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
            <Switch checked={isAnnual} onCheckedChange={toggle} />
            <span className={`ml-2 ${isAnnual ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
              Annual <span className="text-primary text-xs font-normal">(Save 17%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-xl overflow-hidden border ${
                plan.highlight
                  ? "border-primary shadow-lg"
                  : "border-border"
              } transition-all duration-300 hover:shadow-md`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-1 text-xs font-medium">
                  RECOMMENDED
                </div>
              )}
              
              <div className={`p-6 md:p-8 ${plan.highlight ? "pt-7" : ""}`}>
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  {plan.cycle && <span className="text-muted-foreground">{plan.cycle}</span>}
                </div>
                
                <Button
                  variant={plan.buttonVariant as any}
                  size="lg"
                  className={`w-full rounded-md mb-6 ${
                    plan.highlight ? "bg-primary text-primary-foreground" : ""
                  }`}
                  onClick={() => handleSubscription(plan.planType)}
                  disabled={isLoading}
                >
                  {isLoading ? "Processing..." : plan.buttonText}
                </Button>
                
                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations && plan.limitations.map((limitation, i) => (
                    <div key={i} className="flex items-start gap-2 text-muted-foreground">
                      <div className="h-5 w-5 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground"></div>
                      </div>
                      <span>{limitation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 text-sm text-muted-foreground">
          All plans include a 7-day satisfaction guarantee. No credit card required for free plan.
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
