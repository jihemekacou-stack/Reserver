import { useAppStore } from '../context/AppContext';
import { formatCFA } from '../lib/utils';
import { Reservation } from '../types';

interface ConfirmModalProps {
  reservation: Reservation;
  onClose: () => void;
}

const WHATSAPP = '2250100640854';

export default function ConfirmModal({ reservation, onClose }: ConfirmModalProps) {
  const { config } = useAppStore();

  const openWaModal = () => {
    const msg = `Bonjour ! Je viens d'effectuer une réservation.\n\n📌 Référence : ${reservation.id}\n👤 Nom : ${reservation.name}\n🎟 Événement : ${config.title}\n📅 Date : ${config.date}\n💵 Montant : ${formatCFA(reservation.amount)}\n📞 Mon numéro : ${reservation.phone}\n\nVoici ma preuve de paiement :`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[1000] flex items-center justify-center p-5">
      <div className="bg-white rounded-[20px] w-full max-w-[500px] p-9 max-h-[90vh] overflow-y-auto animate-[slideUp_0.3s_ease]">
        <div className="text-[48px] text-center mb-4">🎉</div>
        
        <h2 className="font-serif text-[28px] font-bold text-center mb-2">
          Réservation créée !
        </h2>
        
        <div className="text-center bg-[var(--color-gold-pale)] border-[1.5px] border-dashed border-[var(--color-gold)] p-2.5 px-5 rounded-lg font-bold text-[var(--color-gold)] text-[20px] my-4 tracking-[3px]">
          {reservation.id}
        </div>
        
        <p className="text-center text-[var(--color-text-light)] text-[14px] mb-6 leading-relaxed">
          Votre réservation est <strong>en attente de confirmation</strong>.<br />
          Suivez les étapes de paiement ci-dessous.
        </p>
        
        <div className="font-semibold text-sm mb-3">📲 Comment finaliser votre paiement :</div>
        
        <div className="flex gap-3 mb-3 items-start">
          <div className="w-6 h-6 bg-[var(--color-gold)] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-[2px]">1</div>
          <div className="text-sm text-[var(--color-text-light)] leading-relaxed">
            Envoyez <strong className="text-[var(--color-gold)]">{formatCFA(reservation.amount)}</strong> sur l'un de ces numéros :
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-3.5 mb-1">
              <div className="bg-[var(--color-gold-pale)] border border-[var(--color-gold-light)] rounded-[10px] p-3 text-center">
                <span className="text-[11px] font-semibold text-[var(--color-text-light)] uppercase tracking-[0.5px] block mb-1">🟠 Orange Money</span>
                <span className="text-base font-bold text-[var(--color-gold)]">07 58 53 85 08</span>
              </div>
              <div className="bg-[var(--color-gold-pale)] border border-[var(--color-gold-light)] rounded-[10px] p-3 text-center">
                <span className="text-[11px] font-semibold text-[var(--color-text-light)] uppercase tracking-[0.5px] block mb-1">🔵 Wave</span>
                <span className="text-base font-bold text-[var(--color-gold)]">07 58 82 99 04</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mb-3 items-start">
          <div className="w-6 h-6 bg-[var(--color-gold)] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-[2px]">2</div>
          <div className="text-sm text-[var(--color-text-light)] leading-relaxed">Faites une <strong className="text-[var(--color-text-main)]">capture d'écran</strong> de la confirmation de paiement</div>
        </div>
        
        <div className="flex gap-3 mb-3 items-start">
          <div className="w-6 h-6 bg-[var(--color-gold)] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-[2px]">3</div>
          <div className="text-sm text-[var(--color-text-light)] leading-relaxed">Envoyez la preuve sur <strong className="text-[var(--color-text-main)]">WhatsApp</strong> en cliquant le bouton ci-dessous</div>
        </div>
        
        <div className="flex gap-3 mb-3 items-start">
          <div className="w-6 h-6 bg-[var(--color-gold)] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-[2px]">4</div>
          <div className="text-sm text-[var(--color-text-light)] leading-relaxed">Recevez votre <strong className="text-[var(--color-text-main)]">confirmation</strong> sous 24h après vérification</div>
        </div>
        
        <button 
          onClick={openWaModal}
          className="flex items-center justify-center gap-2.5 w-full p-3.5 bg-[#25D366] text-white border-none rounded-xl font-sans text-[15px] font-semibold cursor-pointer mt-5 transition-colors hover:bg-[#20ba5c]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.523 5.847L0 24l6.335-1.508A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.574-.5-5.063-1.374l-.363-.216-3.762.896.942-3.665-.237-.374A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
          Envoyer sur WhatsApp
        </button>
        
        <button 
          onClick={onClose}
          className="block w-full p-3 bg-transparent text-[var(--color-text-light)] border-[1.5px] border-[var(--color-border-main)] rounded-xl font-sans text-sm cursor-pointer mt-2.5 transition-all hover:bg-[var(--color-bg-secondary)]"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
