import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";
import AuthGuard from "@/components/AuthGuard";
import { DarkModeProps } from "@/types/common";
import { getUserSubscriptionStatus, getLevelColor } from "@/lib/utils";

// Import UI components
import { 
  Tabs, 
  TabsList, 
  TabsTrigger, 
  TabsContent 
} from "@/components/ui/tabs";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

// Import Lucide icons
import { 
  Code, 
  Database, 
  Search, 
  Zap, 
  Lock 
} from "lucide-react";

// Mock challenge data
interface Challenge {
  id: number;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  tags: string[];
  language: "python" | "sql";
  premium: boolean;
  xpReward: number;
}

// Map the challenge difficulty levels to Practice page difficulty levels
const mapDifficultyToPractice = (level: "beginner" | "intermediate" | "advanced"): "easy" | "medium" | "hard" => {
  switch (level) {
    case "beginner": return "easy";
    case "intermediate": return "medium";
    case "advanced": return "hard";
    default: return "easy";
  }
};

const pythonTags = ["strings", "lists", "dictionaries", "functions", "loops", "classes", "recursion", "generators", "decorators"];
const sqlTags = ["select", "join", "group by", "having", "subqueries", "indexes", "views", "triggers", "stored procedures"];

// Generate fixed challenges instead of random each time - increased to 200 total challenges
const generateChallenges = (language: "python" | "sql", count: number): Challenge[] => {
  const challenges: Challenge[] = [];
  const levels = ["beginner", "intermediate", "advanced"];
  
  // Python challenges with actual questions
  const pythonChallenges = [
    {
      title: "String Reversal",
      description: "Write a function that takes a string as input and returns the string reversed.\n\nExample:\nInput: 'hello'\nOutput: 'olleh'",
      level: "beginner",
      tags: ["strings", "loops"]
    },
    {
      title: "List Sum",
      description: "Create a function that calculates the sum of all numbers in a list.\n\nExample:\nInput: [1, 2, 3, 4, 5]\nOutput: 15",
      level: "beginner",
      tags: ["lists", "loops"]
    },
    {
      title: "Prime Number Checker",
      description: "Write a function that determines if a given number is prime.\n\nExample:\nInput: 7\nOutput: True\n\nInput: 4\nOutput: False",
      level: "intermediate",
      tags: ["functions", "math"]
    }
  ];

  // SQL challenges with actual questions
  const sqlChallenges = [
    {
      title: "Basic SELECT Query",
      description: "Write a query to select all employees from the 'employees' table who earn more than $50,000.\n\nTable: employees\nColumns: id, name, salary",
      level: "beginner",
      tags: ["select", "where"]
    },
    {
      title: "JOIN Operations",
      description: "Write a query to find all orders with customer information.\n\nTables:\n- orders (id, customer_id, order_date, total)\n- customers (id, name, email)",
      level: "intermediate",
      tags: ["join", "select"]
    },
    {
      title: "Aggregate Functions",
      description: "Calculate the average order value per customer, showing only customers with more than 3 orders.\n\nTable: orders\nColumns: customer_id, order_value",
      level: "advanced",
      tags: ["group by", "having"]
    }
  ];

  const templates = language === "python" ? pythonChallenges : sqlChallenges;
  
  for (let i = 1; i <= count; i++) {
    const template = templates[i % templates.length];
    const level = levels[i % 3] as "beginner" | "intermediate" | "advanced";
    
    challenges.push({
      id: i,
      title: `${template.title} #${Math.floor(i / templates.length) + 1}`,
      description: template.description,
      level: level,
      tags: template.tags,
      language: language,
      premium: false,
      xpReward: level === "beginner" ? 50 : level === "intermediate" ? 100 : 200
    });
  }
  
  return challenges;
}

// Create fixed challenge sets with more challenges (100 each)
const pythonChallenges = generateChallenges("python", 100);
const sqlChallenges = generateChallenges("sql", 100);

