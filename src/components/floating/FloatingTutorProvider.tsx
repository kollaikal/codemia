import React, { createContext, useContext, useState, useCallback } from 'react';

interface FloatingTutorContextType {
  isVisible: boolean;
  currentCode: string;
  currentLanguage: string;
  show: () => void;
  hide: () => void;
  updateCode: (code: string, language: string) => void;
}

const FloatingTutorContext = createContext<FloatingTutorContextType | null>(null);

export const useFloatingTutorContext = () => {
  const context = useContext(FloatingTutorContext);
  if (!context) {
    throw new Error('useFloatingTutorContext must be used within a FloatingTutorProvider');
  }
  return context;
};

interface FloatingTutorProviderProps {
  children: React.ReactNode;
}

export const FloatingTutorProvider: React.FC<FloatingTutorProviderProps> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentCode, setCurrentCode] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('javascript');

  const show = useCallback(() => {
    setIsVisible(true);
  }, []);

  const hide = useCallback(() => {
    setIsVisible(false);
  }, []);

  const updateCode = useCallback((code: string, language: string) => {
    setCurrentCode(code);
    setCurrentLanguage(language);
  }, []);

  const contextValue: FloatingTutorContextType = {
    isVisible,
    currentCode,
    currentLanguage,
    show,
    hide,
    updateCode
  };

  return (
    <FloatingTutorContext.Provider value={contextValue}>
      {children}
    </FloatingTutorContext.Provider>
  );
};

export default FloatingTutorProvider;