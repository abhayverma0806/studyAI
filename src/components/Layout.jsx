import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Sparkles, FileText, Target, MessageSquare, Menu, X } from 'lucide-react';
import { useStudyContext } from '../context/StudyContext';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDemoMode, toggleDemoMode } = useStudyContext();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Explain', path: '/explain', icon: Sparkles },
    { name: 'Summarize', path: '/summarize', icon: FileText },
    { name: 'Quiz Me', path: '/quiz', icon: Target },
    { name: 'Ask Anything', path: '/chat', icon: MessageSquare },
  ];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[280px] bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>
        {/* Logo Area */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl select-none">🧠✨</span>
            <span className="text-2xl font-black bg-gradient-to-r from-primary to-[#a855f7] bg-clip-text text-transparent select-none">
              StudyAI
            </span>
          </div>
          <button onClick={closeMobileMenu} className="md:hidden text-gray-400 hover:text-gray-900 transition-colors p-1">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobileMenu}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  isActive 
                    ? 'bg-primary/10 text-primary border-l-4 border-primary' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-primary' : 'text-gray-400'} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Card */}
        <div className="p-6 border-t border-gray-50 flex flex-col gap-5">
          <div className="bg-gradient-to-br from-primary to-primary-hover p-5 rounded-2xl text-white shadow-lg shadow-primary/20">
            <p className="text-sm font-bold mb-1">Upgrade to Pro</p>
            <p className="text-xs text-white/90 mb-4 font-medium leading-relaxed">Unlock unlimited quizzes, larger PDFs & priority AI access.</p>
            <button className="w-full py-2.5 bg-white text-primary text-sm font-bold rounded-xl hover:bg-gray-50 transition-colors">
              View Plans
            </button>
          </div>
          
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Demo Mode</span>
            <button 
              onClick={toggleDemoMode}
              className={`w-10 h-5 rounded-full relative transition-colors ${isDemoMode ? 'bg-primary' : 'bg-gray-300'}`}
              title="Toggle to return mock data for guaranteed success"
            >
              <div 
                className="w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-transform"
                style={{ transform: isDemoMode ? 'translateX(20px)' : 'translateX(2px)' }}
              />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Header */}
        <header className="bg-white border-b border-gray-100 p-4 flex items-center justify-between md:hidden shadow-sm z-10">
          <div className="flex items-center gap-2">
            <span className="text-xl select-none">🧠✨</span>
            <span className="font-bold text-gray-900 bg-gradient-to-r from-primary to-[#a855f7] bg-clip-text text-transparent">StudyAI</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-600 hover:text-gray-900 p-1 bg-gray-50 rounded-lg">
            <Menu size={24} />
          </button>
        </header>

        {/* Page Content Viewport */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
