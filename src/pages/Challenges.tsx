
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Lock, Search, Code, Database, PlusCircle, Filter, Zap } from "lucide-react";
import AuthGuard from "@/components/AuthGuard";
import { DarkModeProps } from "@/types/common";
import { getUserSubscriptionStatus, getLevelColor } from "@/lib/utils";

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

const generateMockChallenges = (language: "python" | "sql", count: number): Challenge[] => {
  const challenges: Challenge[] = [];
  const levels = ["beginner", "intermediate", "advanced"];
  
  const pythonTags = ["strings", "lists", "dictionaries", "functions", "loops", "classes", "recursion", "generators", "decorators"];
  const sqlTags = ["select", "join", "group by", "having", "subqueries", "indexes", "views", "triggers", "stored procedures"];
  
  const tags = language === "python" ? pythonTags : sqlTags;
  
  for (let i = 1; i <= count; i++) {
    const level = levels[Math.floor(Math.random() * 3)] as "beginner" | "intermediate" | "advanced";
    const premium = i > 100; // First 100 are free, rest are premium
    
    const randomTags = [];
    const numTags = Math.floor(Math.random() * 3) + 1; // 1-3 tags
    for (let j = 0; j < numTags; j++) {
      const randomTag = tags[Math.floor(Math.random() * tags.length)];
      if (!randomTags.includes(randomTag)) {
        randomTags.push(randomTag);
      }
    }
    
    challenges.push({
      id: i,
      title: `${language === "python" ? "Python" : "SQL"} Challenge #${i}`,
      description: `This is a ${level} level ${language} challenge that tests your knowledge of ${randomTags.join(", ")}.`,
      level: level,
      tags: randomTags,
      language: language,
      premium: premium,
      xpReward: level === "beginner" ? 50 : level === "intermediate" ? 100 : 200
    });
  }
  
  return challenges;
};

const pythonChallenges = generateMockChallenges("python", 500);
const sqlChallenges = generateMockChallenges("sql", 500);

const Challenges = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"python" | "sql">("python");
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");
  const [premiumFilter, setPremiumFilter] = useState<"all" | "free" | "premium">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const userSubscription = getUserSubscriptionStatus();
  
  const ITEMS_PER_PAGE = 12;
  
  const filteredChallenges = (activeTab === "python" ? pythonChallenges : sqlChallenges).filter(challenge => {
    // Filter by search term
    const matchesSearch = challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         challenge.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filter by level
    const matchesLevel = levelFilter === "all" || challenge.level === levelFilter;
    
    // Filter by tag
    const matchesTag = tagFilter === "all" || challenge.tags.includes(tagFilter);
    
    // Filter by premium status
    const matchesPremium = premiumFilter === "all" || 
                         (premiumFilter === "free" && !challenge.premium) ||
                         (premiumFilter === "premium" && challenge.premium);
    
    return matchesSearch && matchesLevel && matchesTag && matchesPremium;
  });
  
  const paginatedChallenges = filteredChallenges.slice(
    (currentPage - 1) * ITEMS_PER_PAGE, 
    currentPage * ITEMS_PER_PAGE
  );
  
  const totalPages = Math.ceil(filteredChallenges.length / ITEMS_PER_PAGE);
  
  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, levelFilter, tagFilter, premiumFilter, activeTab]);
  
  const allTags = Array.from(new Set(
    (activeTab === "python" ? pythonChallenges : sqlChallenges).flatMap(c => c.tags)
  )).sort();
  
  const handleOpenChallenge = (challenge: Challenge) => {
    if (challenge.premium && userSubscription !== "premium") {
      // Show premium required message
      alert("This challenge requires a premium subscription.");
      return;
    }
    
    // Navigate to the practice page with proper difficulty and language params
    const practiceDifficulty = mapDifficultyToPractice(challenge.level);
    navigate(`/practice?language=${challenge.language}&difficulty=${practiceDifficulty}&challengeId=${challenge.id}`);
  };
  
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
                {paginatedChallenges.length > 0 ? (
                  <>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {paginatedChallenges.map(challenge => (
                        <Card key={challenge.id} className={`cursor-pointer hover:shadow-md transition-shadow ${challenge.premium && userSubscription !== "premium" ? "opacity-70" : ""}`}>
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
                              onClick={() => handleOpenChallenge(challenge)}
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
                    
                    {/* Pagination */}
                    <div className="mt-8">
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious 
                              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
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
                              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                              className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="flex flex-col items-center">
                      <Search className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium">No challenges found</h3>
                      <p className="text-muted-foreground mt-1">Try adjusting your search or filters</p>
                    </div>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="sql" className="mt-0">
                {/* Same structure as python tab, but with SQL challenges */}
                {paginatedChallenges.length > 0 ? (
                  <>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {paginatedChallenges.map(challenge => (
                        <Card key={challenge.id} className={`cursor-pointer hover:shadow-md transition-shadow ${challenge.premium && userSubscription !== "premium" ? "opacity-70" : ""}`}>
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
                              onClick={() => handleOpenChallenge(challenge)}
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
                    
                    {/* Pagination */}
                    <div className="mt-8">
                      <Pagination>
                        <PaginationContent>
                          <PaginationItem>
                            <PaginationPrevious 
                              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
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
                              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                              className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="flex flex-col items-center">
                      <Search className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium">No challenges found</h3>
                      <p className="text-muted-foreground mt-1">Try adjusting your search or filters</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Challenges;
