import React, { createContext, useContext, useState } from 'react';

const StudyContext = createContext();

export function StudyProvider({ children }) {
  const [pdfText, setPdfText] = useState('');
  const [pdfName, setPdfName] = useState('');
  const [currentTopic, setCurrentTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(() => localStorage.getItem('study_demo_mode') === 'true');
  const [topicHistory, setTopicHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('study_topic_history')) || [];
    } catch {
      return [];
    }
  });

  const addTopicToHistory = (topic) => {
    if (!topic || !topic.trim()) return;
    const trimmed = topic.trim();
    setTopicHistory(prev => {
      const filtered = prev.filter(t => t.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 5);
      localStorage.setItem('study_topic_history', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleDemoMode = () => {
    setIsDemoMode(prev => {
      const next = !prev;
      localStorage.setItem('study_demo_mode', next.toString());
      return next;
    });
  };

  const clearPdf = () => {
    setPdfText('');
    setPdfName('');
    setUploadedFile(null);
  };

  const value = {
    pdfText,
    setPdfText,
    pdfName,
    setPdfName,
    currentTopic,
    setCurrentTopic,
    isLoading,
    setIsLoading,
    uploadedFile,
    setUploadedFile,
    clearPdf,
    isDemoMode,
    toggleDemoMode,
    topicHistory,
    addTopicToHistory,
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
}

export function useStudyContext() {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudyContext must be used within a StudyProvider');
  }
  return context;
}