const Challenges = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<"python" | "sql">("python");
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");
  const [premiumFilter, setPremiumFilter] = useState<"all" | "free" | "premium">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  
  const { data: userSubscription, isLoading: subscriptionLoading, error: subscriptionError } = useQuery({
    queryKey: ['subscription'],
    queryFn: async () => {
      try {
        return await getUserSubscriptionStatus();
      } catch (error) {
        console.error("Error fetching subscription status:", error);
        return "free";
      }
    },
    retry: 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const ITEMS_PER_PAGE = 12;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Added logging to debug filtering issues
  console.log("Current filters:", { activeTab, searchTerm, levelFilter, tagFilter, premiumFilter });
  
  const filteredChallenges = (activeTab === "python" ? pythonChallenges : sqlChallenges).filter(challenge => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         challenge.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLevel = levelFilter === "all" || challenge.level === levelFilter;
    
    const matchesTag = tagFilter === "all" || challenge.tags.includes(tagFilter);
    
    const matchesPremium = premiumFilter === "all" || 
                         (premiumFilter === "free" && !challenge.premium) ||
                         (premiumFilter === "premium" && challenge.premium);
    
    return matchesSearch && matchesLevel && matchesTag && matchesPremium;
  });
  
  console.log("Filtered challenges count:", filteredChallenges.length);
  
  const paginatedChallenges = filteredChallenges.slice(
    (currentPage - 1) * ITEMS_PER_PAGE, 
    currentPage * ITEMS_PER_PAGE
  );
  
  const totalPages = Math.ceil(filteredChallenges.length / ITEMS_PER_PAGE);
  
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, levelFilter, tagFilter, premiumFilter, activeTab]);
  
  const allTags = activeTab === "python" ? pythonTags : sqlTags;
  
  const handleOpenChallenge = (challenge: Challenge) => {
    if (challenge.premium && userSubscription !== "premium") {
      alert("This challenge requires a premium subscription.");
      return;
    }
    
    const practiceDifficulty = mapDifficultyToPractice(challenge.level);
    navigate(`/practice?language=${challenge.language}&difficulty=${practiceDifficulty}&challengeId=${challenge.id}`);
  };
  
  if (isLoading || subscriptionLoading) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex flex-col">
          <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
          <div className="flex-1 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
          <Footer />
        </div>
      </AuthGuard>
    );
  }

  if (subscriptionError) {
    console.error("Subscription error:", subscriptionError);
    // Continue with free subscription as fallback
  }
  
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
        
        <main className="flex-1 py-16 pt-28">
          <div className="container px-4 md:px-6 max-w-7xl">
            <div className="mb-8 space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Coding Challenges</h1>
              <p className="text-muted-foreground">
                Master {activeTab === "python" ? "Python" : "SQL"} with our extensive collection of hands-on challenges
              </p>
            </div>
            
            <Tabs defaultValue={activeTab} onValueChange={(value) => setActiveTab(value as "python" | "sql")} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="python" className="flex items-center gap-1">
                  <Code className="h-4 w-4" />
                  Python Challenges
                </TabsTrigger>
                <TabsTrigger value="sql" className="flex items-center gap-1">
                  <Database className="h-4 w-4" />
                  SQL Challenges
                </TabsTrigger>
              </TabsList>
              
              <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search challenges..."
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={tagFilter} onValueChange={setTagFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by tag" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tags</SelectItem>
                    {allTags.map(tag => (
                      <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select 
                  value={premiumFilter} 
                  onValueChange={(value) => setPremiumFilter(value as "all" | "free" | "premium")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Subscription type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Challenges</SelectItem>
                    <SelectItem value="free">Free Only</SelectItem>
                    <SelectItem value="premium">Premium Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <TabsContent value="python" className="mt-0">
                <ChallengeList 
                  challenges={paginatedChallenges}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  userSubscription={userSubscription}
                  handleOpenChallenge={handleOpenChallenge}
                  setCurrentPage={setCurrentPage}
                />
              </TabsContent>
              
              <TabsContent value="sql" className="mt-0">
                <ChallengeList 
                  challenges={paginatedChallenges}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  userSubscription={userSubscription}
                  handleOpenChallenge={handleOpenChallenge}
                  setCurrentPage={setCurrentPage}
                />
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

interface ChallengeListProps {
  challenges: Challenge[];
  currentPage: number;
  totalPages: number;
  userSubscription: string;
  handleOpenChallenge: (challenge: Challenge) => void;
  setCurrentPage: (page: number) => void;
}

const ChallengeList = ({ 
  challenges, 
  currentPage, 
  totalPages, 
  userSubscription,
  handleOpenChallenge,
  setCurrentPage
}: ChallengeListProps) => {
  if (challenges.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="flex flex-col items-center">
          <Search className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium">No challenges found</h3>
          <p className="text-muted-foreground mt-1">Try adjusting your search or filters</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map(challenge => (
          <Card key={challenge.id} className={`cursor-pointer hover:shadow-md transition-shadow ${challenge.premium && userSubscription !== "premium" ? "opacity-70" : ""}`} onClick={() => handleOpenChallenge(challenge)}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{challenge.title}</CardTitle>
                  <CardDescription className="mt-1.5">{challenge.description}</CardDescription>
                </div>
                {challenge.premium && (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                    PRO
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="flex flex-wrap gap-1.5">
                <Badge className={getLevelColor(challenge.level)}>
                  {challenge.level.charAt(0).toUpperCase() + challenge.level.slice(1)}
                </Badge>
                {challenge.tags.map(tag => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between pt-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Zap className="mr-1 h-4 w-4 text-yellow-500" />
                {challenge.xpReward} XP
              </div>
              <Button 
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenChallenge(challenge);
                }}
                disabled={challenge.premium && userSubscription !== "premium"}
              >
                {challenge.premium && userSubscription !== "premium" ? (
                  <>
                    <Lock className="mr-1 h-3.5 w-3.5" />
                    Premium
                  </>
                ) : (
                  "Start Challenge"
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <PaginationItem key={i}>
                    <PaginationLink
                      onClick={() => setCurrentPage(pageNum)}
                      isActive={pageNum === currentPage}
                      className="cursor-pointer"
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </>
  );
};

export default Challenges;
