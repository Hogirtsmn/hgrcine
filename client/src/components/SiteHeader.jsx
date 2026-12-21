import React from 'react';
import {
  Clapperboard,
  Crown,
  DoorOpen,
  Heart,
  Info,
  LogOut,
  ShieldCheck,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';

// 16 ikonik film afişi (kesintisiz kayan şerit)
const MARQUEE_POSTERS = [
  {
    title: 'Başlangıç',
    year: '2010',
    rating: '8.4',
    poster: 'https://image.tmdb.org/t/p/w200/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
  },
  {
    title: 'Yıldızlararası',
    year: '2014',
    rating: '8.4',
    poster: 'https://image.tmdb.org/t/p/w200/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  },
  {
    title: 'Parazit',
    year: '2019',
    rating: '8.5',
    poster: 'https://image.tmdb.org/t/p/w200/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
  },
  {
    title: 'Kara Şövalye',
    year: '2008',
    rating: '8.5',
    poster: 'https://image.tmdb.org/t/p/w200/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  },
  {
    title: 'Dune',
    year: '2021',
    rating: '7.8',
    poster: 'https://image.tmdb.org/t/p/w200/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
  },
  {
    title: 'Ruhların Kaçışı',
    year: '2001',
    rating: '8.5',
    poster: 'https://image.tmdb.org/t/p/w200/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
  },
  {
    title: 'Aşıklar Şehri',
    year: '2016',
    rating: '7.9',
    poster: 'https://image.tmdb.org/t/p/w200/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
  },
  {
    title: 'Baba',
    year: '1972',
    rating: '8.7',
    poster: 'https://image.tmdb.org/t/p/w200/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
  },
  {
    title: 'Matrix',
    year: '1999',
    rating: '8.2',
    poster: 'https://image.tmdb.org/t/p/w200/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  },
  {
    title: 'Dövüş Kulübü',
    year: '1999',
    rating: '8.4',
    poster: 'https://image.tmdb.org/t/p/w200/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
  },
  {
    title: 'Ucuz Roman',
    year: '1994',
    rating: '8.5',
    poster: 'https://image.tmdb.org/t/p/w200/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  },
  {
    title: 'Esaretin Bedeli',
    year: '1994',
    rating: '8.7',
    poster: 'https://image.tmdb.org/t/p/w200/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
  },
  {
    title: 'Gladyatör',
    year: '2000',
    rating: '8.2',
    poster: 'https://image.tmdb.org/t/p/w200/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
  },
  {
    title: 'Oppenheimer',
    year: '2023',
    rating: '8.1',
    poster: 'https://image.tmdb.org/t/p/w200/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  },
  {
    title: 'Forrest Gump',
    year: '1994',
    rating: '8.5',
    poster: 'https://image.tmdb.org/t/p/w200/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
  },
  {
    title: 'Örümcek-Adam: Evreninde',
    year: '2018',
    rating: '8.4',
    poster: 'https://image.tmdb.org/t/p/w200/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
  },
];

const FALLBACK_MINI_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='72' viewBox='0 0 48 72'%3E%3Crect width='48' height='72' rx='6' fill='%231e1b2e'/%3E%3Ctext x='24' y='40' text-anchor='middle' fill='%23fda4af' font-size='18'%3E%F0%9F%8E%AC%3C/text%3E%3C/svg%3E";

export default function SiteHeader({
  room,
  connected,
  matchCount,
  loggedInMember,
  showRightPanel,
  onToggleRightPanel,
  onOpenMatches,
  onLeaveRoom,
  onLogoutAuth,
}) {
  const onlineCount = room ? room.users.filter((u) => u.isOnline).length : 0;
  const isAdmin = loggedInMember?.role === 'admin';

  return (
    <header className="cm-header-section z-30">
      {/* Üst Satır: Genel Başlık (H1 — HGR vurgu, Cine kontrast) ve Canlı Durum Çubuğu */}
      <div className="flex w-full flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-rose-500 to-amber-500 shadow-glow">
            <Clapperboard className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-extrabold leading-tight tracking-tight truncate">
              <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                HGR
              </span>
              <span className="text-white">Cine</span>
              <span className="hidden md:inline font-medium text-xs sm:text-sm text-slate-300 ml-2">
                — Ortak Film Keşif &amp; Eşleşme Platformu
              </span>
            </h1>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  connected
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                    : 'bg-rose-500/15 text-rose-300 border border-rose-500/25'
                }`}
              >
                {connected ? <Wifi className="h-2.5 w-2.5" /> : <WifiOff className="h-2.5 w-2.5" />}
                <span>{connected ? 'Canlı' : 'Bağlantı Yok'}</span>
              </span>
              {loggedInMember && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isAdmin
                      ? 'border border-amber-400/40 bg-gradient-to-r from-amber-500/20 to-purple-500/25 text-amber-200'
                      : 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-200'
                  }`}
                >
                  <ShieldCheck className="h-2.5 w-2.5" />
                  <span>
                    {isAdmin ? 'Yönetici (Admin)' : 'Üye'}: {loggedInMember.ad_soyad}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Sağ Aksiyonlar */}
        <div className="flex flex-wrap items-center gap-2">
          {room && (
            <>
              <div className="hidden md:flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-300">
                <span className="text-slate-400">Oda:</span>
                <span className="font-display font-bold tracking-widest text-white">
                  {room.code}
                </span>
                <span className="h-3 w-px bg-white/15" />
                <Users className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-semibold text-white">{onlineCount}</span>
              </div>

              <button
                type="button"
                onClick={onOpenMatches}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/15 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25 active:scale-95"
              >
                <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
                <span>Eşleşmeler</span>
                <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {matchCount}
                </span>
              </button>

              <button
                type="button"
                onClick={onLeaveRoom}
                title="Odadan Ayrıl"
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.05] px-2 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:bg-amber-500/15 hover:text-amber-200 active:scale-95"
              >
                <DoorOpen className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Odadan Çık</span>
              </button>
            </>
          )}

          {/* Sağ "HGRCine Hakkında" Panelini Aç/Kapat Butonu */}
          <button
            type="button"
            onClick={onToggleRightPanel}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition active:scale-95 ${
              showRightPanel
                ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
            }`}
          >
            <Info className="h-3.5 w-3.5 text-amber-300" />
            <span>Hakkında</span>
          </button>

          {loggedInMember && (
            <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/35 py-1 pl-1.5 pr-2">
              <img
                src={loggedInMember.profil_resmi}
                alt={loggedInMember.ad_soyad}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_MINI_POSTER;
                }}
                className="h-7 w-7 rounded-lg border border-white/20 bg-white/5 object-cover"
              />
              <div className="hidden sm:block leading-tight pr-0.5">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-white max-w-[120px] truncate">
                    {loggedInMember.ad_soyad}
                  </span>
                  {isAdmin ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full border border-amber-400/50 bg-gradient-to-r from-amber-500/25 to-purple-600/30 px-1.5 py-0.5 text-[9px] font-bold text-amber-200">
                      <Crown className="h-2.5 w-2.5 text-amber-300" />
                      Yönetici
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-cyan-400/35 bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-200">
                      Üye
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onLogoutAuth}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-500/40 bg-rose-500/15 px-2 py-1 text-[11px] font-semibold text-rose-200 transition hover:bg-rose-500/30 active:scale-95"
              >
                <LogOut className="h-3 w-3" />
                <span>Çıkış</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Kriter 17: Görünür Yatay Çizgi (<hr>) */}
      <hr className="cm-header-hr" />

      {/* 16 Filmlik Hızlandırılmış Kayan Afiş Şeridi */}
      <div className="cm-poster-marquee-wrap" aria-label="Kayan film afişleri">
        <div className="cm-marquee-images-track">
          {[...MARQUEE_POSTERS, ...MARQUEE_POSTERS].map((item, idx) => (
            <div key={idx} className="cm-marquee-poster-chip">
              <img
                src={item.poster}
                alt={item.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_MINI_POSTER;
                }}
              />
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-white">{item.title}</p>
                <p className="text-[10px] text-amber-300">
                  {item.year} • ★ {item.rating}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
