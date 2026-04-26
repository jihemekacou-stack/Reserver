import { useState } from 'react';
import { PageView } from '../App';

interface LoginPageProps {
  onNavigate: (page: PageView) => void;
}

const ADMIN_PW = 'admin123';

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = () => {
    if (password === ADMIN_PW) {
      setError(false);
      onNavigate('admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[var(--color-bg-primary)]">
      <div className="bg-white border border-[var(--color-border-main)] rounded-[20px] p-12 px-10 w-full max-w-[400px] text-center shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
        <div className="text-[48px] mb-5">🔐</div>
        
        <h2 className="text-[28px] font-bold mb-2 font-serif">Accès Administrateur</h2>
        
        <p className="text-[var(--color-text-light)] text-sm mb-8">
          Connectez-vous pour gérer vos réservations
        </p>
        
        {error && (
          <div className="bg-[#fef2f2] text-[#dc2626] p-2.5 px-4 rounded-lg text-sm mb-4 text-left">
            Mot de passe incorrect. Réessayez.
          </div>
        )}
        
        <div className="text-left mb-5">
          <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">
            Mot de passe
          </label>
          <input 
            type="password" 
            className="w-full p-3 px-4 border-[1.5px] border-[var(--color-border-main)] rounded-lg font-sans text-[15px] bg-[var(--color-bg-primary)] transition-colors focus:border-[var(--color-gold)] outline-none" 
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>
        
        <button 
          className="w-full p-3.5 bg-[var(--color-gold)] text-white border-none rounded-xl font-sans text-[15px] font-semibold cursor-pointer transition-colors hover:bg-[var(--color-gold-light)]"
          onClick={handleLogin}
        >
          Connexion →
        </button>
        
        <div className="mt-8">
          <button 
            className="block w-full p-3 bg-transparent text-[var(--color-text-light)] border-[1.5px] border-[var(--color-border-main)] rounded-xl font-sans text-sm cursor-pointer transition-colors hover:bg-[var(--color-bg-secondary)]"
            onClick={() => onNavigate('public')}
          >
            ← Retour au site
          </button>
        </div>
      </div>
    </div>
  );
}
