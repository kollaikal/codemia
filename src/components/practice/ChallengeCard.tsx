
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Sparkles, Database } from "lucide-react";
import CodeEditor from "@/components/CodeEditor";
import SQLSchema from "@/components/SQLSchema";

interface ChallengeCardProps {
  challenge: any;
  difficulty: string;
  language: "python" | "sql";
  code: string;
  onCodeChange: (code: string) => void;
}

const ChallengeCard = ({
  challenge,
  difficulty,
  language,
  code,
  onCodeChange,
}: ChallengeCardProps) => {
  if (!challenge) return null;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              {language === "sql" ? <Database className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
              {challenge.title}
              {challenge.isPremium && (
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-0.5 rounded-full">
                  Premium
                </span>
              )}
            </span>
            <span className={`text-xs rounded-full px-2 py-0.5 ${
              difficulty === "easy" 
                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                : difficulty === "medium"
                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
            }`}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CodeEditor 
            language={language} 
            code={code} 
            onChange={onCodeChange} 
          />
        </CardContent>
      </Card>
      
      {language === "sql" && <SQLSchema />}
    </div>
  );
};

export default ChallengeCard;
