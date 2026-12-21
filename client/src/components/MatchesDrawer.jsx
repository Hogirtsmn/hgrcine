import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, ChevronUp, Heart, Star, X } from 'lucide-react';
import MoviePoster from './MoviePoster';

function formatMatchTime(dateStr) {
  if (!dateStr) return '';
  try {
    const normalized = dateStr.includes('T') ? dateStr : `${dateStr.replace(' ', 'T')}Z`;
    return new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(normalized));
  } catch {
    return '';
  }
}

export default function MatchesDrawer({ open, onClose, matches, roomCode }) {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-[#0d0d17]/95 shadow-2xl backdrop-blur-2xl"
          >
            {/* Üst Başlık */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
                  <h2 className="font-display text-lg font-bold text-white">
                    Eşleşen Filmler
                  </h2>
                  <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-bold text-rose-300">
                    {matches.length}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Oda {roomCode} • PostgreSQL veritabanında kalıcı olarak saklanır
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Eşleşme Listesi */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {matches.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    <Heart className="h-6 w-6 text-slate-500" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-white">
                    Henüz eşleşme yok
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Odadaki herkes aynı filmi sağa kaydırdığında eşleşen filmler burada listelenir.
                  </p>
                </div>
              ) : (
                matches.map((entry) => {
                  const movie = entry.movie;
                  const isExpanded = expandedId === entry.movieId;

                  return (
                    <div
                      key={entry.movieId}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-rose-500/35"
                    >
                      <div className="flex gap-3.5">
                        <div className="h-24 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
                          <MoviePoster movie={movie} />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <h3 className="truncate font-display text-base font-bold text-white">
                              {movie.title}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {movie.releaseYear}
                              </span>
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                {movie.rating > 0 ? movie.rating.toFixed(1) : '—'}
                              </span>
                              {entry.matchedAt && (
                                <span className="text-[11px] text-slate-500">
                                  • {formatMatchTime(entry.matchedAt)}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1">
                              {(movie.genres || []).slice(0, 2).map((g) => (
                                <span
                                  key={g}
                                  className="rounded-md bg-white/[0.07] px-2 py-0.5 text-[10px] font-medium text-slate-300"
                                >
                                  {g}
                                </span>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId(isExpanded ? null : entry.movieId)
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300 hover:text-rose-200"
                            >
                              <span>Özet</span>
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-300">
                              {movie.overview}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
