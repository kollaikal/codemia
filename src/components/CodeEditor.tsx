
import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { checkLoginRequired } from "@/lib/utils";

interface CodeEditorProps {
  language: "python" | "sql";
  code: string;
  onChange: (code: string) => void;
  placeholder?: string;
  height?: string;
  readOnly?: boolean;
  premium?: boolean;
}

const CodeEditor = ({ 
  language, 
  code, 
  onChange, 
  placeholder,
  height = "400px",
  readOnly = false,
  premium = false
}: CodeEditorProps) => {
  const [value, setValue] = useState(code);

  useEffect(() => {
    setValue(code);
  }, [code]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    // Check if user is logged in before allowing changes
    if (!checkLoginRequired()) return;
    
    const newValue = e.target.value;
    setValue(newValue);
    onChange(newValue);
  };

  const defaultPlaceholder = language === "python" 
    ? "# Write your Python code here" 
    : "-- Write your SQL query here";

  return (
    <div className="relative rounded-md border">
      <div className="absolute top-0 right-0 bg-muted px-3 py-1 rounded-bl-md rounded-tr-md text-xs font-mono text-muted-foreground">
        {language === "python" ? "Python" : "SQL"}
        {premium && <span className="ml-2 bg-yellow-500 text-black px-1 rounded text-xs">PRO</span>}
      </div>
      <Textarea
        value={value}
        onChange={handleChange}
        className="font-mono text-sm resize-none p-4 rounded-md focus-visible:ring-0"
        style={{ height }}
        placeholder={placeholder || defaultPlaceholder}
        readOnly={readOnly}
      />
    </div>
  );
};

export default CodeEditor;
