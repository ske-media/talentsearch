import React from 'react';
import { Bot } from 'lucide-react';
import { AIMessage as AIMessageType } from '../../lib/types';

interface AIMessageProps {
  message: AIMessageType;
}

export const AIMessage: React.FC<AIMessageProps> = ({ message }) => {
  return (
    <div className="flex justify-start">
      <div className="flex space-x-3 max-w-2xl">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div className="bg-white/50 backdrop-blur-sm border border-white/30 rounded-2xl rounded-bl-md px-6 py-4 shadow-lg">
          <p className="text-sm text-purple-800 leading-relaxed">{message.content}</p>
          <p className="text-xs text-purple-600/60 mt-2">
            {message.timestamp.toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </div>
    </div>
  );
};