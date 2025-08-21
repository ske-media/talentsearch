import React, { useEffect, useState } from 'react';
import { Plus, MessageSquare, User, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAppStore } from '../../lib/store';
import { db } from '../../lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

export const ChatHistorySidebar: React.FC = () => {
  const {
    user,
    chatHistory,
    activeChatId,
    selectChat,
    createNewChat,
    logout
  } = useAppStore();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Charger la liste des chats pour l'utilisateur connecté depuis Firestore
    const loadChats = async () => {
      if (!user?.id) {
        useAppStore.setState({ chatHistory: [] });
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const chatsRef = collection(db, 'chats');
        const q = query(
          chatsRef,
          where('userId', '==', user.id),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const chats = snapshot.docs.map((doc) => {
          const data = doc.data() as any;
          const createdAt = data?.createdAt?.toDate ? data.createdAt.toDate() : new Date(data?.createdAt || Date.now());
          return {
            id: doc.id,
            title: data?.title || 'Conversation',
            createdAt,
            lastMessage: data?.lastMessage || undefined
          };
        });
        useAppStore.setState({ chatHistory: chats });
      } catch (e) {
        console.error('Erreur de chargement des chats Firestore:', e);
        setError("Impossible de charger l'historique des conversations.");
      } finally {
        setIsLoading(false);
      }
    };

    void loadChats();
  }, [user?.id]);

  const handleLogout = () => {
    // BACKEND-TODO: AUTH - Appeler la fonction de déconnexion de Firebase.
    logout();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/20">
        <h2 className="text-xl font-bold text-purple-800 mb-4">TalentHub AI</h2>
        <Button
          onClick={createNewChat}
          className="w-full"
          variant="secondary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle Recherche
        </Button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {isLoading && (
          <div className="text-sm text-purple-600/70">Chargement des conversations…</div>
        )}
        {error && !isLoading && (
          <div className="text-sm text-red-600/80">{error}</div>
        )}
        {!isLoading && !error && chatHistory.map((chat) => (
          <button
            key={chat.id}
            onClick={() => selectChat(chat.id)}
            className={`w-full text-left p-4 rounded-xl transition-all duration-200 group ${
              activeChatId === chat.id
                ? 'bg-white/40 backdrop-blur-sm shadow-lg border border-white/50'
                : 'hover:bg-white/20 backdrop-blur-sm'
            }`}
          >
            <div className="flex items-start space-x-3">
              <MessageSquare className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-purple-800 truncate text-sm">
                  {chat.title}
                </h3>
                {chat.lastMessage && (
                  <p className="text-xs text-purple-600/70 mt-1 line-clamp-2">
                    {chat.lastMessage}
                  </p>
                )}
                <p className="text-xs text-purple-500/50 mt-2">
                  {chat.createdAt.toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-purple-800">
              {user?.name}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-purple-600 hover:bg-white/20 rounded-lg transition-colors"
            title="Se déconnecter"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};