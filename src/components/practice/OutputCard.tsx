
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Terminal, CheckCircle } from "lucide-react";
import OutputTerminal from "@/components/OutputTerminal";

interface OutputCardProps {
  output: string;
  isRunning: boolean;
  hasError: boolean;
}

const OutputCard = ({
  output,
  isRunning,
  hasError
}: OutputCardProps) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl flex items-center">
          <Terminal className="mr-2 h-5 w-5" />
          Output
        </CardTitle>
      </CardHeader>
      <CardContent>
        <OutputTerminal 
          output={output} 
          isRunning={isRunning} 
          hasError={hasError}
          height="150px" 
        />
      </CardContent>
    </Card>
  );
};

export default OutputCard;
