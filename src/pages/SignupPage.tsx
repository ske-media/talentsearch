import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAppStore } from '../lib/store';

export const SignupPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const register = useAppStore(state => state.register);
  const goToLogin = useAppStore(state => state.goToLogin);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEmailValid = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);
  const isPasswordValid = password.length >= 6;
  const isConfirmValid = confirm === password && confirm.length > 0;
  const canSubmit = isEmailValid && isPasswordValid && isConfirmValid;

  const mapFirebaseError = (error: any): string => {
    const code = error?.code || '';
    if (code === 'auth/invalid-email') return 'Email invalide.';
    if (code === 'auth/email-already-in-use') return 'Email déjà utilisé.';
    if (code === 'auth/weak-password') return 'Mot de passe trop faible (≥ 6).';
    return error?.message || 'Une erreur est survenue.';
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    try {
      if (!canSubmit) {
        throw new Error('Vérifiez les champs saisis.');
      }
      await register(email, password);
    } catch (error) {
      setErrorMsg(mapFirebaseError(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 flex items-center justify-center relative overflow-hidden">
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Créer un compte
          </h1>
          <p className="text-purple-700/80">Rejoignez TalentHub AI</p>
        </div>

        <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleRegister} className="space-y-6">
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
            <Input
              type="password"
              label="Confirmer le mot de passe"
              placeholder="••••••••"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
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
              S'inscrire
            </Button>
            <Button
              type="button"
              className="w-full"
              variant="secondary"
              size="lg"
              onClick={goToLogin}
              disabled={isLoading}
            >
              J'ai déjà un compte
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

