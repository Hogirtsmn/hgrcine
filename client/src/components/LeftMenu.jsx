import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clapperboard,
  Database,
  Film,
  KeyRound,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';

const NAV_ITEMS = [
  {
    id: 'swipe',
    emoji: '🎬',
    label: 'Kaydır & Eşleş',
    sub: 'Canlı Oda & Kartlar',
    icon: Film,
  },
  {
    id: 'quiz',
    emoji: '🎯',
    label: 'Film Türü Testi',
    sub: 'Sana Uygun Türü Bul',
    icon: Target,
  },
  {
    id: 'discover',
    emoji: '🎞️',
    label: 'Fragman & Keşif',
    sub: 'Fragmanlar & Tür Haritası',
    icon: Clapperboard,
  },
  {
    id: 'database',
    emoji: '🗄️',
    label: 'Veritabanı & İstatistik',
    sub: 'Canlı İstatistik & Tablolar',
    icon: Database,
  },
  {
    id: 'forms',
    emoji: '🔐',
    label: 'Üyelik & Formlar',
    sub: 'Profil & Kayıtlar',
    icon: KeyRound,
  },
];

export default function LeftMenu({ activePage, onSelectPage, room }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    onSelectPage(id);
    setMobileOpen(false);
  };

  return (
    <aside className="cm-left-menu">
      <div className="glass-card rounded-2xl p-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-rose-400" />
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-slate-300">
              Gezinme Menüsü
            </span>
          </div>

          {/* Küçük ekranlarda menüyü katla/aç */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] font-semibold text-slate-200 lg:hidden"
          >
            <span>{mobileOpen ? 'Gizle' : 'Menü'}</span>
            {mobileOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <nav
          className={`${mobileOpen ? 'flex' : 'hidden'} lg:flex mt-2.5 flex-col gap-1.5`}
          aria-label="Ana sol menü"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition ${
                  isActive
                    ? 'border-rose-400/70 bg-gradient-to-r from-rose-500/25 to-amber-500/15 text-white shadow-glow'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 text-rose-300 shrink-0" />
                    <span className="truncate font-display text-[13px] font-bold">
                      {item.label}
                    </span>
                  </div>
                  <p className="truncate text-[10px] text-slate-400">{item.sub}</p>
                </div>
              </button>
            );
          })}
        </nav>

        {room && (
          <div className="mt-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2 text-xs">
            <div className="flex items-center justify-between text-emerald-200 font-semibold">
              <span className="inline-flex items-center gap-1 text-[11px]">
                <Users className="h-3.5 w-3.5" />
                Aktif Oda
              </span>
              <span className="font-display tracking-widest text-xs">{room.code}</span>
            </div>
            <p className="mt-0.5 text-[10px] text-emerald-100/80">
              {room.status === 'lobby' ? 'Lobide bekleniyor' : 'Kaydırma devam ediyor'}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
