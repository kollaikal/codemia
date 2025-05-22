
import { useState, useEffect } from "react";
import { 
  Trophy, Search, ArrowUpDown, ChevronDown, MoreHorizontal, 
  Users, Award, ArrowUp, User, Code, Database
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DarkModeProps } from "@/types/common";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getUserXP, getUsername } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Generate initials from name
const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .toUpperCase();
};

// Updated leaderboard data with ethnically appropriate avatars
const initialLeaderboardData = [
  { 
    id: 1, 
    name: "Arjun Patel",
    username: "arjun_p",
    rank: 1, 
    xp: 12500, 
    completedLessons: 42,
    pythonLevel: "advanced",
    sqlLevel: "intermediate",
    badge: "Python Master",
    streak: 15,
    avatarUrl: "https://randomuser.me/api/portraits/men/70.jpg" // Indian male
  },
  { 
    id: 2, 
    name: "Wei Zhang",
    username: "wei_z",
    rank: 2, 
    xp: 11200, 
    completedLessons: 38,
    pythonLevel: "advanced",
    sqlLevel: "advanced",
    badge: "Full Stack Coder",
    streak: 20,
    avatarUrl: "https://randomuser.me/api/portraits/men/41.jpg" // Asian male
  },
  { 
    id: 3, 
    name: "Sophia Rodriguez",
    username: "sophia_r",
    rank: 3, 
    xp: 10800, 
    completedLessons: 35,
    pythonLevel: "intermediate",
    sqlLevel: "advanced",
    badge: "SQL Expert",
    streak: 7,
    avatarUrl: "https://randomuser.me/api/portraits/women/68.jpg" // Hispanic female
  },
  { 
    id: 4, 
    name: "Raj Malhotra",
    username: "raj_m",
    rank: 4, 
    xp: 9300, 
    completedLessons: 32,
    pythonLevel: "intermediate",
    sqlLevel: "intermediate",
    badge: "Consistent Learner",
    streak: 30,
    avatarUrl: "https://randomuser.me/api/portraits/men/63.jpg" // Indian male
  },
  { 
    id: 5, 
    name: "Li Na Chen",
    username: "lina_c",
    rank: 5, 
    xp: 8750, 
    completedLessons: 30,
    pythonLevel: "advanced",
    sqlLevel: "beginner",
    badge: "Python Expert",
    streak: 10,
    avatarUrl: "https://randomuser.me/api/portraits/women/52.jpg" // Asian female
  },
  { 
    id: 6, 
    name: "Jacob Kim",
    username: "jacob_k",
    rank: 6, 
    xp: 7900, 
    completedLessons: 27,
    pythonLevel: "beginner",
    sqlLevel: "advanced",
    badge: "Database Wizard",
    streak: 5,
    avatarUrl: "https://randomuser.me/api/portraits/men/36.jpg" // Asian male
  },
  { 
    id: 7, 
    name: "Priya Sharma",
    username: "priya_s",
    rank: 7, 
    xp: 7400, 
    completedLessons: 25,
    pythonLevel: "intermediate",
    sqlLevel: "intermediate",
    badge: "Rising Star",
    streak: 12,
    avatarUrl: "https://randomuser.me/api/portraits/women/57.jpg" // Indian female
  },
  { 
    id: 8, 
    name: "Xiao Wang",
    username: "xiao_w",
    rank: 8, 
    xp: 6800, 
    completedLessons: 23,
    pythonLevel: "beginner",
    sqlLevel: "beginner",
    badge: "Quick Learner",
    streak: 3,
    avatarUrl: "https://randomuser.me/api/portraits/men/42.jpg" // Asian male
  },
  { 
    id: 9, 
    name: "Aisha Kapoor",
    username: "aisha_k",
    rank: 9, 
    xp: 6300, 
    completedLessons: 21,
    pythonLevel: "intermediate",
    sqlLevel: "beginner",
    badge: "Python Explorer",
    streak: 8,
    avatarUrl: "https://randomuser.me/api/portraits/women/40.jpg" // Indian female
  },
  { 
    id: 10, 
    name: "Jun Liu",
    username: "jun_l",
    rank: 10, 
    xp: 5900, 
    completedLessons: 20,
    pythonLevel: "beginner",
    sqlLevel: "intermediate",
    badge: "SQL Explorer",
    streak: 4,
    avatarUrl: "https://randomuser.me/api/portraits/men/94.jpg" // Asian male
  }
];

