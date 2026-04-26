import { motion } from 'motion/react';
import { useAppStore } from '../context/AppContext';
import { formatCFA } from '../lib/utils';
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';

interface HeroProps {
  onOpenShare: () => void;
  onScrollToForm: () => void;
}

export default function Hero({ onOpenShare, onScrollToForm }: HeroProps) {
  const { config, reservations } = useAppStore();
  
  const occupiedPlaces = reservations
    .filter(r => r.status !== 'rejected')
    .reduce((sum, r) => sum + r.places, 0);
  
  const placesLeft = Math.max(0, config.capacity - occupiedPlaces);

  return (
    <section className="pt-[60px] pb-[80px] px-6 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[60px] max-md:gap-10 max-md:pt-10 max-md:pb-[60px] items-center">
      <motion.div 
        initial={{ opacity: 0, x: -32 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65 }}
        viewport={{ once: true }}
        className="flex flex-col items-start"
      >
        <div className="inline-block bg-[var(--color-gold-pale)] text-[var(--color-gold)] border border-[var(--color-gold-light)] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-[1px] uppercase mb-5">
          ✦ Événement Exclusif
        </div>
        
        <h1 className="text-[clamp(32px,5vw,52px)] font-bold leading-[1.15] mb-6 font-serif">
          {config.title}
        </h1>
        
        <div className="flex flex-col gap-2.5 mb-6 w-full">
          <MetaItem icon={<Calendar size={16} />} label="Date" value={config.date} />
          <MetaItem icon={<Clock size={16} />} label="Heure" value={config.time} />
          <MetaItem icon={<MapPin size={16} />} label="Lieu" value={config.lieu} />
          <MetaItem 
            icon={<Ticket size={16} />} 
            label="Places restantes" 
            value={`${placesLeft} place${placesLeft > 1 ? 's' : ''} restante${placesLeft > 1 ? 's' : ''}`}
            valueColor="var(--color-gold)"
          />
        </div>
        
        <p className="text-[15px] text-[var(--color-text-light)] leading-[1.7] mb-7">
          {config.desc}
        </p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.93 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-5 py-2.5 rounded-full text-base font-semibold mb-6"
        >
          🎫 <span>{formatCFA(config.price)}</span> <span className="font-normal opacity-80">/ place</span>
        </motion.div>
        
        <div className="flex gap-3 flex-wrap items-center">
          <button 
            className="inline-block bg-[var(--color-gold)] text-white px-8 py-3.5 rounded-full font-sans text-[15px] font-semibold cursor-pointer border-none transition-all duration-200 shadow-[0_4px_16px_rgba(184,134,42,0.3)] hover:bg-[var(--color-gold-light)] hover:-translate-y-0.5"
            onClick={onScrollToForm}
          >
            Réserver ma place →
          </button>
          <button 
            className="inline-flex items-center gap-2 bg-transparent text-[var(--color-gold)] px-6 py-[13px] rounded-full font-sans text-[15px] font-semibold cursor-pointer border-2 border-[var(--color-gold)] transition-all duration-200 hover:bg-[var(--color-gold-pale)] hover:-translate-y-0.5"
            onClick={onOpenShare}
          >
            ↗ Partager l'événement
          </button>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65 }}
        viewport={{ once: true }}
        className="max-md:-order-1 w-full"
      >
        <div className="rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)] aspect-[3/4] max-md:max-w-md max-md:mx-auto bg-[var(--color-gold-pale)] flex items-center justify-center">
          {config.affiche ? (
            <img src={config.affiche} alt="Affiche" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center text-[var(--color-gold)] p-10">
              <div className="text-6xl mb-4">🎭</div>
              <p className="font-serif text-xl opacity-70">Affiche de l'événement</p>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}

function MetaItem({ icon, label, value, valueColor }: { icon: React.ReactNode, label: string, value: string, valueColor?: string }) {
  return (
    <div className="flex items-center gap-2.5 text-[14px] text-[var(--color-text-light)]">
      <div className="w-8 h-8 bg-[var(--color-gold-pale)] rounded-lg flex items-center justify-center text-[var(--color-gold)] shrink-0">
        {icon}
      </div>
      <div>
        <label className="text-[11px] block">{label}</label>
        <strong className="font-medium" style={{ color: valueColor || 'var(--color-text-main)' }}>{value}</strong>
      </div>
    </div>
  );
}
