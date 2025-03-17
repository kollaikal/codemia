
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Code, Database, Sparkles, Trophy, LightbulbIcon } from "lucide-react";
import Logo from "@/components/Logo";
import { Badge } from "@/components/ui/badge";

interface ChallengeSettingsProps {
  language: "python" | "sql";
  difficulty: "easy" | "medium" | "hard";
  onLanguageChange: (value: "python" | "sql") => void;
  onDifficultyChange: (value: "easy" | "medium" | "hard") => void;
}

const ChallengeSettings = ({
  language,
  difficulty,
  onLanguageChange,
  onDifficultyChange,
}: ChallengeSettingsProps) => {
  // Log when settings change
  const handleLanguageChange = (value: "python" | "sql") => {
    console.log(`Changing language to: ${value}`);
    onLanguageChange(value);
  };

  const handleDifficultyChange = (value: "easy" | "medium" | "hard") => {
    console.log(`Changing difficulty to: ${value}`);
    onDifficultyChange(value);
  };

  return (
    <Card className="lg:col-span-1 shadow-lg border-t-4 border-t-indigo-600 animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Logo size="sm" withText={false} />
          Challenge Settings
        </CardTitle>
        <CardDescription>
          Select your preferred language and difficulty
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-3">
          <label className="text-sm font-medium">Programming Language</label>
          <Tabs defaultValue={language} onValueChange={(value) => handleLanguageChange(value as "python" | "sql")} className="w-full">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="python" className="flex items-center gap-1 transition-all">
                <Code className="h-4 w-4" />
                Python
              </TabsTrigger>
              <TabsTrigger value="sql" className="flex items-center gap-1 transition-all">
                <Database className="h-4 w-4" />
                SQL
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className="space-y-3">
          <label className="text-sm font-medium">Difficulty Level</label>
          <Select value={difficulty} onValueChange={handleDifficultyChange}>
            <SelectTrigger className="transition-all">
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy" className="flex items-center">
                <div className="flex items-center gap-2">
                  <LightbulbIcon className="h-4 w-4 text-green-500" />
                  <span>Easy</span>
                  <Badge variant="outline" className="ml-2 text-xs">10 XP</Badge>
                </div>
              </SelectItem>
              <SelectItem value="medium">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-yellow-500" />
                  <span>Medium</span>
                  <Badge variant="outline" className="ml-2 text-xs">25 XP</Badge>
                </div>
              </SelectItem>
              <SelectItem value="hard">
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-red-500" />
                  <span>Hard</span>
                  <Badge variant="outline" className="ml-2 text-xs">50 XP</Badge>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="pt-2 border-t">
          <div className="rounded-md bg-muted p-3">
            <div className="text-xs font-medium mb-2">Tip of the Day:</div>
            <p className="text-xs text-muted-foreground">
              {language === "python" 
                ? "Use list comprehensions for cleaner and more efficient Python code!" 
                : "Use JOINs to combine data from multiple tables in SQL queries."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChallengeSettings;
