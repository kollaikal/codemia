import { useState, useEffect, useCallback } from 'react';

interface StruggleSignals {
  inactiveTime: number;
  backspaceCount: number;
  errorPatterns: string[];
  repetitiveActions: number;
  lastActivity: Date;
}

interface FloatingTutorState {
  isVisible: boolean;
  position: { x: number; y: number };
  isMinimized: boolean;
  struggleSignals: StruggleSignals;
  contextualHelp: string | null;
}

export const useFloatingTutor = (code: string, language: string) => {
  const [state, setState] = useState<FloatingTutorState>({
    isVisible: true,
    position: { x: 0, y: 0 },
    isMinimized: false,
    struggleSignals: {
      inactiveTime: 0,
      backspaceCount: 0,
      errorPatterns: [],
      repetitiveActions: 0,
      lastActivity: new Date()
    },
    contextualHelp: null
  });

  // Detect struggle patterns
  const detectStruggle = useCallback((currentCode: string, previousCode: string) => {
    const signals: Partial<StruggleSignals> = {};
    
    // Detect backspaces (code getting shorter)
    if (currentCode.length < previousCode.length) {
      signals.backspaceCount = (state.struggleSignals.backspaceCount || 0) + 1;
    }
    
    // Detect repetitive patterns
    const codePattern = currentCode.slice(-20); // Last 20 characters
    const repetitions = (currentCode.match(new RegExp(codePattern, 'g')) || []).length;
    if (repetitions > 2) {
      signals.repetitiveActions = (state.struggleSignals.repetitiveActions || 0) + 1;
    }
    
    // Common error patterns
    const errorPatterns = [
      /undefined|null|error/gi,
      /SyntaxError|TypeError|ReferenceError/gi,
      /missing|expected|unexpected/gi
    ];
    
    const foundErrors = errorPatterns.filter(pattern => pattern.test(currentCode));
    if (foundErrors.length > 0) {
      signals.errorPatterns = [...(state.struggleSignals.errorPatterns || []), ...foundErrors.map(p => p.toString())];
    }
    
    signals.lastActivity = new Date();
    
    return signals;
  }, [state.struggleSignals]);

  // Monitor code changes for struggle detection
  useEffect(() => {
    const previousCode = localStorage.getItem('previous-code') || '';
    
    if (code !== previousCode) {
      const strugglingSignals = detectStruggle(code, previousCode);
      
      setState(prev => ({
        ...prev,
        struggleSignals: {
          ...prev.struggleSignals,
          ...strugglingSignals
        }
      }));
      
      localStorage.setItem('previous-code', code);
    }
  }, [code, detectStruggle]);

  // Inactivity detection
  useEffect(() => {
    const timer = setTimeout(() => {
      setState(prev => ({
        ...prev,
        struggleSignals: {
          ...prev.struggleSignals,
          inactiveTime: prev.struggleSignals.inactiveTime + 1
        }
      }));
    }, 30000); // 30 seconds

    return () => clearTimeout(timer);
  }, [state.struggleSignals.lastActivity]);

  // Generate contextual help based on struggle signals
  useEffect(() => {
    const { backspaceCount, inactiveTime, errorPatterns, repetitiveActions } = state.struggleSignals;
    
    let helpMessage = null;
    
    if (backspaceCount > 5 && inactiveTime > 1) {
      helpMessage = "I notice you're making lots of corrections. Would you like me to review your code?";
    } else if (inactiveTime > 2) {
      helpMessage = "Been stuck for a while? I can help explain the concept or give you a hint!";
    } else if (repetitiveActions > 3) {
      helpMessage = "Looks like you're repeating the same pattern. Let me suggest a different approach!";
    } else if (errorPatterns.length > 2) {
      helpMessage = "I see some errors in your code. Want me to help debug?";
    }
    
    if (helpMessage && helpMessage !== state.contextualHelp) {
      setState(prev => ({
        ...prev,
        contextualHelp: helpMessage
      }));
    }
  }, [state.struggleSignals, state.contextualHelp]);

  const toggleMinimize = useCallback(() => {
    setState(prev => ({
      ...prev,
      isMinimized: !prev.isMinimized
    }));
  }, []);

  const setPosition = useCallback((position: { x: number; y: number }) => {
    setState(prev => ({
      ...prev,
      position
    }));
  }, []);

  const hide = useCallback(() => {
    setState(prev => ({
      ...prev,
      isVisible: false
    }));
  }, []);

  const show = useCallback(() => {
    setState(prev => ({
      ...prev,
      isVisible: true
    }));
  }, []);

  const resetStruggleSignals = useCallback(() => {
    setState(prev => ({
      ...prev,
      struggleSignals: {
        inactiveTime: 0,
        backspaceCount: 0,
        errorPatterns: [],
        repetitiveActions: 0,
        lastActivity: new Date()
      },
      contextualHelp: null
    }));
  }, []);

  return {
    ...state,
    toggleMinimize,
    setPosition,
    hide,
    show,
    resetStruggleSignals,
    isStruggling: state.struggleSignals.backspaceCount > 3 || state.struggleSignals.inactiveTime > 1
  };
};