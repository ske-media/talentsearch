import React, { useEffect } from 'react';
import { MessageList } from '../features/chat/MessageList';
import { ChatInput } from '../features/chat/ChatInput';
import { CandidateModal } from '../features/chat/CandidateModal';
import { useAppStore } from '../lib/store';

export const ChatPage: React.FC = () => {
  const { activeChatId, messages, selectedCandidate } = useAppStore();

  useEffect(() => {
    if (activeChatId) {
      // BACKEND-TODO: FIRESTORE_READ - Charger l'intégralité des messages pour l'ID de chat sélectionné.
    }
  }, [activeChatId]);

  return (
    <div className="h-full flex flex-col">
      {/* Messages Area */}
      <div className="flex-1 overflow-hidden">
        {activeChatId || messages.length > 0 ? (
          <MessageList messages={messages} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-purple-800 mb-2">
                Bienvenue sur TalentHub AI
              </h3>
              <p className="text-purple-600/70 max-w-md">
                Commencez une nouvelle recherche ou sélectionnez une conversation existante pour continuer.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex-shrink-0">
        <ChatInput />
      </div>

      {/* Candidate Modal */}
      {selectedCandidate && <CandidateModal />}
    </div>
  );
};