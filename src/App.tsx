import React, { useEffect } from 'react';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ChatPage } from './pages/ChatPage';
import { AppLayout } from './components/layout/AppLayout';
import { useAppStore } from './lib/store';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

function App() {
  const isAuthenticated = useAppStore(state => state.isAuthenticated);
  const authView = useAppStore(state => state.authView);
  const setFromAuthChange = useAppStore.setState;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setFromAuthChange({
          user: {
            id: fbUser.uid,
            name: fbUser.displayName || fbUser.email || 'Utilisateur',
            email: fbUser.email || ''
          },
          isAuthenticated: true
        });
      } else {
        // Nettoyer l'abonnement messages au logout
        try { useAppStore.getState().clearMessageSubscription(); } catch {}
        setFromAuthChange({
          user: null,
          isAuthenticated: false
        });
      }
    });
    return () => unsubscribe();
  }, []);

  if (!isAuthenticated) {
    return authView === 'signup' ? <SignupPage /> : <LoginPage />;
  }

  return (
    <AppLayout>
      <ChatPage />
    </AppLayout>
  );
}

export default App;