import React, { useState } from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';
import { useStudyContext } from '../context/StudyContext';
import { useToast } from '../context/ToastContext';
import { summarizeTopic } from '../services/summarizeService';
import InputSection from '../components/InputSection';

import TTSControls from '../components/TTSControls';

export default function Summarize() {
  const { currentTopic, pdfText, isLoading, setIsLoading, addTopicToHistory } = useStudyContext();
  const { addToast } = useToast();
  const [points, setPoints] = useState([]);

  const handleSummarize = async () => {
    if (!currentTopic.trim() && !pdfText) {
      addToast("Please enter a topic or upload a PDF first", "error");
      return;
    }

    setIsLoading(true);
    setPoints([]);

    const topics = parseInt(localStorage.getItem('study_topics') || '0', 10);
    localStorage.setItem('study_topics', (topics + 1).toString());
    if (currentTopic.trim()) addTopicToHistory(currentTopic);

    try {
      const response = await summarizeTopic(currentTopic, pdfText);
      if (response.success && response.points) {
        setPoints(response.points);
        addToast("Summary generated!", "success");
      } else {
        addToast(response.error || "Failed to generate summary", "error");
      }
    } catch (error) {
      addToast("An error occurred", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-2 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
        <FileText className="text-primary" /> Smart Summarizer
      </h1>
      
      <InputSection onSubmit={handleSummarize} />

      <div className="flex justify-center mb-10">
        <button 
          onClick={handleSummarize}
          disabled={isLoading}
          className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/30 hover:bg-primary-hover transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-70 disabled:transform-none disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Summarizing...
            </>
          ) : (
            "Summarize"
          )}
        </button>
      </div>

      {isLoading && points.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8 animate-fade-in">
          <div className="h-8 skeleton-shimmer rounded-lg w-1/3 mb-8"></div>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex gap-4 items-center">
                <div className="w-6 h-6 rounded-full skeleton-shimmer shrink-0"></div>
                <div className="h-5 skeleton-shimmer rounded-md w-full"></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {points.length > 0 && !isLoading && (
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8">
          <div className="flex justify-between items-start mb-6 border-b dark:border-gray-700 pb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">
              Summary of "{currentTopic || 'Document'}"
            </h2>
            <TTSControls text={points.join('. ')} />
          </div>
          
          <ul className="space-y-4">
            {points.map((point, index) => (
              <li 
                key={index} 
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors animate-slide-in-left"
                style={{ animationDelay: index * 100 + 'ms', opacity: 0 }}
              >
                <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={24} />
                <span className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
