import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ListVideo, Play, Sparkles, Star } from 'lucide-react';
import MoviePoster from './MoviePoster';

export default function MatchModal({ matchEvent, onContinue, onViewMatches }) {
  return (
    <AnimatePresence>
      {matchEvent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-rose-500/40 bg-[#121220] p-6 text-center shadow-[0_0_80px_-15px_rgba(244,63,94,0.65)]"
          >
            {/* Parlama efektleri */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-rose-500/35 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-44 w-44 rounded-full bg-amber-500/25 blur-3xl" />

            <div className="relative z-10">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-rose-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>Herkes Beğendi!</span>
              </div>

              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-pink-300 to-amber-300 bg-clip-text text-transparent">
                EŞLEŞME!
              </h2>

              <p className="mt-1 text-sm text-slate-300">
                Odadaki herkes bu filmi izlemek istiyor
              </p>

              {/* Film Afişi ve Bilgisi */}
              <div className="mx-auto mt-5 w-44 overflow-hidden rounded-2xl border-2 border-white/20 shadow-2xl aspect-[2/3]">
                <MoviePoster movie={matchEvent.movie} />
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {matchEvent.movie.title}
              </h3>

              <div className="mt-1.5 flex items-center justify-center gap-3 text-xs text-slate-300">
                <span>{matchEvent.movie.releaseYear}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {matchEvent.movie.rating > 0 ? matchEvent.movie.rating.toFixed(1) : '—'}
                </span>
              </div>

              {matchEvent.participants?.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                  {matchEvent.participants.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      <Heart className="h-3 w-3 fill-rose-400 text-rose-400" />
                      {name}
                    </span>
                  ))}
                </div>
              )}

              {/* Aksiyon Butonları */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onContinue}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.12] active:scale-95"
                >
                  <Play className="h-4 w-4" />
                  <span>Kaydırmaya Devam Et</span>
                </button>
                <button
                  type="button"
                  onClick={onViewMatches}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 px-4 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
                >
                  <ListVideo className="h-4 w-4" />
                  <span>Eşleşenleri Gör</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
