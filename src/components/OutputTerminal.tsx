
import { Loader2 } from "lucide-react";

interface OutputTerminalProps {
  output: string;
  isRunning?: boolean;
  isLoading?: boolean; // Added to support both property names
  error?: boolean;
  height?: string;
  errorType?: "runtime" | "syntax" | "type" | "general" | "sql";
  language?: "python" | "sql";
  hasError?: boolean;
}

const OutputTerminal = ({ 
  output, 
  isRunning = false, 
  isLoading = false, // Support both property names
  error = false,
  hasError = false,
  height = "200px",
  errorType = "general",
  language = "python"
}: OutputTerminalProps) => {
  // Use either isRunning or isLoading (for backward compatibility)
  const isProcessing = isRunning || isLoading;
  
  // Use either error or hasError prop
  const isError = error || hasError;
  
  const getErrorPrefix = () => {
    switch (errorType) {
      case "syntax":
        return "SyntaxError: ";
      case "type":
        return "TypeError: ";
      case "runtime":
        return "RuntimeError: ";
      case "sql":
        return "SQLError: ";
      default:
        return "Error: ";
    }
  };

  const formatErrorOutput = () => {
    if (!isError) return output;
    return `${getErrorPrefix()}${output}`;
  };

  const getOutputDisplay = () => {
    if (language === "sql" && !isError && output) {
      try {
        // Try to parse output as JSON for SQL table results
        const results = JSON.parse(output);
        if (Array.isArray(results) && results.length > 0) {
          return (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-gray-800 text-white border border-gray-700">
                <thead>
                  <tr>
                    {Object.keys(results[0]).map((key) => (
                      <th key={key} className="px-4 py-2 border-b border-gray-700 text-left">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, rowIndex) => (
                    <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-gray-900" : "bg-gray-800"}>
                      {Object.values(row).map((value: any, cellIndex) => (
                        <td key={cellIndex} className="px-4 py-2 border-b border-gray-700">
                          {value === null ? 'NULL' : String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      } catch (e) {
        // If not valid JSON, display as text
        return (
          <pre className={`whitespace-pre-wrap text-green-500`}>
            {output}
          </pre>
        );
      }
    }

    return (
      <pre className={`whitespace-pre-wrap ${isError ? "text-red-500" : "text-green-500"}`}>
        {isError ? formatErrorOutput() : output}
      </pre>
    );
  };

  return (
    <div 
      className={`bg-black text-green-500 font-mono text-sm p-4 rounded-md overflow-auto`}
      style={{ height }}
    >
      {isProcessing ? (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">Executing code...</span>
        </div>
      ) : output ? (
        getOutputDisplay()
      ) : (
        <div className="text-muted-foreground italic">
          {language === "sql" 
            ? "SQL query results will appear here" 
            : "Output will appear here after running your code"}
        </div>
      )}
    </div>
  );
};

export default OutputTerminal;
