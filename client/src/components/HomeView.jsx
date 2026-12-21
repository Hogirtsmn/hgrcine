import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Film,
  Flame,
  KeyRound,
  PlusCircle,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { GENRES } from '../constants/genres';

export default function HomeView({
  onCreateRoom,
  onJoinRoom,
  loading,
  error,
  onClearError,
  preselectedGenreId = 'all',
  defaultUsername = '',
}) {
  const [mode, setMode] = useState('create'); // 'create' | 'join'
  const [username, setUsername] = useState(defaultUsername);
  const [selectedGenre, setSelectedGenre] = useState(preselectedGenreId || 'all');
  const [roomCode, setRoomCode] = useState('');

  useEffect(() => {
    if (preselectedGenreId && preselectedGenreId !== 'all') {
      setSelectedGenre(preselectedGenreId);
      setMode('create');
    }
  }, [preselectedGenreId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'create') {
      onCreateRoom({ username, genreId: selectedGenre });
    } else {
      onJoinRoom({ username, roomCode });
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-stretch justify-start gap-5">
      <div className="flex w-full flex-col gap-6">
        {/* Üst tanıtım alanı */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold text-rose-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ne izlesek tartışmasına son</span>
          </div>

          <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl">
            Filmleri kaydır,{' '}
            <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              ortak zevkini
            </span>{' '}
            anında yakala.
          </h2>

          <p className="text-sm leading-relaxed text-slate-300/90">
            Bir oda oluştur, 6 haneli kodu arkadaşlarınla paylaş ve popüler filmleri aynı anda
            kaydırmaya başla. Herkes aynı filmi sağa kaydırdığında{' '}
            <span className="font-semibold text-white">HGRCine</span> anında eşleşmeyi duyurur!
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {[
              {
                icon: Users,
                title: 'Canlı Oda',
                desc: '6 haneli kodla saniyeler içinde toplan',
              },
              {
                icon: Flame,
                title: 'Akıcı Kaydırma',
                desc: 'Sağa beğen, sola geç, tıkla özeti oku',
              },
              {
                icon: Film,
                title: 'Anında Eşleşme',
                desc: 'Ortak beğeniler PostgreSQL’de saklanır',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-panel flex-1 min-w-[165px] rounded-2xl p-3 text-left transition hover:border-white/20"
              >
                <item.icon className="mb-1.5 h-4 w-4 text-rose-400" />
                <p className="font-display text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-0.5 text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Oda oluştur / katıl form kartı */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="w-full"
        >
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-rose-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-48 w-48 rounded-full bg-amber-500/15 blur-3xl" />

            {/* Sekme seçici */}
            <div className="relative z-10 mb-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-black/30 p-1.5">
              <button
                type="button"
                onClick={() => {
                  setMode('create');
                  onClearError?.();
                }}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                  mode === 'create'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-glow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <PlusCircle className="h-4 w-4" />
                <span>Yeni Oda Oluştur</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('join');
                  onClearError?.();
                }}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                  mode === 'join'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-glow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <KeyRound className="h-4 w-4" />
                <span>Odaya Katıl</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
              {/* Kullanıcı Adı */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Kullanıcı Adın
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      onClearError?.();
                    }}
                    maxLength={24}
                    placeholder="Örn. Deniz, Mert, Ece..."
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-rose-500/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-rose-500/20"
                    required
                  />
                </div>
              </div>

              {mode === 'create' ? (
                /* Film Türü Seçimi */
                <div>
                  <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Film Türü Filtresi
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {GENRES.map((genre) => {
                      const active = selectedGenre === genre.id;
                      return (
                        <button
                          key={genre.id}
                          type="button"
                          onClick={() => setSelectedGenre(genre.id)}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                            active
                              ? 'border-rose-400/70 bg-rose-500/20 text-white shadow-sm'
                              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="text-sm">{genre.emoji}</span>
                          <span className="truncate">{genre.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Oda Kodu Girişi */
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    6 Haneli Oda Kodu
                  </label>
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => {
                      setRoomCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6));
                      onClearError?.();
                    }}
                    placeholder="Örn. K7M4P9"
                    maxLength={6}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 px-4 text-center font-display text-2xl font-bold tracking-[0.35em] text-white placeholder:text-base placeholder:font-normal placeholder:tracking-normal placeholder-slate-500 outline-none transition focus:border-rose-500/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-rose-500/20"
                    required
                  />
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs font-medium text-rose-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>
                  {loading
                    ? 'Bağlanıyor...'
                    : mode === 'create'
                    ? 'Odayı Oluştur ve Lobiye Geç'
                    : 'Odaya Katıl'}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
