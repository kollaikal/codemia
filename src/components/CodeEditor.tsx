
import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Play, Sparkles, BookOpen, Code as CodeIcon, Info } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface CodeEditorProps {
  language: "python" | "typescript" | "c" | "cpp" | "javascript";
  defaultValue?: string;
  code?: string;
  onChange?: (code: string) => void;
  placeholder?: string;
  height?: string;
  readOnly?: boolean;
  premium?: boolean;
  onRun?: () => void;
  autoRun?: boolean;
  inlineAI?: boolean;
}

const CodeEditor = ({ 
  language, 
  defaultValue,
  code = "",
  onChange = () => {}, 
  placeholder,
  height = "400px",
  readOnly = false,
  premium = false,
  onRun,
  autoRun = false,
  inlineAI = false
}: CodeEditorProps) => {
  const { user } = useAuth();
  const [value, setValue] = useState(defaultValue || code);
  const [lastRunValue, setLastRunValue] = useState(defaultValue || code);
  const [typingTimeout, setTypingTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [showAiSuggestion, setShowAiSuggestion] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);

  useEffect(() => {
    setValue(defaultValue || code);
  }, [defaultValue, code]);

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

    // AI suggestion functionality: Get AI suggestions after user stops typing for 800ms
    if (inlineAI && user && value && value !== lastRunValue) {
      if (typingTimeout) clearTimeout(typingTimeout);
      
      const aiTimeout = setTimeout(() => {
        getAiSuggestion(value, cursorPosition);
      }, 800);
      
      setTypingTimeout(aiTimeout);
    }
    
    return () => {
      if (typingTimeout) clearTimeout(typingTimeout);
    };
  }, [value, autoRun, onRun, lastRunValue, inlineAI, user, cursorPosition]);

  // AI Suggestion functionality
  const getAiSuggestion = async (currentCode: string, cursor: number) => {
    if (!user || !inlineAI) return;
    
    try {
      const { data, error } = await supabase.functions.invoke('ai-inline-assistant', {
        body: {
          code: currentCode,
          language,
          cursorPosition: cursor
        }
      });

      if (error) throw error;

      if (data?.suggestion && data.suggestion.length > 0) {
        setAiSuggestion(data.suggestion);
        setShowAiSuggestion(true);
      }
    } catch (error) {
      console.error('AI suggestion error:', error);
    }
  };

  // Handle cursor position tracking
  const handleTextareaClick = (e: React.MouseEvent<HTMLTextAreaElement>) => {
    const textarea = e.currentTarget;
    setCursorPosition(textarea.selectionStart);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    // Check if user is logged in before allowing changes
    if (!user && !readOnly) return;
    
    const newValue = e.target.value;
    const cursor = e.currentTarget.selectionStart;
    setValue(newValue);
    onChange(newValue);
    setCursorPosition(cursor);
    setShowAiSuggestion(false); // Hide suggestion when typing
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Accept AI suggestion with Tab
    if (e.key === 'Tab' && showAiSuggestion) {
      e.preventDefault();
      const newValue = value + aiSuggestion;
      setValue(newValue);
      onChange(newValue);
      setShowAiSuggestion(false);
      return;
    }
    
    // Dismiss AI suggestion with Escape
    if (e.key === 'Escape' && showAiSuggestion) {
      setShowAiSuggestion(false);
      return;
    }
    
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

  const toggleHints = () => setShowHints(!showHints);

  // Language specific hints
  const renderHints = () => {
    if (language === "python") {
      return (
        <div className="text-xs text-muted-foreground mt-2 flex flex-wrap gap-2">
          <span className="bg-muted px-2 py-1 rounded">print(value)</span>
          <span className="bg-muted px-2 py-1 rounded">for i in range(n)</span>
          <span className="bg-muted px-2 py-1 rounded">if condition:</span>
          <span className="bg-muted px-2 py-1 rounded">def function(params)</span>
          <span className="bg-muted px-2 py-1 rounded">list.append(item)</span>
        </div>
      );
    } else { // SQL
      return (
        <div className="text-xs text-muted-foreground mt-2 flex flex-wrap gap-2">
          <span className="bg-muted px-2 py-1 rounded">SELECT * FROM table</span>
          <span className="bg-muted px-2 py-1 rounded">WHERE column = value</span>
          <span className="bg-muted px-2 py-1 rounded">JOIN table ON conditions</span>
          <span className="bg-muted px-2 py-1 rounded">GROUP BY column</span>
          <span className="bg-muted px-2 py-1 rounded">ORDER BY column</span>
        </div>
      );
    }
  };

  return (
    <div className="space-y-2 animate-fade-in">
      <div className="relative rounded-md border overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 flex justify-between items-center p-1 bg-muted/80 backdrop-blur-sm border-b z-10">
          <div className="flex items-center gap-1 px-2">
            {language === "python" ? (
              <CodeIcon className="h-4 w-4 text-blue-500" />
            ) : (
              <CodeIcon className="h-4 w-4 text-orange-500" />
            )}
            <span className="text-xs font-mono font-medium">
              {language === "python" ? "Python" : "SQL"}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              onClick={toggleHints}
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
            >
              <Info className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <div className="relative">
          <Textarea
            value={value}
            onChange={handleChange}
            onClick={handleTextareaClick}
            onKeyDown={handleKeyDown}
            className="font-mono text-sm resize-none p-4 pt-10 rounded-md focus-visible:ring-1 focus-visible:ring-primary min-h-[150px]"
            style={{ height }}
            placeholder={placeholder || defaultPlaceholder}
            readOnly={readOnly}
          />
          {showAiSuggestion && aiSuggestion && (
            <div 
              className="absolute pointer-events-none font-mono text-sm text-muted-foreground/50 whitespace-pre-wrap"
              style={{
                top: '40px',
                left: '16px',
                right: '16px',
                zIndex: 1
              }}
            >
              {value}
              <span className="bg-muted/30 px-1 rounded">{aiSuggestion}</span>
            </div>
          )}
        </div>
      </div>
      
      {showHints && renderHints()}
      
      {onRun && (
        <div className="flex justify-between items-center">
          <div className="flex gap-2 text-xs text-muted-foreground">
            <span className="bg-muted px-2 py-1 rounded-full inline-flex items-center">
              <BookOpen className="h-3 w-3 mr-1" /> Tip: Ctrl+Enter to run
            </span>
            {inlineAI && (
              <span className="bg-muted px-2 py-1 rounded-full inline-flex items-center">
                <Sparkles className="h-3 w-3 mr-1" /> Tab to accept AI suggestions
              </span>
            )}
          </div>
          <Button 
            onClick={handleRunClick} 
            size="sm" 
            className="gap-1"
          >
            <Play className="h-4 w-4" /> 
            Run Code
          </Button>
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
