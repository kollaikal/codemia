
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import OutputTerminal from "@/components/OutputTerminal";
import { Info, Terminal } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface OutputCardProps {
  output: string;
  isRunning: boolean;
  hasError: boolean;
  language?: "python" | "sql";
}

const OutputCard = ({ output, isRunning, hasError, language }: OutputCardProps) => {
  // Format SQL output as a table if possible
  const formattedOutput = language === "sql" && !hasError && output ? 
    formatSQLOutput(output) : 
    output;

  // Choose border color based on status
  const getBorderColor = () => {
    if (isRunning) return "border-t-blue-500";
    if (hasError) return "border-t-red-500";
    if (output) return "border-t-green-500";
    return "border-t-gray-300";
  };

  return (
    <Card className={`h-full flex flex-col overflow-hidden border-t-4 animate-fade-in ${getBorderColor()}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4" />
            <span>Output</span>
          </div>
          {language === "sql" && output && !hasError && !isRunning && (
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Info className="h-3 w-3" />
              Displaying up to 100 rows from result set
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="h-[200px]">
          <OutputTerminal 
            output={formattedOutput || "Run your code to see output here..."} 
            isLoading={isRunning} 
            error={hasError} 
          />
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Helper function to format SQL output as a table
const formatSQLOutput = (output: string): string => {
  if (!output) return "No results returned.";
  if (!output.includes("|")) return output;
  
  const lines = output.trim().split("\n");
  if (lines.length <= 2) return output;
  
  // Format is already table-like, keep it as is
  return output;
};

export default OutputCard;
