import { useState, useRef } from 'react';
import { useAppStore } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCFA, generateColorVariants } from '../../lib/utils';
import { ResStatus, Reservation } from '../../types';
import { Search } from 'lucide-react';

const formatWaNumber = (phone: string) => {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('225') && cleaned.length >= 12) {
    return cleaned;
  }
  if (cleaned.startsWith('00225')) {
    return cleaned.substring(2);
  }
  if (cleaned.length === 10 || cleaned.length === 8) {
    return '225' + cleaned;
  }
  return cleaned;
};

export default function TabReservations() {
  const { config, reservations, updateReservationStatus } = useAppStore();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<ResStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const pending = reservations.filter(x => x.status === 'pending').length;
  const confirmed = reservations.filter(x => x.status === 'confirmed').length;
  const occupiedPlaces = reservations.filter(x => x.status !== 'rejected').reduce((s, x) => s + x.places, 0);
  const totalCash = reservations.filter(x => x.status === 'confirmed').reduce((s, x) => s + x.amount, 0);

  const filteredReservations = reservations
    .filter(r => filter === 'all' || r.status === filter)
    .filter(r => 
      !searchQuery || 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
      r.phone.includes(searchQuery)
    )
    .reverse();

  const handleValidate = (res: Reservation) => {
    updateReservationStatus(res.id, 'confirmed');
    showToast('✅ Réservation confirmée !');
    generateReceipt(res);
  };

  const handleReject = (id: string) => {
    updateReservationStatus(id, 'rejected');
    showToast('❌ Réservation rejetée');
  };

  const notifyWa = (r: Reservation) => {
    const prenom = r.name.split(' ')[0];
    let msg = '';
    
    if (r.status === 'confirmed') {
      msg = `Bonjour ${prenom} ! 🎉\n\nVotre réservation est confirmée !\n\n📌 Référence : ${r.id}\n🎟 Événement : ${config.title}\n📅 ${config.date} — ${config.time}\n📍 ${config.lieu}\n🎫 ${r.places} place${r.places > 1 ? 's' : ''}\n💵 ${formatCFA(r.amount)}\n\nNous vous attendons ! À bientôt 🙌`;
    } else if (r.status === 'rejected') {
      msg = `Bonjour ${prenom},\n\nNous n'avons pas pu confirmer votre réservation ${r.id}. Contactez-nous pour plus d'infos.`;
    } else {
      msg = `Bonjour ${prenom},\n\nNous avons reçu votre réservation ${r.id} pour ${config.title}.\nMerci d'envoyer votre preuve de paiement de ${formatCFA(r.amount)} pour finaliser.`;
    }
    
    window.open(`https://wa.me/${formatWaNumber(r.phone)}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  const generateReceipt = (res: Reservation) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const W = 620, H = 420;
    canvas.width = W;
    canvas.height = H;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const col = config.color || '#B8862A';
    const { pale } = generateColorVariants(col);
    
    // Background
    ctx.fillStyle = '#FDFAF5';
    ctx.fillRect(0, 0, W, H);
    
    // Header
    ctx.fillStyle = col;
    ctx.fillRect(0, 0, W, 96);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(0, 0, W, 48);
    
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 26px serif';
    ctx.fillText('REÇU DE CONFIRMATION', W / 2, 36);
    ctx.font = '500 15px sans-serif';
    ctx.fillText(config.title, W / 2, 60);
    ctx.font = '13px sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText('✅  RÉSERVATION CONFIRMÉE', W / 2, 82);
    
    // Ref box
    ctx.fillStyle = pale;
    roundRect(ctx, 24, 112, W - 48, 52, 8);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.5;
    roundRect(ctx, 24, 112, W - 48, 52, 8);
    ctx.stroke();
    
    ctx.fillStyle = col;
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(res.id, W / 2, 146);
    
    // Rows
    const rows = [
      ['👤 Nom', res.name],
      ['📅 Date', `${config.date} — ${config.time}`],
      ['📍 Lieu', config.lieu],
      [`🎫 Places`, `${res.places} place${res.places > 1 ? 's' : ''}`],
      ['💵 Montant', formatCFA(res.amount)],
      ['🗓 Réservé le', new Date(res.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })]
    ];
    
    ctx.textAlign = 'left';
    let y = 185;
    rows.forEach(([label, val]) => {
      ctx.fillStyle = '#999';
      ctx.font = '12px sans-serif';
      ctx.fillText(label, 40, y);
      ctx.fillStyle = '#1a1a1a';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(val, 210, y);
      ctx.strokeStyle = '#e8e0d5';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(40, y + 7);
      ctx.lineTo(W - 40, y + 7);
      ctx.stroke();
      y += 28;
    });
    
    // Footer
    ctx.fillStyle = col;
    ctx.fillRect(0, H - 40, W, 40);
    ctx.fillStyle = '#fff';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Ce reçu est généré automatiquement — Conservez-le précieusement', W / 2, H - 14);
    
    // Download and notify
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `Recu-${res.id}.png`;
    link.href = dataUrl;
    link.click();
    
    setTimeout(() => {
      const msg = `Bonjour ${res.name.split(' ')[0]} ! 🎉\n\nVotre réservation est confirmée !\n\n📌 Référence : ${res.id}\n🎟 ${config.title}\n📅 ${config.date} — ${config.time}\n📍 ${config.lieu}\n🎫 ${res.places} place${res.places > 1 ? 's' : ''}\n💵 ${formatCFA(res.amount)}\n\nMerci ! Le reçu vous est joint 📎`;
      window.open(`https://wa.me/${formatWaNumber(res.phone)}?text=${encodeURIComponent(msg)}`, '_blank');
    }, 800);
  };

  return (
    <>
      <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-7 max-md:grid-cols-2">
        <StatCard value={reservations.length.toString()} label="Total réservations" />
        <StatCard value={pending.toString()} label="En attente" />
        <StatCard value={confirmed.toString()} label="Confirmées" />
        <StatCard value={`${occupiedPlaces}/${config.capacity}`} label="Places occupées" />
        <StatCard value={formatCFA(totalCash)} label="FCFA encaissés" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div className="flex gap-2 flex-wrap">
          <FilterBtn active={filter === 'all'} onClick={() => setFilter('all')}>Toutes</FilterBtn>
          <FilterBtn active={filter === 'pending'} onClick={() => setFilter('pending')}>⏳ En attente</FilterBtn>
          <FilterBtn active={filter === 'confirmed'} onClick={() => setFilter('confirmed')}>✅ Confirmées</FilterBtn>
          <FilterBtn active={filter === 'rejected'} onClick={() => setFilter('rejected')}>❌ Rejetées</FilterBtn>
        </div>
        
        <div className="relative w-full md:w-64">
           <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-light)]" />
           <input 
             type="text" 
             placeholder="Rechercher (Nom, Réf, Tél)..."
             value={searchQuery}
             onChange={e => setSearchQuery(e.target.value)}
             className="w-full pl-9 pr-4 py-2 text-[13px] border-[1.5px] border-[var(--color-border-main)] rounded-full outline-none focus:border-[var(--color-gold)] bg-white text-[var(--color-text-main)] transition-colors font-sans"
           />
        </div>
      </div>

      <div className="bg-white border border-[var(--color-border-main)] rounded-xl overflow-x-auto">
        {filteredReservations.length === 0 ? (
          <div className="text-center py-16 px-5 text-[var(--color-text-light)]">
            <div className="text-[48px] mb-4">📭</div>
            <p>Aucune réservation pour le moment</p>
          </div>
        ) : (
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                <Th>Référence</Th><Th>Nom</Th><Th>Téléphone</Th><Th>Places</Th>
                {config.hasTshirt && <Th>Tee-shirt</Th>}
                <Th>Montant</Th><Th>Date</Th><Th>Statut</Th><Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filteredReservations.map(r => (
                <tr key={r.id} className="hover:bg-[var(--color-bg-primary)] group">
                  <Td><strong className="text-[var(--color-gold)]">{r.id}</strong></Td>
                  <Td>{r.name}</Td>
                  <Td>{r.phone}</Td>
                  <Td>{r.places}</Td>
                  {config.hasTshirt && <Td>{r.tshirtSize || '-'}</Td>}
                  <Td>{formatCFA(r.amount)}</Td>
                  <Td>{new Date(r.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</Td>
                  <Td>
                    <StatusBadge status={r.status} />
                  </Td>
                  <Td>
                    <div className="flex gap-1.5">
                      {r.status !== 'confirmed' && (
                        <button onClick={() => handleValidate(r)} className="px-2.5 py-1.5 rounded-md text-xs font-semibold border-none cursor-pointer font-sans transition-opacity hover:opacity-75 bg-[#dcfce7] text-[#15803d]">
                          ✓ Valider
                        </button>
                      )}
                      {r.status !== 'rejected' && (
                        <button onClick={() => handleReject(r.id)} className="px-2.5 py-1.5 rounded-md text-xs font-semibold border-none cursor-pointer font-sans transition-opacity hover:opacity-75 bg-[#fee2e2] text-[#dc2626]">
                          ✕ Rejeter
                        </button>
                      )}
                      <button onClick={() => notifyWa(r)} className="px-2.5 py-1.5 rounded-md text-xs font-semibold border-none cursor-pointer font-sans transition-opacity hover:opacity-75 bg-[#d1fae5] text-[#065f46]">
                        💬 WA
                      </button>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-white border border-[var(--color-border-main)] rounded-xl p-5 text-center">
      <div className="font-serif text-3xl font-bold text-[var(--color-gold)] leading-none" style={{ fontSize: value.length > 5 ? '18px' : '36px' }}>
        {value}
      </div>
      <div className="text-xs text-[var(--color-text-light)] mt-1.5 font-medium">
        {label}
      </div>
    </div>
  );
}

function FilterBtn({ active, onClick, children }: { active: boolean, onClick: () => void, children: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-[13px] font-medium border-[1.5px] cursor-pointer font-sans transition-colors ${
        active 
          ? 'bg-[var(--color-gold)] border-[var(--color-gold)] text-white' 
          : 'bg-white border-[var(--color-border-main)] text-[var(--color-text-light)] hover:bg-[#f9f9f9]'
      }`}
    >
      {children}
    </button>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="bg-[var(--color-bg-secondary)] p-3 px-4 text-left font-semibold text-[var(--color-text-light)] text-xs uppercase tracking-[0.5px] whitespace-nowrap">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="p-3.5 px-4 border-t border-[var(--color-border-main)] whitespace-nowrap">{children}</td>;
}

function StatusBadge({ status }: { status: ResStatus }) {
  if (status === 'pending') return <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-[#fef9c3] text-[#854d0e]">⏳ En attente</span>;
  if (status === 'confirmed') return <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-[#dcfce7] text-[#15803d]">✅ Confirmée</span>;
  return <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-[#fee2e2] text-[#dc2626]">❌ Rejetée</span>;
}
