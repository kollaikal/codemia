
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Code, Database } from "lucide-react";
import Logo from "@/components/Logo";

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
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Logo size="sm" withText={false} />
          Challenge Settings
        </CardTitle>
        <CardDescription>
          Select your preferred language and difficulty
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Programming Language</label>
          <Tabs defaultValue={language} onValueChange={(value) => onLanguageChange(value as "python" | "sql")} className="w-full">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="python" className="flex items-center gap-1">
                <Code className="h-4 w-4" />
                Python
              </TabsTrigger>
              <TabsTrigger value="sql" className="flex items-center gap-1">
                <Database className="h-4 w-4" />
                SQL
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Difficulty Level</label>
          <Select value={difficulty} onValueChange={onDifficultyChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChallengeSettings;
