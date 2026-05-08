import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, X, Clock } from 'lucide-react';
import { useStudyContext } from '../context/StudyContext';
import { extractPDFText } from '../services/apiService';
import { useToast } from '../context/ToastContext';

export default function InputSection({ onSubmit }) {
  const { currentTopic, setCurrentTopic, pdfName, setPdfName, setPdfText, clearPdf, topicHistory } = useStudyContext();
  const { addToast } = useToast();
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      addToast('Please upload a valid PDF file.', 'error');
      return;
    }

    try {
      setPdfName(file.name);
      const text = await extractPDFText(file);
      setPdfText(text);
      addToast('PDF loaded successfully!', 'success');
    } catch (error) {
      addToast('Failed to read PDF.', 'error');
      clearPdf();
    }
  };

  const handleFileUpload = (e) => {
    handleFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8 animate-[fadeIn_0.4s_ease-out]">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
        
        {/* Left Side: Topic Input */}
        <div className="flex-1 flex flex-col justify-center">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">
            1. Enter a Topic
          </label>
          <input 
            type="text" 
            value={currentTopic}
            onChange={(e) => setCurrentTopic(e.target.value)}
            onKeyDown={(e) => {
              if (e.ctrlKey && e.key === 'Enter' && onSubmit) {
                onSubmit();
              }
            }}
            placeholder="e.g. World War II... (Ctrl+Enter to submit)"
            className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent focus:bg-white dark:focus:bg-gray-800 outline-none transition-all text-lg text-gray-900 dark:text-gray-100 shadow-inner dark:shadow-black/20"
          />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            The AI will use its general knowledge to answer.
          </p>
          
          {topicHistory && topicHistory.length > 0 && (
            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {topicHistory.map((topic, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTopic(topic)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-primary/10 dark:hover:bg-primary/20 hover:text-primary dark:hover:text-primary text-gray-600 dark:text-gray-300 rounded-lg text-sm transition-colors border border-transparent hover:border-primary/20 dark:hover:border-primary/30"
                  >
                    <Clock size={14} />
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Desktop Divider */}
        <div className="hidden md:flex flex-col items-center justify-center">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>
          <div className="my-3 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest bg-white dark:bg-gray-800 px-2 py-1 rounded-full border border-gray-100 dark:border-gray-700 shadow-sm z-10">OR</div>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>
        </div>
        
        {/* Mobile Divider */}
        <div className="md:hidden flex items-center justify-center my-2">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>
          <div className="mx-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest bg-white dark:bg-gray-800 px-2 py-1 rounded-full border border-gray-100 dark:border-gray-700 shadow-sm">OR</div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>
        </div>

        {/* Right Side: PDF Upload */}
        <div className="flex-1 flex flex-col justify-center">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">
            2. Upload Context
          </label>
          
          {!pdfName ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer h-[115px]
                ${isDragging ? 'border-primary bg-primary/5 dark:bg-primary/10 scale-[1.02]' : 'border-gray-200 dark:border-gray-700 hover:border-primary/50 hover:bg-primary/5 dark:hover:bg-primary/10'}`}
            >
              <UploadCloud size={28} className={`mb-2 transition-colors ${isDragging ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`} />
              <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Drag & drop or click</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">Upload a PDF document</p>
              <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileUpload}
              />
            </div>
          ) : (
            <div className="h-[115px] flex flex-col justify-center p-5 bg-green-50/70 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-2xl relative group animate-[fadeIn_0.3s_ease-out]">
              <button 
                onClick={clearPdf}
                className="absolute top-3 right-3 p-1.5 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                title="Remove file"
              >
                <X size={16} />
              </button>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center shrink-0 border border-green-100 dark:border-green-900/50">
                  <FileText size={24} className="text-green-500 dark:text-green-400" />
                </div>
                <div className="overflow-hidden flex-1">
                  <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate pr-6">{pdfName}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] font-black tracking-wider text-green-600 dark:text-green-400 bg-green-200/50 dark:bg-green-900/50 w-max px-2.5 py-1 rounded-full">
                    <CheckCircle2 size={14} />
                    <span>LOADED</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
