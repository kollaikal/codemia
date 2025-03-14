
import { Loader2 } from "lucide-react";

interface OutputTerminalProps {
  output: string;
  isLoading: boolean;
  error?: boolean;
  height?: string;
  errorType?: "runtime" | "syntax" | "type" | "general";
}

const OutputTerminal = ({ 
  output, 
  isLoading, 
  error = false, 
  height = "200px",
  errorType = "general"
}: OutputTerminalProps) => {
  const getErrorPrefix = () => {
    switch (errorType) {
      case "syntax":
        return "SyntaxError: ";
      case "type":
        return "TypeError: ";
      case "runtime":
        return "RuntimeError: ";
      default:
        return "Error: ";
    }
  };

  const formatErrorOutput = () => {
    if (!error) return output;
    return `${getErrorPrefix()}${output}`;
  };

  return (
    <div 
      className={`bg-black text-green-500 font-mono text-sm p-4 rounded-md overflow-auto`}
      style={{ height }}
    >
      {isLoading ? (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">Executing code...</span>
        </div>
      ) : output ? (
        <pre className={`whitespace-pre-wrap ${error ? "text-red-500" : "text-green-500"}`}>
          {error ? formatErrorOutput() : output}
        </pre>
      ) : (
        <div className="text-muted-foreground italic">Output will appear here after running your code</div>
      )}
    </div>
  );
};

export default OutputTerminal;