const Leaderboard = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<string>("rank");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [leaderboardData, setLeaderboardData] = useState(initialLeaderboardData);

  // Check if current user should be on leaderboard
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userXP = await getUserXP();
        if (!userXP) return;
        
        const currentUserXP = typeof userXP === 'number' ? userXP : 0;
        const username = await getUsername() || "User";
        
        if (currentUserXP > 0) {
          // Create user entry
          const userEntry = {
            id: 999, // Temporary ID
            name: username,
            username: username.toLowerCase().replace(/\s+/g, '_'),
            xp: currentUserXP,
            completedLessons: Math.floor(currentUserXP / 300), // Estimate based on XP
            pythonLevel: currentUserXP > 10000 ? "advanced" : currentUserXP > 5000 ? "intermediate" : "beginner",
            sqlLevel: currentUserXP > 8000 ? "advanced" : currentUserXP > 4000 ? "intermediate" : "beginner",
            badge: currentUserXP > 10000 ? "Coding Champion" : "Learner",
            streak: Math.floor(currentUserXP / 1000) + 1,
            avatarUrl: "" // Will use initials fallback
          };

          // Check if user should be on leaderboard
          const lowestXpOnBoard = Math.min(...leaderboardData.map(user => user.xp));
          if (currentUserXP > lowestXpOnBoard || leaderboardData.length < 10) {
            // Remove user if already on leaderboard (prevents duplicates)
            const filteredLeaderboard = leaderboardData.filter(entry => 
              entry.name !== username && entry.username !== userEntry.username
            );
            
            // Add user and sort by XP
            const newLeaderboard = [...filteredLeaderboard, userEntry]
              .sort((a, b) => b.xp - a.xp)
              .slice(0, 10); // Keep only top 10
            
            // Update ranks
            const rankedLeaderboard = newLeaderboard.map((user, index) => ({
              ...user,
              rank: index + 1
            }));
            
            setLeaderboardData(rankedLeaderboard);
          }
        }
      } catch (error) {
        console.error("Error loading user data for leaderboard:", error);
      }
    };
    
    loadUserData();
  }, []);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortDirection("asc");
    }
  };

  const filteredAndSortedData = [...leaderboardData]
    .filter((user) => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = a[sortBy as keyof typeof a];
      const bValue = b[sortBy as keyof typeof b];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === "asc" 
          ? aValue.localeCompare(bValue) 
          : bValue.localeCompare(aValue);
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }
      
      return 0;
    });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6 max-w-7xl">
          <div className="mb-8 space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl flex items-center gap-2">
              <Trophy className="h-8 w-8 text-yellow-500" />
              Global Leaderboard
            </h1>
            <p className="text-muted-foreground">
              See who's leading the way in mastering Python and SQL
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-muted-foreground mr-2" />
                  <span className="text-2xl font-bold">384</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Python Masters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Code className="h-5 w-5 text-muted-foreground mr-2" />
                  <span className="text-2xl font-bold">126</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">SQL Masters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Database className="h-5 w-5 text-muted-foreground mr-2" />
                  <span className="text-2xl font-bold">89</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">High Achievers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Award className="h-5 w-5 text-muted-foreground mr-2" />
                  <span className="text-2xl font-bold">42</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {filteredAndSortedData.slice(0, 3).map((user, index) => (
              <Card key={user.id} className={`${
                index === 0 
                  ? 'border-yellow-500 bg-yellow-500/5' 
                  : index === 1 
                  ? 'border-gray-400 bg-gray-400/5' 
                  : 'border-amber-600 bg-amber-600/5'
              }`}>
                <CardHeader className="pb-2 flex flex-row justify-between items-start">
                  <div>
                    <CardTitle className="text-base font-semibold">
                      #{user.rank} - {user.name}
                    </CardTitle>
                    <CardDescription>@{user.username}</CardDescription>
                  </div>
                  <div className={`rounded-full p-1 ${
                    index === 0 
                      ? 'bg-yellow-500 text-black' 
                      : index === 1 
                      ? 'bg-gray-400 text-black' 
                      : 'bg-amber-600 text-black'
                  }`}>
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-background">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">XP:</span>
                        <span className="text-lg font-bold">{user.xp.toLocaleString()}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="bg-primary/10">
                          {user.badge}
                        </Badge>
                        <Badge variant="outline" className="bg-green-500/10">
                          {user.streak} day streak
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="mt-6 shadow-sm">
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <CardTitle className="text-xl">Full Leaderboard</CardTitle>
                <div className="w-full md:w-auto">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search users..."
                      className="pl-8 w-full md:w-[250px]"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16" onClick={() => handleSort("rank")}>
                        <div className="flex items-center cursor-pointer hover:text-primary">
                          Rank
                          <ArrowUpDown className="ml-1 h-4 w-4" />
                        </div>
                      </TableHead>
                      <TableHead>User</TableHead>
                      <TableHead onClick={() => handleSort("xp")}>
                        <div className="flex items-center cursor-pointer hover:text-primary">
                          XP
                          <ArrowUpDown className="ml-1 h-4 w-4" />
                        </div>
                      </TableHead>
                      <TableHead onClick={() => handleSort("completedLessons")}>
                        <div className="flex items-center cursor-pointer hover:text-primary">
                          Lessons
                          <ArrowUpDown className="ml-1 h-4 w-4" />
                        </div>
                      </TableHead>
                      <TableHead>Python</TableHead>
                      <TableHead>SQL</TableHead>
                      <TableHead onClick={() => handleSort("streak")}>
                        <div className="flex items-center cursor-pointer hover:text-primary">
                          Streak
                          <ArrowUpDown className="ml-1 h-4 w-4" />
                        </div>
                      </TableHead>
                      <TableHead className="w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAndSortedData.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          {user.rank <= 3 ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full">
                              {user.rank === 1 
                                ? <span className="text-yellow-500">🥇</span>
                                : user.rank === 2 
                                ? <span className="text-gray-400">🥈</span>
                                : <span className="text-amber-600">🥉</span>
                              }
                            </span>
                          ) : (
                            <span className="px-2">{user.rank}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatarUrl} alt={user.name} />
                              <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-medium">{user.name}</span>
                              <span className="text-xs text-muted-foreground">@{user.username}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{user.xp.toLocaleString()}</TableCell>
                        <TableCell>{user.completedLessons}</TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={`${
                              user.pythonLevel === "advanced" 
                                ? "bg-green-500/20 text-green-700 dark:text-green-300"
                                : user.pythonLevel === "intermediate"
                                ? "bg-blue-500/20 text-blue-700 dark:text-blue-300"
                                : "bg-gray-500/20"
                            }`}
                          >
                            {user.pythonLevel.charAt(0).toUpperCase() + user.pythonLevel.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={`${
                              user.sqlLevel === "advanced" 
                                ? "bg-green-500/20 text-green-700 dark:text-green-300"
                                : user.sqlLevel === "intermediate"
                                ? "bg-blue-500/20 text-blue-700 dark:text-blue-300"
                                : "bg-gray-500/20"
                            }`}
                          >
                            {user.sqlLevel.charAt(0).toUpperCase() + user.sqlLevel.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
                            <span>{user.streak} days</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem>View Profile</DropdownMenuItem>
                              <DropdownMenuItem>View Achievements</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>Follow User</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Leaderboard;
