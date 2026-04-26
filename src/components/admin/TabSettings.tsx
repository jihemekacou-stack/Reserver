import { useState, useEffect } from 'react';
import { useAppStore } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { EventConfig } from '../../types';
import { applyThemeColor, generateColorVariants } from '../../lib/utils';
import { Camera, Image as ImageIcon, X } from 'lucide-react';

const SWATCHES = [
  { n: 'Or', c: '#B8862A' }, { n: 'Violet', c: '#7C3AED' }, { n: 'Rouge', c: '#DC2626' },
  { n: 'Bleu', c: '#2563EB' }, { n: 'Émeraude', c: '#059669' }, { n: 'Rose', c: '#DB2777' },
  { n: 'Ambre', c: '#D97706' }, { n: 'Indigo', c: '#4338CA' }, { n: 'Ardoise', c: '#475569' },
  { n: 'Bronze', c: '#92400E' }
];

export default function TabSettings() {
  const { config, updateConfig } = useAppStore();
  const { showToast } = useToast();

  const [formData, setFormData] = useState<EventConfig>(config);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);

  useEffect(() => {
    setFormData(config);
  }, [config]);

  const handleChange = (field: keyof EventConfig, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleColorChange = (color: string) => {
    handleChange('color', color);
    applyThemeColor(color);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'affiche' | 'logo') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const limit = field === 'affiche' ? 5 : 2;
    if (file.size > limit * 1024 * 1024) {
      showToast(`⚠️ Fichier trop lourd (max ${limit} Mo)`);
      return;
    }

    const reader = new FileReader();
    reader.onload = ev => {
      if (ev.target?.result) {
        handleChange(field, ev.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const saveSettings = async () => {
    try {
      await updateConfig(formData);
      setShowSaveConfirm(true);
      setTimeout(() => setShowSaveConfirm(false), 3000);
      showToast('💾 Paramètres enregistrés !');
    } catch (err: any) {
      showToast(`❌ Erreur: ${err.message}`);
    }
  };

  const { light } = generateColorVariants(formData.color);
  const bgGradient = `linear-gradient(90deg, ${formData.color}, ${light})`;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SettingCard title="📋 Informations générales">
          <InputGroup label="Titre de l'événement">
            <input type="text" className="form-input" value={formData.title} onChange={e => handleChange('title', e.target.value)} />
          </InputGroup>
          <InputGroup label="Prix / place (FCFA)">
            <input type="number" min="0" className="form-input" value={formData.price} onChange={e => handleChange('price', parseInt(e.target.value) || 0)} />
          </InputGroup>
          <InputGroup label="Capacité totale">
            <input type="number" min="1" className="form-input" value={formData.capacity} onChange={e => handleChange('capacity', parseInt(e.target.value) || 1)} />
          </InputGroup>
        </SettingCard>
        
        <SettingCard title="📅 Date et Lieu">
          <InputGroup label="Date" hint="(texte libre)">
            <input type="text" className="form-input" placeholder="Ex: Samedi 10 Mai 2025" value={formData.date} onChange={e => handleChange('date', e.target.value)} />
          </InputGroup>
          <InputGroup label="Date/heure du compte à rebours">
            <input type="datetime-local" className="form-input" value={formData.eventDt} onChange={e => handleChange('eventDt', e.target.value)} />
          </InputGroup>
          <InputGroup label="Heure">
            <input type="text" className="form-input" placeholder="Ex: À partir de 21h00" value={formData.time} onChange={e => handleChange('time', e.target.value)} />
          </InputGroup>
          <InputGroup label="Lieu & adresse">
            <input type="text" className="form-input" value={formData.lieu} onChange={e => handleChange('lieu', e.target.value)} />
          </InputGroup>
          <div className="mt-5 flex items-center gap-3">
            <input 
              type="checkbox" 
              id="hasTshirt"
              checked={formData.hasTshirt || false}
              onChange={e => handleChange('hasTshirt', e.target.checked)}
              className="w-4 h-4 cursor-pointer accent-[var(--color-gold)]"
            />
            <label htmlFor="hasTshirt" className="text-[13px] font-semibold text-[var(--color-text-main)] cursor-pointer">
              Activer l'option Tee-shirt dans le formulaire
            </label>
          </div>
        </SettingCard>

        <SettingCard title="📝 Description" full>
          <textarea className="form-input" rows={4} value={formData.desc} onChange={e => handleChange('desc', e.target.value)} />
        </SettingCard>

        <SettingCard title="🖼 Affiche de l'événement">
          {!formData.affiche ? (
            <UploadZone id="afficheInput" icon={<Camera size={36} />} hint="Image uniquement · Max 5 Mo" onChange={e => handleUpload(e, 'affiche')} />
          ) : (
            <div className="mt-3 text-center">
              <div className="relative inline-block">
                <img src={formData.affiche} alt="affiche" className="max-h-[160px] rounded-lg block" />
                <button onClick={() => handleChange('affiche', '')} className="absolute -top-2 -right-2 w-6 h-6 bg-[#dc2626] text-white border-none rounded-full cursor-pointer text-sm flex items-center justify-center p-0 hover:bg-[#b91c1c]"><X size={14} /></button>
              </div>
            </div>
          )}
        </SettingCard>

        <SettingCard title="🏷 Logo du site">
          {!formData.logo ? (
            <UploadZone id="logoInput" icon={<ImageIcon size={36} />} hint="PNG transparent · Max 2 Mo" onChange={e => handleUpload(e, 'logo')} />
          ) : (
            <div className="mt-3 text-center">
              <div className="relative inline-block">
                <img src={formData.logo} alt="logo" className="max-h-[80px] rounded-lg block" />
                <button onClick={() => handleChange('logo', '')} className="absolute -top-2 -right-2 w-6 h-6 bg-[#dc2626] text-white border-none rounded-full cursor-pointer text-sm flex items-center justify-center p-0 hover:bg-[#b91c1c]"><X size={14} /></button>
              </div>
            </div>
          )}
          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-main)] rounded-lg p-3 px-4 mt-3 flex items-center gap-2.5 text-xs text-[var(--color-text-light)]">
            Aperçu nav : 
            <div>
              {formData.logo ? (
                <img src={formData.logo} className="h-8 object-contain" alt="Nav Preview" />
              ) : (
                <span className="font-serif text-[22px] font-bold text-[var(--color-gold)] tracking-[0.5px]">{formData.title || "ÉvénementCI"}</span>
              )}
            </div>
          </div>
        </SettingCard>

        <SettingCard title="🎨 Couleur principale" full>
          <div className="flex flex-wrap gap-2.5 mb-4">
            {SWATCHES.map(s => (
              <div 
                key={s.c} 
                className={`w-9 h-9 rounded-full cursor-pointer border-[3px] border-transparent transition-transform hover:scale-110 ${formData.color === s.c ? 'border-[#1a1a1a] shadow-[inset_0_0_0_1px_#fff]' : ''}`} 
                style={{ background: s.c }} 
                title={s.n}
                onClick={() => handleColorChange(s.c)}
              />
            ))}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <label className="text-[13px] font-semibold text-[var(--color-text-main)] uppercase tracking-[0.5px] m-0">Couleur libre :</label>
            <input 
              type="color" 
              value={formData.color} 
              onChange={e => handleColorChange(e.target.value)}
              className="w-12 h-9 border-none rounded-lg cursor-pointer bg-transparent p-0"
            />
          </div>
          <div className="h-10 rounded-lg mt-3 transition-colors duration-200" style={{ background: bgGradient }}></div>
        </SettingCard>
      </div>

      <div className="sticky bottom-0 bg-white border-t border-[var(--color-border-main)] p-4 px-6 flex items-center justify-between gap-4 mt-6 z-50 rounded-b-xl max-md:flex-col-reverse max-md:justify-center">
        <span className={`text-sm text-[#15803d] font-medium transition-opacity duration-300 ${showSaveConfirm ? 'opacity-100' : 'opacity-0'}`}>
          ✅ Modifications enregistrées !
        </span>
        <button 
          className="bg-[var(--color-gold)] text-white border-none p-3 px-7 rounded-xl font-sans text-[15px] font-semibold cursor-pointer transition-colors hover:bg-[var(--color-gold-light)] max-md:w-full"
          onClick={saveSettings}
        >
          💾 Enregistrer les modifications
        </button>
      </div>
    </>
  );
}

