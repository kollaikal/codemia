
import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";

interface CodeEditorProps {
  language: "python" | "sql";
  code: string;
  onChange: (code: string) => void;
  placeholder?: string;
}

const CodeEditor = ({ language, code, onChange, placeholder }: CodeEditorProps) => {
  const [value, setValue] = useState(code);

  useEffect(() => {
    setValue(code);
  }, [code]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
      </div>
      <Textarea
        value={value}
        onChange={handleChange}
        className="font-mono text-sm resize-none h-[400px] p-4 rounded-md focus-visible:ring-0"
        placeholder={placeholder || defaultPlaceholder}
      />
    </div>
  );
};

export default CodeEditor;
