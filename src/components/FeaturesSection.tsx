
import {
  Code2,
  Trophy,
  BookOpen,
  Users,
  Bell,
  LineChart,
  Shield,
  Zap,
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Code2 className="h-6 w-6 text-primary" />,
      title: "Live Code Execution",
      description:
        "Write and execute SQL queries and Python code directly in your browser. Get instant feedback and results.",
    },
    {
      icon: <Trophy className="h-6 w-6 text-primary" />,
      title: "Competitive Leaderboards",
      description:
        "Compete with peers, earn XP, and climb the global rankings as you solve coding challenges.",
    },
    {
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      title: "Structured Learning Paths",
      description:
        "Follow curated learning paths designed to take you from beginner to advanced programmer.",
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "Community Support",
      description:
        "Join a community of learners. Share solutions, ask questions, and learn together.",
    },
    {
      icon: <Bell className="h-6 w-6 text-primary" />,
      title: "Personalized Feedback",
      description:
        "Receive detailed feedback on your code quality, performance, and best practices.",
    },
    {
      icon: <LineChart className="h-6 w-6 text-primary" />,
      title: "Progress Tracking",
      description:
        "Monitor your learning journey with detailed statistics and progress indicators.",
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Professional Certification",
      description:
        "Earn certificates that demonstrate your SQL and Python proficiency to employers.",
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Interactive Challenges",
      description:
        "Solve real-world programming challenges that test your skills and creativity.",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
            Everything You Need to Master SQL & Python
          </h2>
          <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Our platform combines powerful tools with a thoughtful curriculum to
            accelerate your coding journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-0 right-0 h-20 w-20 bg-primary/5 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