function SettingCard({ title, children, full }: { title: string, children: React.ReactNode, full?: boolean }) {
  return (
    <div className={`bg-white border border-[var(--color-border-main)] rounded-xl p-6 ${full ? 'col-span-1 md:col-span-2' : ''}`}>
      <div className="font-serif text-lg font-semibold mb-5 pb-3 border-b border-[var(--color-border-main)] text-[var(--color-gold)]">
        {title}
      </div>
      {children}
    </div>
  );
}

function InputGroup({ label, hint, children }: { label: string, hint?: string, children: React.ReactNode }) {
  return (
    <div className="mb-5 last:mb-0">
      <label className="block text-[13px] font-semibold text-[var(--color-text-main)] mb-2 uppercase tracking-[0.5px]">
        {label} {hint && <span className="text-[var(--color-text-light)] font-normal normal-case tracking-normal">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function UploadZone({ id, icon, hint, onChange }: { id: string, icon: React.ReactNode, hint: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div 
      className="border-2 border-dashed border-[var(--color-border-main)] rounded-xl p-8 text-center cursor-pointer transition-colors hover:border-[var(--color-gold)] hover:bg-[var(--color-gold-pale)]"
      onClick={() => document.getElementById(id)?.click()}
    >
      <input type="file" id={id} accept="image/*" className="hidden" onChange={onChange} />
      <div className="text-[var(--color-text-light)] flex justify-center mb-2">{icon}</div>
      <p className="text-sm text-[var(--color-text-light)] m-0">
        Cliquez pour uploader<br />
        <small>{hint}</small>
      </p>
    </div>
  );
}
