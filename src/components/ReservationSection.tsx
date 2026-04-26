import { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { formatCFA } from '../lib/utils';
import { Reservation } from '../types';

interface ReservationSectionProps {
  onSuccess: (res: Reservation) => void;
}

export default function ReservationSection({ onSuccess }: ReservationSectionProps) {
  const { config, reservations, addReservation } = useAppStore();
  const { showToast } = useToast();

  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [email, setEmail] = useState('');
  const [places, setPlaces] = useState(1);
  const [tshirtSize, setTshirtSize] = useState('M');

  const occupiedPlaces = reservations
    .filter(r => r.status !== 'rejected')
    .reduce((sum, r) => sum + r.places, 0);
  
  const placesLeft = Math.max(0, config.capacity - occupiedPlaces);

  const handleSubmit = () => {
    if (!nom.trim()) {
      showToast('⚠️ Veuillez entrer votre nom');
      return;
    }
    if (!tel.trim()) {
      showToast('⚠️ Veuillez entrer votre téléphone');
      return;
    }
    if (places > placesLeft) {
      showToast(`❌ Seulement ${placesLeft} place(s) restante(s)`);
      return;
    }

    const res: Reservation = {
      id: 'RES-' + Date.now().toString().slice(-6),
      name: nom.trim(),
      phone: tel.trim(),
      email: email.trim(),
      places,
      amount: config.price * places,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...(config.hasTshirt ? { tshirtSize } : {})
    };

    addReservation(res);
    setNom('');
    setTel('');
    setEmail('');
    setPlaces(1);
    
    onSuccess(res);
  };

  return (
    <section id="form-section" className="bg-[var(--color-bg-secondary)] py-20 px-6">
      <div className="max-w-[700px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
          className="text-[clamp(28px,4vw,40px)] font-bold text-center mb-2 font-serif"
        >
          Réserver une Place
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-center text-[var(--color-text-light)] text-[15px] mb-10"
        >
          Remplissez le formulaire ci-dessous pour effectuer votre réservation
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white border border-[var(--color-border-main)] rounded-xl p-6 mb-7"
        >
          <div className="font-serif text-lg font-semibold text-[var(--color-gold)] mb-4 pb-3 border-b border-[var(--color-border-main)]">
            📋 Récapitulatif de l'événement
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="text-sm">
              <label className="text-[var(--color-text-light)] block text-xs mb-0.5">Événement</label>
              <span className="font-medium">{config.title}</span>
            </div>
            <div className="text-sm">
              <label className="text-[var(--color-text-light)] block text-xs mb-0.5">Date</label>
              <span className="font-medium">{config.date}</span>
            </div>
            <div className="text-sm">
              <label className="text-[var(--color-text-light)] block text-xs mb-0.5">Lieu</label>
              <span className="font-medium">{config.lieu}</span>
            </div>
            <div className="text-sm">
              <label className="text-[var(--color-text-light)] block text-xs mb-0.5">Prix unitaire</label>
              <span className="font-medium">{formatCFA(config.price)}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-border-main)] flex justify-between items-center">
            <span className="font-medium text-[var(--color-text-light)]">Total à payer :</span>
            <span className="font-serif text-2xl font-bold text-[var(--color-gold)]">
              {formatCFA(config.price * places)}
            </span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-white border border-[var(--color-border-main)] rounded-xl p-7"
        >
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">Nom complet</label>
            <input 
              type="text" 
              className="w-full p-3 px-4 border-[1.5px] border-[var(--color-border-main)] rounded-lg font-sans text-[15px] bg-[var(--color-bg-primary)] transition-colors focus:border-[var(--color-gold)] outline-none" 
              placeholder="Ex : Kouassi Aya"
              value={nom}
              onChange={e => setNom(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">Téléphone</label>
            <input 
              type="tel" 
              className="w-full p-3 px-4 border-[1.5px] border-[var(--color-border-main)] rounded-lg font-sans text-[15px] bg-[var(--color-bg-primary)] transition-colors focus:border-[var(--color-gold)] outline-none" 
              placeholder="Ex : 07 00 00 00 00"
              value={tel}
              onChange={e => setTel(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">
              Email <span className="text-[var(--color-text-light)] font-normal normal-case tracking-normal">(optionnel)</span>
            </label>
            <input 
              type="email" 
              className="w-full p-3 px-4 border-[1.5px] border-[var(--color-border-main)] rounded-lg font-sans text-[15px] bg-[var(--color-bg-primary)] transition-colors focus:border-[var(--color-gold)] outline-none" 
              placeholder="Ex : email@exemple.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">
              Nombre de places <span className="text-[var(--color-text-light)] font-normal normal-case tracking-normal">(1 à 5)</span>
            </label>
            <select 
              className="w-full p-3 px-4 border-[1.5px] border-[var(--color-border-main)] rounded-lg font-sans text-[15px] bg-[var(--color-bg-primary)] transition-colors focus:border-[var(--color-gold)] outline-none"
              value={places}
              onChange={e => setPlaces(parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map(p => (
                <option key={p} value={p}>{p} place{p > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          {config.hasTshirt && (
            <div className="mb-5">
              <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">
                Taille de Tee-shirt
              </label>
              <select 
                className="w-full p-3 px-4 border-[1.5px] border-[var(--color-border-main)] rounded-lg font-sans text-[15px] bg-[var(--color-bg-primary)] transition-colors focus:border-[var(--color-gold)] outline-none"
                value={tshirtSize}
                onChange={e => setTshirtSize(e.target.value)}
              >
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
                <option value="XXXL">XXXL</option>
              </select>
            </div>
          )}
          <button 
            className="w-full p-4 bg-[var(--color-gold)] text-white border-none rounded-xl font-sans text-base font-semibold cursor-pointer transition-all duration-200 shadow-[0_4px_16px_rgba(184,134,42,0.3)] mt-2 hover:bg-[var(--color-gold-light)] hover:-translate-y-[1px]"
            onClick={handleSubmit}
          >
            ✓ Confirmer la réservation
          </button>
        </motion.div>
      </div>
    </section>
  );
}
