
import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Software Engineer",
    company: "TechCorp",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    testimonial:
      "CodeSprint transformed the way I approach SQL learning. The interactive challenges and real-time feedback helped me secure my first dev role!",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Data Analyst",
    company: "DataViz Inc",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    testimonial:
      "As someone transitioning to data science, the Python training on CodeSprint gave me the confidence to work with complex datasets and algorithms.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "CS Student",
    company: "University of Technology",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    testimonial:
      "The structured learning paths helped me excel in my database course. The hands-on practice is so much better than just reading textbooks.",
    rating: 4,
  },
  {
    name: "Sarah Chen",
    role: "Product Manager",
    company: "InnovateTech",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
    testimonial:
      "Even as a non-technical PM, I needed to understand SQL. CodeSprint made learning accessible and practical for my daily work with our data team.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState("right");

  const goToPrevious = () => {
    if (isAnimating) return;
    
    setDirection("left");
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
      );
      setIsAnimating(false);
    }, 300);
  };

  const goToNext = () => {
    if (isAnimating) return;
    
    setDirection("right");
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
      setIsAnimating(false);
    }, 300);
  };

  const testimonial = testimonials[currentIndex];

  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
            What Our Users Say
          </h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Join thousands of satisfied learners who've accelerated their coding careers with CodeSprint.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <div
              className={`transition-all duration-300 ${
                isAnimating
                  ? direction === "right"
                    ? "opacity-0 translate-x-20"
                    : "opacity-0 -translate-x-20"
                  : "opacity-100 translate-x-0"
              }`}
            >
              <div className="bg-card rounded-xl p-6 md:p-8 border border-border shadow-sm">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0 mx-auto md:mx-0">
                    <div className="relative h-20 w-20 rounded-full overflow-hidden border-2 border-primary/20">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < testimonial.rating
                              ? "text-primary fill-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    
                    <p className="text-lg mb-4 italic">"{testimonial.testimonial}"</p>
                    
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-8 gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPrevious}
                className="rounded-full h-10 w-10"
                disabled={isAnimating}
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Previous</span>
              </Button>
              
              <div className="flex items-center gap-1">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (isAnimating) return;
                      setDirection(index > currentIndex ? "right" : "left");
                      setIsAnimating(true);
                      
                      setTimeout(() => {
                        setCurrentIndex(index);
                        setIsAnimating(false);
                      }, 300);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      currentIndex === index
                        ? "w-10 bg-primary"
                        : "w-2 bg-primary/30"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  ></button>
                ))}
              </div>
              
              <Button
                variant="outline"
                size="icon"
                onClick={goToNext}
                className="rounded-full h-10 w-10"
                disabled={isAnimating}
              >
                <ArrowRight className="h-5 w-5" />
                <span className="sr-only">Next</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
