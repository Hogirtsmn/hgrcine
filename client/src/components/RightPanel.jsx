import React from 'react';
import { Info, X } from 'lucide-react';

export default function RightPanel({ onClose }) {
  return (
    <aside className="cm-right-panel" aria-label="HGRCine Hakkında Paneli">
      {/* Kriter 14, 16, 27: Sağ alanda renkli çerçeveli, sade ve akıcı <p> paragrafları */}
      <div className="glass-card cm-border-amber rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-amber-400" />
            <h2 className="font-display text-sm font-bold text-white">
              HGRCine Hakkında
            </h2>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Hakkında panelini kapat"
              className="rounded-lg border border-white/10 bg-white/[0.05] p-1 text-slate-300 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <p className="text-xs leading-relaxed text-slate-200/95">
          HGRCine, arkadaşlarınla veya tek başına izleyeceğin filmi dakikalarca
          aramadan, hızlı ve eğlenceli şekilde seçmeni sağlayan ortak film keşif
          uygulamasıdır.
        </p>

        <p className="text-xs leading-relaxed text-slate-300">
          Tek tıkla bir oda kurup 6 haneli kodu paylaşabilir, aynı film kartlarını
          birlikte sağa veya sola kaydırarak kararsızlığı bitirebilirsin. Odadaki
          herkes aynı filmi beğendiğinde eşleşme anında ekranda belirir.
        </p>

        <p className="text-xs leading-relaxed text-slate-300">
          Ne izleyeceğinden emin değilsen sol menüdeki{' '}
          <strong className="text-amber-300">Film Türü Testi</strong> ile ruh
          haline en uygun sinema türünü keşfedebilir,{' '}
          <strong className="text-rose-300">Fragman &amp; Keşif</strong> sayfasında
          fragman izleyip tür haritasından yeni filmler bulabilirsin.
        </p>
      </div>
    </aside>
  );
}
