
import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { checkLoginRequired } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

interface CodeEditorProps {
  language: "python" | "sql";
  code: string;
  onChange: (code: string) => void;
  placeholder?: string;
  height?: string;
  readOnly?: boolean;
  premium?: boolean;
  onRun?: () => void;
  autoRun?: boolean;
}

const CodeEditor = ({ 
  language, 
  code, 
  onChange, 
  placeholder,
  height = "400px",
  readOnly = false,
  premium = false,
  onRun,
  autoRun = false
}: CodeEditorProps) => {
  const [value, setValue] = useState(code);
  const [lastRunValue, setLastRunValue] = useState(code);
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setValue(code);
  }, [code]);

  useEffect(() => {
    // Auto-run functionality: Run code after user stops typing for 1.5 seconds
    if (autoRun && onRun && value !== lastRunValue) {
      if (typingTimeout) clearTimeout(typingTimeout);
      
      const timeout = setTimeout(() => {
        setLastRunValue(value);
        onRun();
      }, 1500);
      
      setTypingTimeout(timeout);
    }
    
    return () => {
      if (typingTimeout) clearTimeout(typingTimeout);
    };
  }, [value, autoRun, onRun, lastRunValue]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    // Check if user is logged in before allowing changes
    if (!checkLoginRequired()) return;
    
    const newValue = e.target.value;
    setValue(newValue);
    onChange(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Handle tab key to insert spaces instead of changing focus
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      
      // Insert 2 spaces for indentation
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      setValue(newValue);
      onChange(newValue);
      
      // Set cursor position after the inserted spaces
      setTimeout(() => {
        e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2;
      }, 0);
    }
    
    // Execute code on Ctrl+Enter or Cmd+Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && onRun) {
      e.preventDefault();
      setLastRunValue(value);
      onRun();
    }
  };

  const handleRunClick = () => {
    if (onRun) {
      setLastRunValue(value);
      onRun();
    }
  };

  const defaultPlaceholder = language === "python" 
    ? "# Write your Python code here" 
    : "-- Write your SQL query here";

  // SQL syntax hints
  const sqlHints = language === "sql" ? (
    <div className="text-xs text-muted-foreground mt-2 flex flex-wrap gap-2">
      <span className="bg-muted px-2 py-1 rounded">SELECT * FROM table</span>
      <span className="bg-muted px-2 py-1 rounded">WHERE column = value</span>
      <span className="bg-muted px-2 py-1 rounded">JOIN table ON conditions</span>
      <span className="bg-muted px-2 py-1 rounded">GROUP BY column</span>
      <span className="bg-muted px-2 py-1 rounded">ORDER BY column</span>
    </div>
  ) : null;

  return (
    <div className="space-y-2">
      <div className="relative rounded-md border">
        <div className="absolute top-0 right-0 bg-muted px-3 py-1 rounded-bl-md rounded-tr-md text-xs font-mono text-muted-foreground">
          {language === "python" ? "Python" : "SQL"}
          {premium && <span className="ml-2 bg-yellow-500 text-black px-1 rounded text-xs">PRO</span>}
        </div>
        <Textarea
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="font-mono text-sm resize-none p-4 rounded-md focus-visible:ring-0"
          style={{ height }}
          placeholder={placeholder || defaultPlaceholder}
          readOnly={readOnly}
        />
      </div>
      
      {sqlHints}
      
      {onRun && (
        <div className="flex justify-end">
          <Button 
            onClick={handleRunClick} 
            size="sm" 
            className="gap-1"
          >
            <Play className="h-4 w-4" /> 
            Run {language === "python" ? "Code" : "Query"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
