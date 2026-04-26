import { createContext, useContext, useEffect, useState } from 'react';
import { EventConfig, Reservation } from '../types';
import { applyThemeColor } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface AppState {
  config: EventConfig;
  reservations: Reservation[];
  updateConfig: (newConfig: Partial<EventConfig>) => void;
  addReservation: (res: Reservation) => void;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  isLoading: boolean;
}

const DEFAULT_CONFIG: EventConfig = {
  title: 'Nuit Prestige Abidjan 2025',
  date: 'Samedi 10 Mai 2025',
  time: 'À partir de 21h00',
  lieu: 'Sofitel Abidjan, Plateau',
  desc: "Une soirée d'exception dans le cadre prestigieux du Sofitel Abidjan. Musique live, gastronomie raffinée et ambiance de luxe vous attendent.",
  price: 2000,
  capacity: 80,
  affiche: '',
  logo: '',
  color: '#B8862A',
  eventDt: '',
  hasTshirt: false
};

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<EventConfig>(DEFAULT_CONFIG);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!supabase) {
        console.warn("Supabase credentials missing. Utilizing default config.");
        setIsLoading(false);
        return;
      }
      
      try {
        const { data: configData, error: configError } = await supabase
          .from('event_config')
          .select('*')
          .eq('id', 1)
          .single();
          
        if (configError && configError.code !== 'PGRST116') {
          console.error("Error loading config:", configError);
        } else if (configData) {
          setConfig({
            title: configData.title || DEFAULT_CONFIG.title,
            date: configData.date || DEFAULT_CONFIG.date,
            time: configData.time || DEFAULT_CONFIG.time,
            lieu: configData.lieu || DEFAULT_CONFIG.lieu,
            desc: configData.desc || DEFAULT_CONFIG.desc,
            price: configData.price || DEFAULT_CONFIG.price,
            capacity: configData.capacity || DEFAULT_CONFIG.capacity,
            affiche: configData.affiche || DEFAULT_CONFIG.affiche,
            logo: configData.logo || DEFAULT_CONFIG.logo,
            color: configData.color || DEFAULT_CONFIG.color,
            eventDt: configData.event_dt || DEFAULT_CONFIG.eventDt,
            hasTshirt: configData.has_tshirt || false,
          });
        }
        
        const { data: resData, error: resError } = await supabase
          .from('reservations')
          .select('*')
          .order('created_at', { ascending: true });
          
        if (resError) {
          console.error("Error loading reservations:", resError);
        } else if (resData) {
          setReservations(resData.map(r => ({
            id: r.id,
            name: r.name,
            phone: r.phone,
            email: r.email,
            places: r.places,
            amount: r.amount,
            status: r.status,
            createdAt: r.created_at,
            tshirtSize: r.tshirt_size
          })));
        }
      } catch (err) {
        console.error("Load data error:", err);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadData();
    
    if (supabase) {
      const configSub = supabase.channel('config_channel')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'event_config' }, payload => {
          if (payload.new) {
            const nd = payload.new as any;
            setConfig({
                title: nd.title, date: nd.date, time: nd.time, lieu: nd.lieu,
                desc: nd.desc, price: nd.price, capacity: nd.capacity,
                affiche: nd.affiche, logo: nd.logo, color: nd.color, eventDt: nd.event_dt, hasTshirt: nd.has_tshirt
            });
          }
        }).subscribe();
        
      const resSub = supabase.channel('reservations_channel')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, payload => {
          if (payload.eventType === 'INSERT') {
             const r = payload.new as any;
             setReservations(prev => [...prev.filter(pr => pr.id !== r.id), {
               id: r.id, name: r.name, phone: r.phone, email: r.email,
               places: r.places, amount: r.amount, status: r.status, createdAt: r.created_at, tshirtSize: r.tshirt_size
             }]);
          } else if (payload.eventType === 'UPDATE') {
             const r = payload.new as any;
             setReservations(prev => prev.map(pr => pr.id === r.id ? { ...pr, status: r.status } : pr));
          }
        }).subscribe();
        
      return () => {
        supabase.removeChannel(configSub);
        supabase.removeChannel(resSub);
      }
    }
  }, []);

  useEffect(() => {
    applyThemeColor(config.color);
  }, [config.color]);

  const updateConfig = async (newConfig: Partial<EventConfig>) => {
    const updated = { ...config, ...newConfig };
    
    if (supabase) {
      const payload = {
        title: updated.title,
        date: updated.date,
        time: updated.time,
        lieu: updated.lieu,
        desc: updated.desc,
        price: updated.price,
        capacity: updated.capacity,
        affiche: updated.affiche,
        logo: updated.logo,
        color: updated.color,
        event_dt: updated.eventDt,
        has_tshirt: updated.hasTshirt
      };
      
      const { error } = await supabase.from('event_config').upsert({ id: 1, ...payload });
      if (error) {
        console.error("Error updating config:", error);
        throw new Error(error.message);
      }
    } else {
      console.warn("Supabase is missing. Local change only.");
      throw new Error("Supabase n'est pas configuré. Veuillez définir les variables d'environnement.");
    }
    
    setConfig(updated); // Update UI only if DB was successful
  };

  const addReservation = async (res: Reservation) => {
    setReservations(prev => [...prev.filter(r => r.id !== res.id), res]); // Optimistic
    
    if (supabase) {
      const payload = {
        id: res.id,
        name: res.name,
        phone: res.phone,
        email: res.email,
        places: res.places,
        amount: res.amount,
        status: res.status,
        created_at: res.createdAt,
        tshirt_size: res.tshirtSize
      };
      const { error } = await supabase.from('reservations').insert([payload]);
      if (error) console.error("Error inserting reservation:", error);
    }
  };

  const updateReservationStatus = async (id: string, status: Reservation['status']) => {
    setReservations(prev => prev.map(r => (r.id === id ? { ...r, status } : r))); // Optimistic
    
    if (supabase) {
      const { error } = await supabase.from('reservations').update({ status }).eq('id', id);
      if (error) console.error("Error updating reservation:", error);
    }
  };

  return (
    <AppContext.Provider value={{ config, reservations, updateConfig, addReservation, updateReservationStatus, isLoading }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
}
