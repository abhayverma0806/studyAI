import React, { useEffect, useState } from 'react';
import { BookOpen, Zap, Award } from 'lucide-react';
import { callClaudeAPI } from '../services/apiService';

export default function Dashboard() {
  const [stats, setStats] = useState({ sessions: 0, topics: 0, quizzes: 0 });
  const [apiStatus, setApiStatus] = useState(null);

  const testAPI = async () => {
    const result = await callClaudeAPI('Say API is working', '', 20);
    setApiStatus(result.success ? '✅ API Working!' : '❌ API Failed');
  };

  useEffect(() => {
    const savedStats = {
      sessions: parseInt(localStorage.getItem('study_sessions') || '0', 10),
      topics: parseInt(localStorage.getItem('study_topics') || '0', 10),
      quizzes: parseInt(localStorage.getItem('study_quizzes') || '0', 10)
    };
    
    if (savedStats.sessions === 0) {
      savedStats.sessions = 1;
      localStorage.setItem('study_sessions', '1');
    }

    setStats(savedStats);
  }, []);

  const cards = [
    { title: "Sessions today", value: stats.sessions, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-100" },
    { title: "Topics explored", value: stats.topics, icon: Zap, color: "text-amber-500", bg: "bg-amber-100" },
    { title: "Quizzes taken", value: stats.quizzes, icon: Award, color: "text-green-500", bg: "bg-green-100" },
  ];

  return (
    <div className="max-w-5xl mx-auto p-2 md:p-6 space-y-8 animate-fade-in">
      <div className="mb-6 md:mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Welcome back! 👋</h1>
        <p className="text-gray-500 mt-2 text-lg">Here's an overview of your learning journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div 
              key={index} 
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-5 hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-slide-in-up"
              style={{ animationDelay: index * 100 + 'ms', opacity: 0 }}
            >
              <div className={`p-4 rounded-2xl ${card.bg}`}>
                <Icon size={32} className={card.color} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">{card.title}</p>
                <p className="text-4xl font-black text-gray-900">{card.value}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="bg-primary/5 rounded-3xl p-8 md:p-10 text-center border border-primary/20 mt-10 md:mt-12 transition-all hover:bg-primary/10">
        <h2 className="text-2xl font-bold text-primary mb-3">Ready to learn something new?</h2>
        <p className="text-gray-600 mb-8 max-w-lg mx-auto text-lg">Head over to the Explain or Quiz tabs to start a new learning session and boost your stats.</p>
        <button onClick={testAPI} className="bg-purple-100 px-4 py-2 rounded">
          Test API
        </button>
        {apiStatus && <p className="mt-2">{apiStatus}</p>}
      </div>
    </div>
  );
}
