import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { useAppStore } from '../../lib/store';
import { TypingIndicator } from './TypingIndicator';

export const ChatInput: React.FC = () => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage, isAILoading, messages } = useAppStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isAILoading) return;

    const messageContent = input.trim();
    setInput('');
    
    // BACKEND-TODO: API_CALL - Envoyer le message de l'utilisateur et l'historique de la conversation à la Cloud Function principale qui orchestre l'appel à Gemini. Mettre à jour l'UI avec un état de chargement.
    await sendMessage(messageContent);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [input]);

  return (
    <div className="p-6">
      {/* Typing Indicator */}
      {isAILoading && (
        <div className="mb-4">
          <TypingIndicator />
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="bg-white/50 backdrop-blur-sm border border-white/40 rounded-2xl shadow-lg overflow-hidden">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Recherchez un profil, une compétence, une localisation..."
            disabled={isAILoading}
            className="w-full px-6 py-4 pr-16 bg-transparent border-none outline-none resize-none text-purple-800 placeholder-purple-400 min-h-[60px] max-h-32"
            rows={1}
          />
          <button
            type="submit"
            disabled={!input.trim() || isAILoading}
            className="absolute right-3 bottom-3 w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        
        {/* Helper Text */}
        <p className="text-xs text-purple-600/60 mt-2 text-center">
          Appuyez sur Entrée pour envoyer, Maj+Entrée pour une nouvelle ligne
        </p>
      </form>
    </div>
  );
};