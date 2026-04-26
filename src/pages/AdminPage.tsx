import { useState } from 'react';
import { PageView } from '../App';
import { useToast } from '../context/ToastContext';
import TabReservations from '../components/admin/TabReservations';
import TabSettings from '../components/admin/TabSettings';

interface AdminPageProps {
  onNavigate: (page: PageView) => void;
}

export default function AdminPage({ onNavigate }: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<'reservations' | 'settings'>('reservations');
  const { showToast } = useToast();

  const handleLogout = () => {
    onNavigate('public');
    showToast('👋 Déconnecté');
  };

  return (
    <div className="bg-[var(--color-bg-primary)] min-h-screen">
      <div className="bg-white border-b border-[var(--color-border-main)] px-6 flex items-center justify-between h-[60px] sticky top-0 z-[100]">
        <div className="font-serif text-xl font-bold text-[var(--color-gold)]">
          ⚙ Backoffice Admin
        </div>
        <button 
          className="bg-transparent border-[1.5px] border-[var(--color-border-main)] text-[var(--color-text-light)] px-4 py-[7px] rounded-full text-[13px] cursor-pointer font-sans transition-colors hover:border-[#dc2626] hover:text-[#dc2626]"
          onClick={handleLogout}
        >
          Déconnexion
        </button>
      </div>
      
      <div className="flex border-b border-[var(--color-border-main)] bg-white px-6">
        <button 
          className={`p-3.5 px-5 font-sans text-sm font-medium cursor-pointer border-b-2 -mb-[1px] transition-all bg-transparent ${
            activeTab === 'reservations' 
              ? 'text-[var(--color-gold)] border-[var(--color-gold)]' 
              : 'text-[var(--color-text-light)] border-transparent hover:text-[var(--color-text-main)]'
          }`}
          onClick={() => setActiveTab('reservations')}
        >
          🎟 Réservations
        </button>
        <button 
          className={`p-3.5 px-5 font-sans text-sm font-medium cursor-pointer border-b-2 -mb-[1px] transition-all bg-transparent ${
            activeTab === 'settings' 
              ? 'text-[var(--color-gold)] border-[var(--color-gold)]' 
              : 'text-[var(--color-text-light)] border-transparent hover:text-[var(--color-text-main)]'
          }`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙ Paramètres
        </button>
      </div>
      
      <div className="p-6 max-w-[1100px] mx-auto max-md:p-4">
        {activeTab === 'reservations' && <TabReservations />}
        {activeTab === 'settings' && <TabSettings />}
      </div>
    </div>
  );
}
