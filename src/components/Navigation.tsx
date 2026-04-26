import { useState, useRef } from 'react';
import { useAppStore } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { PageView } from '../App';

interface NavigationProps {
  onNavigate: (page: PageView) => void;
  isAdminUnlocked: boolean;
  onUnlockAdmin: () => void;
  onOpenShare: () => void;
}

export default function Navigation({ onNavigate, isAdminUnlocked, onUnlockAdmin, onOpenShare }: NavigationProps) {
  const { config } = useAppStore();
  const { showToast } = useToast();
  
  const [clickCount, setClickCount] = useState(0);
  const lastClickRef = useRef(0);

  const handleLogoClick = () => {
    const now = Date.now();
    let currentClicks = clickCount;
    
    if (now - lastClickRef.current > 3000) {
      currentClicks = 0;
    }
    
    lastClickRef.current = now;
    currentClicks++;
    setClickCount(currentClicks);
    
    const rem = 5 - currentClicks;
    if (rem > 0) {
      showToast(`🔒 Encore ${rem} clic${rem > 1 ? 's' : ''}…`);
    } else {
      setClickCount(0);
      showToast('🔓 Accès admin déverrouillé !');
      onUnlockAdmin();
      setTimeout(() => onNavigate('login'), 600);
    }
  };

  return (
    <nav className="sticky top-0 z-[100] bg-[rgba(253,250,245,0.96)] backdrop-blur-[10px] border-b border-[var(--color-border-main)] px-6 h-16 flex items-center justify-between">
      <div 
        className="cursor-pointer flex items-center gap-2.5 select-none" 
        onClick={handleLogoClick}
      >
        <div className="flex items-center">
          {config.logo ? (
            <img src={config.logo} alt="Logo" className="h-10 object-contain" />
          ) : (
            <span className="font-serif text-[22px] font-bold text-[var(--color-gold)] tracking-[0.5px]">
              {config.title || 'ÉvénementCI'}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <button 
          className="bg-transparent border-[1.5px] border-[var(--color-border-main)] text-[var(--color-text-light)] px-3.5 py-[7px] rounded-full text-[13px] cursor-pointer font-sans transition-all duration-200 flex items-center gap-1.5 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
          onClick={onOpenShare}
        >
          ↗ Partager
        </button>
        {isAdminUnlocked && (
          <button 
            className="bg-[var(--color-gold)] text-white border-none px-[18px] py-2 rounded-full font-sans text-[13px] font-medium cursor-pointer transition-colors duration-200 hover:bg-[var(--color-gold-light)]"
            onClick={() => onNavigate('login')}
          >
            ⚙ Admin
          </button>
        )}
      </div>
    </nav>
  );
}
