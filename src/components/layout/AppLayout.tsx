import React from 'react';
import { ChatHistorySidebar } from './ChatHistorySidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div className="h-screen flex bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 relative overflow-hidden">
      {/* Aurora Background Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -inset-10 opacity-30">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 rounded-full blur-3xl opacity-40 animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '3s' }}></div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80 bg-white/20 backdrop-blur-sm border-r border-white/30 relative z-10">
        <ChatHistorySidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 relative z-10">
        {children}
      </div>
    </div>
  );
};