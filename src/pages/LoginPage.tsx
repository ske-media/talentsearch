import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAppStore } from '../lib/store';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const login = useAppStore(state => state.login);
  // L'inscription est gérée sur SignupPage
  const goToSignup = useAppStore(state => state.goToSignup);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEmailValid = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);
  const isPasswordValid = password.length >= 6;
  const canSubmit = isEmailValid && isPasswordValid;

  const mapFirebaseError = (error: any): string => {
    const code = error?.code || '';
    if (code === 'auth/invalid-email') return 'Email invalide.';
    if (code === 'auth/email-already-in-use') return 'Email déjà utilisé.';
    if (code === 'auth/weak-password') return 'Mot de passe trop faible (≥ 6).';
    if (code === 'auth/invalid-credential') return 'Identifiants invalides.';
    return error?.message || 'Une erreur est survenue.';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    
    try {
      if (!canSubmit) {
        throw new Error('Email invalide ou mot de passe trop court (≥ 6).');
      }
      await login(email, password);
    } catch (error) {
      console.error('Login failed:', error);
      setErrorMsg(mapFirebaseError(error));
    } finally {
      setIsLoading(false);
    }
  };

  // L'inscription se fait désormais sur SignupPage via goToSignup

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 flex items-center justify-center relative overflow-hidden">
      {/* Aurora Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-70">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-2xl opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-md mx-4">
        {/* Main Title */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Trouvez le talent parfait.
          </h1>
          <p className="text-lg text-purple-700/80 font-medium">
            Commencez la conversation avec votre assistant de recrutement.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              type="email"
              label="Email"
              placeholder="votre.email@entreprise.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            <Input
              type="password"
              label="Mot de passe"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />

            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}
              disabled={!canSubmit || isLoading}
            >
              Se connecter
            </Button>
            <Button
              type="button"
              className="w-full"
              variant="secondary"
              size="lg"
              onClick={goToSignup}
              disabled={isLoading}
            >
              Créer un compte
            </Button>
          </form>

          <div className="mt-6 text-center">
            {errorMsg ? (
              <p className="text-sm text-red-600">{errorMsg}</p>
            ) : (
              <p className="text-sm text-purple-600">
                Utilisez un email valide et un mot de passe (≥ 6 caractères)
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};