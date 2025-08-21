import { create } from 'zustand';
import { User, Chat, Message, Candidate } from './types';
import { mockMessages, mockCandidates, generateMockAIResponse } from './mocks';
import { auth } from './firebase';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  setPersistence,
  browserLocalPersistence,
  type User as FirebaseUser
} from 'firebase/auth';
import { 
  addDoc,
  collection,
  serverTimestamp,
  updateDoc,
  doc,
  onSnapshot,
  orderBy,
  query
} from 'firebase/firestore';
import { db } from './firebase';

interface AppState {
  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  authView: 'login' | 'signup';
  
  // Chat state
  chatHistory: Chat[];
  activeChatId: string | null;
  messages: Message[];
  
  // UI state
  isAILoading: boolean;
  currentInput: string;
  selectedCandidate: Candidate | null;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  goToSignup: () => void;
  goToLogin: () => void;
  selectChat: (chatId: string) => void;
  createNewChat: () => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  setCurrentInput: (input: string) => void;
  selectCandidate: (candidate: Candidate) => void;
  closeCandidate: () => void;
  // interne: gérer unsubscribe messages
  _unsubscribeMessages?: () => void;
  // exposer une méthode pour se désabonner (optionnel)
  clearMessageSubscription: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  authView: 'login',
  chatHistory: [],
  activeChatId: null,
  messages: [],
  isAILoading: false,
  currentInput: '',
  selectedCandidate: null,

  // Actions
  login: async (email: string, password: string) => {
    await setPersistence(auth, browserLocalPersistence);
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const fbUser = cred.user;
    const mappedUser: User = {
      id: fbUser.uid,
      name: fbUser.displayName || fbUser.email || 'Utilisateur',
      email: fbUser.email || ''
    };
    set({
      user: mappedUser,
      isAuthenticated: true
    });
  },

  register: async (email: string, password: string) => {
    await setPersistence(auth, browserLocalPersistence);
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const fbUser = cred.user;
    const mappedUser: User = {
      id: fbUser.uid,
      name: fbUser.displayName || fbUser.email || 'Utilisateur',
      email: fbUser.email || ''
    };
    set({
      user: mappedUser,
      isAuthenticated: true,
      authView: 'login'
    });
  },

  logout: () => {
    try {
      void signOut(auth);
    } finally {
      set({
        user: null,
        isAuthenticated: false,
        authView: 'login',
        chatHistory: [],
        activeChatId: null,
        messages: [],
        currentInput: '',
        selectedCandidate: null
      });
    }
  },

  goToSignup: () => {
    set({ authView: 'signup' });
  },
  goToLogin: () => {
    set({ authView: 'login' });
  },

