
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import OutputTerminal from "@/components/OutputTerminal";

interface OutputCardProps {
  output: string;
  isRunning: boolean;
  hasError: boolean;
}

const OutputCard = ({ output, isRunning, hasError }: OutputCardProps) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Output</CardTitle>
      </CardHeader>
      <CardContent>
        <OutputTerminal output={output} isLoading={isRunning} error={hasError} />
      </CardContent>
    </Card>
  );
};

export default OutputCard;
