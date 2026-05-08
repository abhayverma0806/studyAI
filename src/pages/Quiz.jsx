import React, { useState } from 'react';
import { Target, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { useStudyContext } from '../context/StudyContext';
import { useToast } from '../context/ToastContext';
import { generateQuiz } from '../services/quizService';
import InputSection from '../components/InputSection';

import TTSControls from '../components/TTSControls';

export default function Quiz() {
  const { currentTopic, pdfText, isLoading, setIsLoading, addTopicToHistory } = useStudyContext();
  const { addToast } = useToast();
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleGenerateQuiz = async () => {
    if (!currentTopic.trim() && !pdfText) {
      addToast("Please enter a topic or upload a PDF first", "error");
      return;
    }

    setIsLoading(true);
    setQuestions([]);
    setUserAnswers({});
    setScore(null);

    try {
      const response = await generateQuiz(currentTopic, pdfText);
      if (response.success && response.questions) {
        setQuestions(response.questions);
        addToast("Quiz generated successfully!", "success");
        
        const quizzes = parseInt(localStorage.getItem('study_quizzes') || '0', 10);
        localStorage.setItem('study_quizzes', (quizzes + 1).toString());
        if (currentTopic.trim()) addTopicToHistory(currentTopic);
      } else {
        addToast(response.error || "Failed to generate quiz", "error");
      }
    } catch (error) {
      addToast("An error occurred", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectOption = (questionIndex, optionIndex) => {
    if (score !== null) return;
    setUserAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (Object.keys(userAnswers).length < questions.length) {
      addToast("Please answer all questions before submitting", "error");
      return;
    }

    let currentScore = 0;
    questions.forEach((q, i) => {
      if (q.correctAnswer === userAnswers[i]) {
        currentScore += 1;
      }
    });
    setScore(currentScore);
    
    if (currentScore === questions.length) {
      addToast("Perfect score! 🎉", "success");
    } else {
      addToast(`You scored ${currentScore} out of ${questions.length}`, "info");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-2 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
        <Target className="text-primary" /> Practice Quiz
      </h1>
      
      {!questions.length && <InputSection onSubmit={handleGenerateQuiz} />}

      {!questions.length && !isLoading && (
        <div className="flex justify-center mb-10">
          <button 
            onClick={handleGenerateQuiz}
            className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/30 hover:bg-primary-hover transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
          >
            Generate Quiz
          </button>
        </div>
      )}

      {isLoading && (
        <div className="space-y-8 animate-fade-in">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="h-6 skeleton-shimmer rounded-md w-3/4 mb-8"></div>
              <div className="space-y-4">
                {[1, 2, 3, 4].map(j => (
                  <div key={j} className="h-16 skeleton-shimmer rounded-xl w-full"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {questions.length > 0 && !isLoading && (
        <div className="space-y-8 animate-fade-in">
          {questions.map((q, qIndex) => {
            const hasSubmitted = score !== null;
            const selectedOpt = userAnswers[qIndex];
            
            return (
              <div key={qIndex} className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 animate-slide-in-up" style={{ animationDelay: qIndex * 100 + 'ms', opacity: 0 }}>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 leading-snug">
                    {qIndex + 1}. {q.question}
                  </h3>
                  <TTSControls text={q.question} />
                </div>
                <div className="space-y-3">
                  {q.options.map((opt, oIndex) => {
                    const isSelected = selectedOpt === oIndex;
                    const isCorrectOption = q.correctAnswer === oIndex;
                    
                    let btnClass = "border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 hover:bg-primary/5 dark:hover:bg-primary/10 text-gray-700 dark:text-gray-300";
                    let Icon = null;

                    if (isSelected && !hasSubmitted) {
                      btnClass = "border-primary bg-primary/10 dark:bg-primary/20 text-primary dark:text-purple-400 font-bold shadow-sm scale-[1.01]";
                    } else if (hasSubmitted) {
                      if (isCorrectOption) {
                        btnClass = "border-green-500 dark:border-green-600 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-bold shadow-sm scale-[1.01]";
                        Icon = <CheckCircle2 size={20} className="text-green-500 dark:text-green-400 shrink-0" />;
                      } else if (isSelected && !isCorrectOption) {
                        btnClass = "border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-bold";
                        Icon = <XCircle size={20} className="text-red-500 dark:text-red-400 shrink-0" />;
                      } else {
                        btnClass = "border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-gray-400 dark:text-gray-500 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oIndex}
                        onClick={() => handleSelectOption(qIndex, oIndex)}
                        disabled={hasSubmitted}
                        className={`w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between gap-3 ${btnClass} ${!hasSubmitted && !isSelected ? 'hover:-translate-y-0.5' : ''}`}
                      >
                        <span className="text-base md:text-lg">{opt}</span>
                        {Icon}
                      </button>
                    );
                  })}
                </div>
                
                {hasSubmitted && (
                  <div className={`mt-6 p-5 rounded-2xl text-sm md:text-base animate-slide-in-up ${selectedOpt === q.correctAnswer ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-100 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 border border-red-100 dark:border-red-800'}`}>
                    <span className="font-bold mr-2">{selectedOpt === q.correctAnswer ? 'Correct!' : 'Incorrect.'}</span>
                    <span className="opacity-90">{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}

          {score === null ? (
            <div className="flex justify-end pt-4 pb-12">
              <button 
                onClick={handleSubmitQuiz}
                className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg hover:bg-primary-hover transition-all duration-300 transform hover:-translate-y-1"
              >
                Submit Answers
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 p-8 md:p-10 rounded-3xl shadow-xl border-2 border-primary/20 dark:border-primary/30 text-center mb-12 animate-fade-in relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10"></div>
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Quiz Complete!</h2>
                <div className="text-6xl md:text-7xl font-black text-primary my-8 drop-shadow-sm">
                  {score} <span className="text-3xl text-gray-400 dark:text-gray-500">/ {questions.length}</span>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-md mx-auto">
                  {score === questions.length ? "Outstanding! You've mastered this topic." : "Good effort! Review the explanations to improve."}
                </p>
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => setQuestions([])} 
                    className="px-8 py-4 bg-white dark:bg-gray-800 border-2 border-primary text-primary dark:text-purple-400 rounded-xl font-bold hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300 flex items-center gap-2 shadow-sm transform hover:-translate-y-1"
                  >
                    <RefreshCw size={20} /> Try Another Topic
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
