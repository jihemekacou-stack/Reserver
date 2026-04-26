import { useState } from 'react';
import { PageView } from '../App';
import Navigation from '../components/Navigation';
import Countdown from '../components/Countdown';
import Hero from '../components/Hero';
import ReservationSection from '../components/ReservationSection';
import ShareModal from '../components/ShareModal';
import ConfirmModal from '../components/ConfirmModal';
import { Reservation } from '../types';

interface PublicPageProps {
  onNavigate: (page: PageView) => void;
  isAdminUnlocked: boolean;
  onUnlockAdmin: () => void;
}

export default function PublicPage({ onNavigate, isAdminUnlocked, onUnlockAdmin }: PublicPageProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [currentReservation, setCurrentReservation] = useState<Reservation | null>(null);

  const handleReservationSuccess = (res: Reservation) => {
    setCurrentReservation(res);
    setIsConfirmOpen(true);
  };

  return (
    <div className="w-full">
      <Navigation 
        onNavigate={onNavigate} 
        isAdminUnlocked={isAdminUnlocked} 
        onUnlockAdmin={onUnlockAdmin}
        onOpenShare={() => setIsShareOpen(true)}
      />
      
      <Countdown />
      
      <Hero 
        onOpenShare={() => setIsShareOpen(true)} 
        onScrollToForm={() => {
          document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      
      <ReservationSection onSuccess={handleReservationSuccess} />
      
      <footer className="bg-[#1a1a1a] text-white/50 text-center p-6 text-[13px]">
        <p>© 2025 — Tous droits réservés · Organisateur d'événements en Côte d'Ivoire</p>
      </footer>

      {isShareOpen && (
        <ShareModal onClose={() => setIsShareOpen(false)} />
      )}
      
      {isConfirmOpen && currentReservation && (
        <ConfirmModal 
          reservation={currentReservation} 
          onClose={() => setIsConfirmOpen(false)} 
        />
      )}
    </div>
  );
}
