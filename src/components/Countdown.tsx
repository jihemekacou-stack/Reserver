import { useEffect, useState } from 'react';
import { useAppStore } from '../context/AppContext';
import { motion } from 'motion/react';

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export default function Countdown() {
  const { config } = useAppStore();
  
  const [timeLeft, setTimeLeft] = useState({ j: '00', h: '00', m: '00', s: '00' });
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    if (!config.eventDt) return;
    
    const target = new Date(config.eventDt).getTime();
    
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setHasEnded(true);
        return;
      }
      setHasEnded(false);
      
      const j = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      
      setTimeLeft({ j: pad(j), h: pad(h), m: pad(m), s: pad(s) });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [config.eventDt]);

  if (!config.eventDt) return null;

  return (
    <div className="bg-[var(--color-gold)] p-9 px-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="font-serif text-lg text-white/85 mb-5 tracking-[0.5px]"
      >
        ⏳ L'événement commence dans…
      </motion.div>
      
      {hasEnded ? (
        <div className="font-serif text-2xl text-white italic">
          🎊 L'événement a commencé !
        </div>
      ) : (
        <div className="flex justify-center gap-3 flex-wrap">
          <CDBlock value={timeLeft.j} label="Jours" delay={0.1} />
          <CDSeparator delay={0.1} />
          <CDBlock value={timeLeft.h} label="Heures" delay={0.2} />
          <CDSeparator delay={0.2} />
          <CDBlock value={timeLeft.m} label="Minutes" delay={0.3} />
          <CDSeparator delay={0.3} />
          <CDBlock value={timeLeft.s} label="Secondes" delay={0.4} />
        </div>
      )}
    </div>
  );
}

function CDBlock({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="bg-white/15 border border-white/25 backdrop-blur-md rounded-xl py-4 px-5 min-w-[80px] text-center max-md:min-w-[64px] max-md:p-3"
    >
      <span className="font-serif text-[42px] max-md:text-[32px] font-bold text-white leading-none block">
        {value}
      </span>
      <span className="text-[11px] text-white/75 font-semibold uppercase tracking-[1px] mt-1 block">
        {label}
      </span>
    </motion.div>
  );
}

function CDSeparator({ delay }: { delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="text-4xl text-white/50 font-light leading-none self-center -mt-2"
    >
      :
    </motion.div>
  );
}
