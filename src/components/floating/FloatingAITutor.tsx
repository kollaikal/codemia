import React, { useState, useEffect, useRef, useCallback } from 'react';
import Draggable from 'react-draggable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Bot, 
  Minimize2, 
  Maximize2, 
  X, 
  Send, 
  Lightbulb, 
  HelpCircle,
  MessageCircle,
  Sparkles,
  Move,
  Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface FloatingAITutorProps {
  code: string;
  language: string;
  cursorPosition?: number;
  onHelp?: () => void;
}

interface TutorMessage {
  id: string;
  type: 'user' | 'assistant' | 'hint' | 'encouragement';
  content: string;
  timestamp: Date;
}

interface StruggleMetrics {
  inactiveTime: number;
  backspaceCount: number;
  errorPatterns: string[];
  lastActivity: Date;
}

const FloatingAITutor: React.FC<FloatingAITutorProps> = ({
  code,
  language,
  cursorPosition = 0,
  onHelp
}) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [struggleMetrics, setStruggleMetrics] = useState<StruggleMetrics>({
    inactiveTime: 0,
    backspaceCount: 0,
    errorPatterns: [],
    lastActivity: new Date()
  });

  const { toast } = useToast();
  const nodeRef = useRef(null);
  const lastCodeRef = useRef(code);
  const inactivityTimer = useRef<ReturnType<typeof setTimeout>>();

  // Load saved position from localStorage
  useEffect(() => {
    const savedPosition = localStorage.getItem('floating-tutor-position');
    if (savedPosition) {
      setPosition(JSON.parse(savedPosition));
    } else {
      // Default position: bottom-right
      const defaultX = window.innerWidth - 350;
      const defaultY = window.innerHeight - 450;
      setPosition({ x: Math.max(0, defaultX), y: Math.max(0, defaultY) });
    }
  }, []);

  // Save position to localStorage
  const handleDrag = useCallback((e: any, data: any) => {
    const newPosition = { x: data.x, y: data.y };
    setPosition(newPosition);
    localStorage.setItem('floating-tutor-position', JSON.stringify(newPosition));
  }, []);

  // Struggle detection logic
  useEffect(() => {
    if (code !== lastCodeRef.current) {
      const hasBackspace = code.length < lastCodeRef.current.length;
      if (hasBackspace) {
        setStruggleMetrics(prev => ({
          ...prev,
          backspaceCount: prev.backspaceCount + 1,
          lastActivity: new Date()
        }));
      } else {
        setStruggleMetrics(prev => ({
          ...prev,
          lastActivity: new Date(),
          inactiveTime: 0
        }));
      }
      lastCodeRef.current = code;
    }

    // Reset inactivity timer
    if (inactivityTimer.current) {
      clearTimeout(inactivityTimer.current);
    }

    // Check for inactivity (30 seconds)
    inactivityTimer.current = setTimeout(() => {
      setStruggleMetrics(prev => ({
        ...prev,
        inactiveTime: prev.inactiveTime + 30
      }));
      
      // Show hint if user seems stuck (inactive for 30s with recent backspaces)
      if (struggleMetrics.backspaceCount > 3 && !showHint) {
        setShowHint(true);
        addAssistantMessage("I notice you might be stuck. Would you like a hint or explanation?", 'hint');
      }
    }, 30000);

    return () => {
      if (inactivityTimer.current) {
        clearTimeout(inactivityTimer.current);
      }
    };
  }, [code, struggleMetrics.backspaceCount, showHint]);

  const addAssistantMessage = (content: string, type: 'assistant' | 'hint' | 'encouragement' = 'assistant') => {
    const message: TutorMessage = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || isLoading) return;

    const userMessage: TutorMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsLoading(true);
    setShowHint(false);

    try {
      const { data, error } = await supabase.functions.invoke('ai-coding-tutor', {
        body: {
          code,
          language,
          feedbackType: 'contextual_help',
          userQuestion: currentMessage,
          cursorPosition,
          context: {
            hasErrors: struggleMetrics.backspaceCount > 2,
            inactiveTime: struggleMetrics.inactiveTime,
            codeLength: code.length
          }
        }
      });

      if (error) throw error;

      addAssistantMessage(data.feedback || "I'm here to help! Could you be more specific about what you need?");
      onHelp?.();
    } catch (error) {
      console.error('Error getting AI help:', error);
      addAssistantMessage("Sorry, I'm having trouble connecting. Try asking your question again!");
      toast({
        title: "Connection Error",
        description: "Unable to reach AI tutor. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickHelp = async (type: 'hint' | 'explain' | 'debug') => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-coding-tutor', {
        body: {
          code,
          language,
          feedbackType: type,
          context: {
            cursorPosition,
            hasErrors: struggleMetrics.backspaceCount > 2
          }
        }
      });

      if (error) throw error;
      addAssistantMessage(data.feedback || `Here's some ${type} for your code.`);
      onHelp?.();
    } catch (error) {
      console.error('Error getting quick help:', error);
      toast({
        title: "Error",
        description: "Unable to provide help right now.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isMinimized) {
    return (
      <Draggable
        nodeRef={nodeRef}
        position={position}
        onStop={handleDrag}
        handle=".drag-handle"
      >
        <div
          ref={nodeRef}
          className="fixed z-50 cursor-move"
          style={{ 
            transform: `translate(${position.x}px, ${position.y}px)`,
            zIndex: 9999 
          }}
        >
          <Button
            variant="default"
            size="sm"
            className="drag-handle bg-primary/90 backdrop-blur-sm border border-primary/20 shadow-lg hover:bg-primary/100 transition-all duration-200"
            onClick={() => setIsMinimized(false)}
          >
            <Bot className="w-4 h-4 mr-1" />
            AI Tutor
            {showHint && (
              <Badge variant="destructive" className="ml-2 h-2 w-2 p-0 animate-pulse" />
            )}
          </Button>
        </div>
      </Draggable>
    );
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      position={position}
      onStop={handleDrag}
      handle=".drag-handle"
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className="fixed z-50"
        style={{ 
          transform: `translate(${position.x}px, ${position.y}px)`,
          zIndex: 9999 
        }}
      >
        <Card className={`
          ${isExpanded ? 'w-96 h-[600px]' : 'w-80 h-[400px]'} 
          bg-card/95 backdrop-blur-sm border-border/50 shadow-2xl 
          transition-all duration-300 ease-in-out animate-slide-up
        `}>
          <CardHeader className="drag-handle cursor-move bg-primary/5 border-b border-border/50 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary animate-pulse" />
                <CardTitle className="text-sm font-medium">AI Tutor</CardTitle>
                {showHint && (
                  <Badge variant="destructive" className="text-xs animate-pulse">
                    Help Available
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-6 h-6 p-0"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-6 h-6 p-0"
                  onClick={() => setIsMinimized(true)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0 flex flex-col h-full">
            {/* Quick Actions */}
            <div className="p-3 border-b border-border/50 bg-muted/20">
              <div className="flex gap-1 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => handleQuickHelp('hint')}
                  disabled={isLoading}
                >
                  <Lightbulb className="w-3 h-3 mr-1" />
                  Hint
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => handleQuickHelp('explain')}
                  disabled={isLoading}
                >
                  <HelpCircle className="w-3 h-3 mr-1" />
                  Explain
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => handleQuickHelp('debug')}
                  disabled={isLoading}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Debug
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                {messages.length === 0 && (
                  <div className="text-center text-muted-foreground text-sm py-8">
                    <Bot className="w-8 h-8 mx-auto mb-2 text-primary/50" />
                    <p>Hi! I'm your AI coding tutor.</p>
                    <p className="text-xs mt-1">Ask me anything or use quick actions above!</p>
                  </div>
                )}
                
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`
                      ${message.type === 'user' 
                        ? 'ml-4 bg-primary text-primary-foreground' 
                        : 'mr-4 bg-muted'
                      } 
                      p-2 rounded-lg text-sm animate-slide-up
                      ${message.type === 'hint' ? 'bg-amber-50 border border-amber-200 dark:bg-amber-950/50 dark:border-amber-800' : ''}
                      ${message.type === 'encouragement' ? 'bg-green-50 border border-green-200 dark:bg-green-950/50 dark:border-green-800' : ''}
                    `}
                  >
                    <div className="flex items-start gap-2">
                      {message.type !== 'user' && (
                        <Bot className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                      )}
                      <p className="leading-relaxed">{message.content}</p>
                    </div>
                    <p className="text-xs opacity-60 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="mr-4 bg-muted p-2 rounded-lg text-sm animate-slide-up">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-3 h-3 animate-spin text-primary" />
                      <p className="text-muted-foreground">Tutor is thinking...</p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-3 border-t border-border/50 bg-muted/10">
              <div className="flex gap-2">
                <Input
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  placeholder="Ask me anything..."
                  className="text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isLoading}
                />
                <Button
                  size="sm"
                  onClick={handleSendMessage}
                  disabled={isLoading || !currentMessage.trim()}
                  className="px-3"
                >
                  <Send className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Draggable>
  );
};

export default FloatingAITutor;