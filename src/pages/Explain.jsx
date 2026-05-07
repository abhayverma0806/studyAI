import React, { useState } from 'react';
import { Copy, Check, Sparkles } from 'lucide-react';
import { useStudyContext } from '../context/StudyContext';
import { useToast } from '../context/ToastContext';
import { explainTopic } from '../services/explainService';
import InputSection from '../components/InputSection';

export default function Explain() {
  const { currentTopic, pdfText, isLoading, setIsLoading, addTopicToHistory } = useStudyContext();
  const { addToast } = useToast();
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleExplain = async () => {
    if (!currentTopic.trim() && !pdfText) {
      addToast("Please enter a topic or upload context first", "error");
      return;
    }

    setIsLoading(true);
    setResult(null);
    
    const topics = parseInt(localStorage.getItem('study_topics') || '0', 10);
    localStorage.setItem('study_topics', (topics + 1).toString());
    if (currentTopic.trim()) addTopicToHistory(currentTopic);

    try {
      const response = await explainTopic(currentTopic, pdfText);
      if (response.success) {
        setResult(response.content);
        addToast("Explanation generated!", "success");
      } else {
        addToast(response.error, "error");
      }
    } catch (error) {
      addToast("An error occurred", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast("Copied to clipboard!", "success");
  };

  return (
    <div className="max-w-4xl mx-auto p-2 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Sparkles className="text-primary" /> Concept Explainer
      </h1>
      
      <InputSection onSubmit={handleExplain} />

      <div className="flex justify-center mb-10">
        <button 
          onClick={handleExplain}
          disabled={isLoading}
          className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/30 hover:bg-primary-hover transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-70 disabled:transform-none disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            "Explain this"
          )}
        </button>
      </div>

      {isLoading && !result && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-5 animate-fade-in">
          <div className="h-8 skeleton-shimmer rounded-lg w-1/3 mb-6"></div>
          <div className="h-4 skeleton-shimmer rounded-md w-full"></div>
          <div className="h-4 skeleton-shimmer rounded-md w-11/12"></div>
          <div className="h-4 skeleton-shimmer rounded-md w-full"></div>
          <div className="h-4 skeleton-shimmer rounded-md w-4/5 mt-6"></div>
          <div className="h-32 skeleton-shimmer rounded-xl w-full mt-4"></div>
        </div>
      )}

      {result && !isLoading && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 relative animate-fade-in">
          <button 
            onClick={copyToClipboard}
            className="absolute top-4 right-4 p-2.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all duration-200"
            title="Copy to clipboard"
          >
            {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
          </button>
          
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 border-b pb-4 pr-10">
            Explanation for "{currentTopic || 'Document'}"
          </h2>
          
          <div className="prose prose-purple max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
