import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  AlertTriangle,
  Calendar,
  Heart,
  Info,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import MoviePoster from './MoviePoster';

const SWIPE_THRESHOLD = 115;

function SwipeCard({ movie, isTop, stackIndex, forcedExit, onSwipeComplete }) {
  const [showOverview, setShowOverview] = useState(false);
  const draggingRef = useRef(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-18, 18]);
  const likeOpacity = useTransform(x, [30, 125], [0, 1]);
  const passOpacity = useTransform(x, [-125, -30], [1, 0]);

  useEffect(() => {
    setShowOverview(false);
  }, [movie.id]);

  const handleDragStart = () => {
    draggingRef.current = true;
  };

  const handleDragEnd = (_event, info) => {
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;

    if (offsetX > SWIPE_THRESHOLD || velocityX > 550) {
      onSwipeComplete(movie, 'like');
    } else if (offsetX < -SWIPE_THRESHOLD || velocityX < -550) {
      onSwipeComplete(movie, 'pass');
    }

    // Kısa gecikme ile drag sonrası yanlışlıkla click tetiklenmesini önle
    setTimeout(() => {
      draggingRef.current = false;
    }, 80);
  };

  const handleCardClick = () => {
    if (!isTop || draggingRef.current) return;
    setShowOverview((prev) => !prev);
  };

  const exitX =
    forcedExit === 'like' ? 520 : forcedExit === 'pass' ? -520 : 0;
  const exitRotate =
    forcedExit === 'like' ? 22 : forcedExit === 'pass' ? -22 : 0;

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        zIndex: 20 - stackIndex,
      }}
      initial={{
        scale: 1 - stackIndex * 0.045,
        y: stackIndex * 14,
        opacity: stackIndex === 0 ? 1 : 0.72 - stackIndex * 0.15,
      }}
      animate={{
        scale: 1 - stackIndex * 0.045,
        y: stackIndex * 14,
        opacity: stackIndex === 0 ? 1 : 0.72 - stackIndex * 0.15,
      }}
      exit={{
        x: exitX || (x.get() >= 0 ? 520 : -520),
        rotate: exitRotate || (x.get() >= 0 ? 22 : -22),
        opacity: 0,
        transition: { duration: 0.28, ease: 'easeIn' },
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleCardClick}
      className={`absolute inset-0 overflow-hidden rounded-[28px] border border-white/15 bg-[#12121e] shadow-2xl select-none ${
        isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      }`}
    >
      {/* Film Afişi */}
      <MoviePoster movie={movie} className="h-full w-full" />

      {/* Alt sinematik karartma */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080f] via-[#08080f]/45 to-transparent" />

      {/* Sağ / Sol Kaydırma Damgaları */}
      {isTop && (
        <>
          <motion.div
            style={{ opacity: likeOpacity }}
            className="pointer-events-none absolute left-5 top-6 -rotate-12 rounded-2xl border-[3px] border-emerald-400 bg-emerald-500/20 px-4 py-1.5 backdrop-blur-md shadow-glow-emerald"
          >
            <span className="font-display text-2xl font-extrabold tracking-widest text-emerald-300">
              İZLERİM
            </span>
          </motion.div>

          <motion.div
            style={{ opacity: passOpacity }}
            className="pointer-events-none absolute right-5 top-6 rotate-12 rounded-2xl border-[3px] border-rose-500 bg-rose-600/25 px-4 py-1.5 backdrop-blur-md shadow-glow"
          >
            <span className="font-display text-2xl font-extrabold tracking-widest text-rose-300">
              GEÇ
            </span>
          </motion.div>
        </>
      )}

      {/* Üst Sağ TMDB Puan Rozeti */}
      <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-black/65 px-3 py-1.5 backdrop-blur-md">
        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        <span className="font-display text-sm font-bold text-white">
          {movie.rating > 0 ? movie.rating.toFixed(1) : '—'}
        </span>
      </div>

      {/* Alt Film Bilgisi */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-semibold text-slate-200 backdrop-blur-md">
            <Calendar className="h-3 w-3 text-rose-300" />
            {movie.releaseYear}
          </span>
          {(movie.genres || []).slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 font-medium text-slate-200 backdrop-blur-md"
            >
              {genre}
            </span>
          ))}
        </div>

        <h3 className="mt-2.5 font-display text-2xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-[26px]">
          {movie.title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-300/85">
          <Info className="h-3.5 w-3.5 text-amber-400" />
          <span>{showOverview ? 'Özeti kapatmak için dokun' : 'Kısa özet için karta tıkla'}</span>
        </div>
      </div>

      {/* Karta Tıklandığında Açılan Özet Paneli */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 z-20 flex flex-col justify-between bg-[#090913]/92 p-6 backdrop-blur-xl"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-rose-400">
                    Film Özeti
                  </span>
                  <h4 className="mt-1 font-display text-2xl font-bold text-white">
                    {movie.title}
                  </h4>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {movie.rating > 0 ? movie.rating.toFixed(1) : '—'}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-slate-200">
                  {movie.releaseYear}
                </span>
                {(movie.genres || []).map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-300"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="mt-5 max-h-60 overflow-y-auto pr-1 text-sm leading-relaxed text-slate-200">
                {movie.overview}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-center text-xs text-slate-400">
              Afişe dönmek için tekrar karta tıkla veya sağa / sola kaydır
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SwipeDeck({
  room,
  remainingMovies,
  onSwipe,
  onOpenMatches,
}) {
  const [exitDirections, setExitDirections] = useState({});

  const totalMovies = room.movies.length;
  const swipedCount = totalMovies - remainingMovies.length;
  const progressPercent = totalMovies > 0 ? Math.round((swipedCount / totalMovies) * 100) : 0;

  const topMovie = remainingMovies[0] || null;
  const visibleStack = remainingMovies.slice(0, 3);

  const triggerSwipe = useCallback(
    (movie, direction) => {
      if (!movie) return;
      setExitDirections((prev) => ({ ...prev, [movie.id]: direction }));
      onSwipe(movie, direction);
    },
    [onSwipe]
  );

  // Klavye kısayolları: Sol Ok = Geç, Sağ Ok = İzlerim
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!topMovie) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        triggerSwipe(topMovie, 'like');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerSwipe(topMovie, 'pass');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topMovie, triggerSwipe]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center px-4 py-5 sm:px-6">
      {/* TMDB Yedek Veri Uyarısı */}
      {room.isFallback && (
        <div className="mb-4 flex w-full items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 backdrop-blur-md">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <span className="font-semibold text-amber-100">Demo Modu Aktif: </span>
            <span>
              {room.fallbackReason ||
                'Geçerli bir TMDB API anahtarı bulunmadığından örnek filmler gösteriliyor.'}
            </span>
          </div>
        </div>
      )}

      {/* İlerleme Çubuğu */}
      <div className="mb-4 w-full max-w-[380px]">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
          <span className="font-medium text-slate-300">
            Kategori: <strong className="text-white">{room.genreName}</strong>
          </span>
          <span>
            {Math.min(swipedCount + (topMovie ? 1 : 0), totalMovies)} / {totalMovies} film
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Kart Destesi veya Bitiş Ekranı */}
      {topMovie ? (
        <>
          <div className="relative aspect-[2/3] w-full max-w-[330px] sm:max-w-[360px]">
            <AnimatePresence>
              {visibleStack
                .slice()
                .reverse()
                .map((movie) => {
                  const stackIndex = visibleStack.findIndex((m) => m.id === movie.id);
                  return (
                    <SwipeCard
                      key={movie.id}
                      movie={movie}
                      isTop={stackIndex === 0}
                      stackIndex={stackIndex}
                      forcedExit={exitDirections[movie.id]}
                      onSwipeComplete={triggerSwipe}
                    />
                  );
                })}
            </AnimatePresence>
          </div>

          {/* Alt Beğen / Geç Butonları */}
          <div className="mt-7 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => triggerSwipe(topMovie, 'pass')}
              aria-label="Geç"
              className="group flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-rose-500/40 bg-rose-500/10 text-rose-400 shadow-lg backdrop-blur-md transition duration-200 group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-white group-active:scale-95">
                <X className="h-8 w-8 stroke-[2.5]" />
              </span>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-rose-300">
                Geç
              </span>
            </button>

            <button
              type="button"
              onClick={() => triggerSwipe(topMovie, 'like')}
              aria-label="İzlerim"
              className="group flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-500/15 text-emerald-400 shadow-glow-emerald backdrop-blur-md transition duration-200 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white group-active:scale-95">
                <Heart className="h-8 w-8 fill-current" />
              </span>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-emerald-300">
                İzlerim
              </span>
            </button>
          </div>

          <p className="mt-3 text-center text-[11px] text-slate-500">
            İpucu: Kartı sağa/sola sürükleyebilir veya klavyeden ← / → tuşlarını kullanabilirsin.
          </p>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card mt-4 flex w-full max-w-md flex-col items-center rounded-3xl p-8 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500/25 to-amber-500/25 border border-white/15">
            <Sparkles className="h-8 w-8 text-amber-300" />
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold text-white">
            Tüm Filmleri İnceledin!
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Diğer katılımcılar beğendikleri filmleri tamamladığında yeni eşleşmeler anlık olarak
            bildirilecektir.
          </p>
          <button
            type="button"
            onClick={onOpenMatches}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
          >
            <Heart className="h-4 w-4 fill-white" />
            <span>Eşleşenleri Gör ({room.matches.length})</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}
