import React, { useState, useEffect } from 'react';
import { Film } from 'lucide-react';

export default function MoviePoster({ movie, className = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [movie?.posterUrl, movie?.id]);

  if (!movie?.posterUrl || failed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-rose-950/90 via-[#171429] to-amber-950/80 p-4 text-center select-none ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,63,94,0.28),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(245,158,11,0.22),transparent_55%)]" />
        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg">
          <Film className="h-6 w-6 text-rose-300" />
        </div>
        <p className="relative z-10 mt-3 font-display text-base font-bold leading-snug text-white line-clamp-3">
          {movie?.title || 'HGRCine'}
        </p>
        {movie?.releaseYear && (
          <span className="relative z-10 mt-1.5 rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            {movie.releaseYear}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={movie.posterUrl}
      alt={movie.title || 'Film Afişi'}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-center select-none ${className}`}
    />
  );
}