  selectChat: (chatId: string) => {
    // Annuler l'abonnement précédent
    const prevUnsub = get()._unsubscribeMessages;
    if (prevUnsub) {
      prevUnsub();
      set({ _unsubscribeMessages: undefined });
    }

    // Mettre l'ID actif et vider/laisser messages intacts jusqu'au flux
    set({ activeChatId: chatId, messages: [] });

    // Souscrire en temps réel aux messages Firestore
    const messagesRef = collection(db, 'chats', chatId, 'messages');
    const q = query(messagesRef, orderBy('timestamp', 'asc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      const loaded = snap.docs.map((d) => {
        const data = d.data() as any;
        const ts = data?.timestamp?.toDate ? data.timestamp.toDate() : new Date();
        if (data.type === 'candidate-results') {
          return {
            id: d.id,
            type: 'candidate-results',
            candidates: data.candidates || [],
            totalCount: data.totalCount || 0,
            searchQuery: data.searchQuery || '',
            timestamp: ts
          } as Message;
        }
        return {
          id: d.id,
          type: data.type,
          content: data.content,
          timestamp: ts
        } as Message;
      });
      set({ messages: loaded });
    });
    set({ _unsubscribeMessages: unsubscribe });
  },

  createNewChat: async () => {
    const currentUser = get().user;
    if (!currentUser) return;
    const chatsRef = collection(db, 'chats');
    const newChat = {
      userId: currentUser.id,
      title: 'Nouvelle recherche',
      createdAt: serverTimestamp(),
      lastMessage: ''
    };
    const docRef = await addDoc(chatsRef, newChat);
    // Insérer en tête dans l'historique local avec date immédiate
    const localChat: Chat = {
      id: docRef.id,
      title: newChat.title,
      createdAt: new Date(),
      lastMessage: ''
    };
    set(state => ({
      chatHistory: [localChat, ...state.chatHistory],
      activeChatId: docRef.id,
      messages: [],
      currentInput: ''
    }));
  },

  sendMessage: async (content: string) => {
    const { messages, activeChatId } = get();
    
    // Ajouter le message utilisateur
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content,
      timestamp: new Date()
    };
    
    set({
      messages: [...messages, userMessage],
      isAILoading: true,
      currentInput: ''
    });

    // BACKEND: FIRESTORE_WRITE - Sauvegarder le message utilisateur et mettre à jour le chat
    let chatId = activeChatId;
    if (!chatId) {
      // Créer un chat si inexistant
      await get().createNewChat();
      chatId = get().activeChatId;
    }
    if (chatId) {
      try {
        const messagesRef = collection(db, 'chats', chatId, 'messages');
        await addDoc(messagesRef, {
          type: 'user',
          content,
          timestamp: serverTimestamp()
        });
        await updateDoc(doc(db, 'chats', chatId), {
          lastMessage: content
        });
      } catch (e) {
        console.error('Erreur Firestore lors de l\'écriture du message:', e);
      }
    }
    
    // Simulation de la réponse IA (provisoire)
    await new Promise(resolve => setTimeout(resolve, 1200));
    const aiContent = generateMockAIResponse(content);
    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      type: 'ai',
      content: aiContent,
      timestamp: new Date()
    };

    // Ecrire la réponse IA dans Firestore
    if (chatId) {
      try {
        const messagesRef = collection(db, 'chats', chatId, 'messages');
        await addDoc(messagesRef, {
          type: 'ai',
          content: aiContent,
          timestamp: serverTimestamp()
        });
        await updateDoc(doc(db, 'chats', chatId), {
          lastMessage: aiContent
        });
      } catch (e) {
        console.error('Erreur Firestore lors de l\'écriture de la réponse IA:', e);
      }
    }

    // Parfois, générer des résultats de candidats
    const shouldShowCandidates = content.toLowerCase().includes('développeur') || 
                                 content.toLowerCase().includes('designer') || 
                                 content.toLowerCase().includes('data');

    if (shouldShowCandidates && Math.random() > 0.3) {
      const candidateResults: Message = {
        id: `results-${Date.now()}`,
        type: 'candidate-results',
        candidates: mockCandidates,
        totalCount: 12,
        searchQuery: content,
        timestamp: new Date()
      };

      set(state => ({
        messages: [...state.messages, aiMessage, candidateResults],
        isAILoading: false
      }));
    } else {
      set(state => ({
        messages: [...state.messages, aiMessage],
        isAILoading: false
      }));
    }
  },

  setCurrentInput: (input: string) => {
    set({ currentInput: input });
  },

  selectCandidate: (candidate: Candidate) => {
    // BACKEND-TODO: BIGQUERY_QUERY - Appeler une Cloud Function pour récupérer les détails complets de ce candidat depuis BigQuery en utilisant son ID.
    
    set({ selectedCandidate: candidate });
  },

  closeCandidate: () => {
    set({ selectedCandidate: null });
  },

  clearMessageSubscription: () => {
    const prevUnsub = get()._unsubscribeMessages;
    if (prevUnsub) {
      prevUnsub();
      set({ _unsubscribeMessages: undefined });
    }
  }
}));