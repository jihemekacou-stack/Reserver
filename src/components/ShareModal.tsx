import { useRef } from 'react';
import { useToast } from '../context/ToastContext';
import { useAppStore } from '../context/AppContext';
import { formatCFA } from '../lib/utils';
import { Copy, MessageCircle, X } from 'lucide-react';

interface ShareModalProps {
  onClose: () => void;
}

export default function ShareModal({ onClose }: ShareModalProps) {
  const { config } = useAppStore();
  const { showToast } = useToast();
  const urlInputRef = useRef<HTMLInputElement>(null);

  const getShareText = () => {
    return `🎉 ${config.title}\n📅 ${config.date} — ${config.time}\n📍 ${config.lieu}\n🎫 À partir de ${formatCFA(config.price)}\n\nRéservez votre place dès maintenant !`;
  };

  const shareWa = () => {
    const text = encodeURIComponent(getShareText() + '\n' + window.location.href);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const shareFb = () => {
    const u = encodeURIComponent(window.location.href);
    const q = encodeURIComponent(getShareText());
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${q}`, '_blank');
  };

  const shareTw = () => {
    const text = encodeURIComponent(getShareText());
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('✅ Lien copié !');
    }).catch(() => {
      if (urlInputRef.current) {
        urlInputRef.current.select();
        document.execCommand('copy');
        showToast('✅ Lien copié !');
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[1000] flex items-center justify-center p-5">
      <div className="bg-white rounded-[20px] w-full max-w-[500px] p-9 max-h-[90vh] overflow-y-auto animate-[slideUp_0.3s_ease]">
        <div className="text-[48px] text-center mb-4">↗️</div>
        
        <h2 className="font-serif text-2xl font-bold text-center mb-2">
          Partager l'événement
        </h2>
        
        <p className="text-center text-[var(--color-text-light)] text-sm mb-1">
          Partagez cet événement avec vos proches !
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-5">
          <button 
            onClick={shareWa}
            className="flex items-center gap-2.5 p-3.5 px-4 rounded-xl border-[1.5px] border-[#25D366] text-[#25D366] bg-white text-sm font-medium transition-all hover:bg-[#f0fdf4] hover:-translate-y-0.5 shadow-sm"
          >
            <span className="text-[22px]">💬</span> WhatsApp
          </button>
          <button 
            onClick={shareFb}
            className="flex items-center gap-2.5 p-3.5 px-4 rounded-xl border-[1.5px] border-[#1877F2] text-[#1877F2] bg-white text-sm font-medium transition-all hover:bg-[#eff6ff] hover:-translate-y-0.5 shadow-sm"
          >
            <span className="text-[22px]">🔵</span> Facebook
          </button>
          <button 
            onClick={shareTw}
            className="flex items-center gap-2.5 p-3.5 px-4 rounded-xl border-[1.5px] border-black text-black bg-white text-sm font-medium transition-all hover:bg-[#f9f9f9] hover:-translate-y-0.5 shadow-sm"
          >
            <span className="text-[22px]">𝕏</span> X / Twitter
          </button>
          <button 
            onClick={copyLink}
            className="flex items-center gap-2.5 p-3.5 px-4 rounded-xl border-[1.5px] border-[var(--color-gold)] text-[var(--color-gold)] bg-white text-sm font-medium transition-all hover:bg-[var(--color-gold-pale)] hover:-translate-y-0.5 shadow-sm"
          >
            <Copy size={20} /> Copier le lien
          </button>
        </div>
        
        <div className="flex gap-2 mt-1">
          <input 
            ref={urlInputRef}
            className="flex-1 p-2.5 px-3.5 border-[1.5px] border-[var(--color-border-main)] rounded-lg text-[13px] text-[var(--color-text-light)] bg-[var(--color-bg-secondary)] outline-none font-sans" 
            readOnly 
            value={window.location.href} 
          />
          <button 
            onClick={copyLink}
            className="p-2.5 px-4 bg-[var(--color-gold)] text-white border-none rounded-lg text-[13px] font-medium whitespace-nowrap cursor-pointer hover:bg-[var(--color-gold-light)]"
          >
            Copier
          </button>
        </div>
        
        <button 
          onClick={onClose}
          className="block w-full p-3 bg-transparent text-[var(--color-text-light)] border-[1.5px] border-[var(--color-border-main)] rounded-xl font-sans text-sm cursor-pointer mt-7 hover:bg-[var(--color-bg-secondary)] transition-all"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
