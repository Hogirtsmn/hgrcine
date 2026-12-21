import React, { useState } from 'react';
import {
  ArrowDownCircle,
  ArrowUpCircle,
  BookOpen,
  Compass,
  ExternalLink,
  Film,
  Play,
  PlayCircle,
  Star,
} from 'lucide-react';

const TRAILERS = [
  {
    id: 'inception',
    title: 'Başlangıç',
    year: '2010',
    genre: 'Bilim Kurgu / Aksiyon',
    embedUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
  },
  {
    id: 'interstellar',
    title: 'Yıldızlararası',
    year: '2014',
    genre: 'Bilim Kurgu / Dram',
    embedUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
  },
  {
    id: 'dark-knight',
    title: 'Kara Şövalye',
    year: '2008',
    genre: 'Aksiyon / Suç',
    embedUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
  },
  {
    id: 'dune-2',
    title: 'Dune: Bölüm İki',
    year: '2024',
    genre: 'Bilim Kurgu / Macera',
    embedUrl: 'https://www.youtube.com/embed/Way9Dexny3w',
  },
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    year: '2023',
    genre: 'Biyografi / Dram',
    embedUrl: 'https://www.youtube.com/embed/uYPbbksJxIg',
  },
  {
    id: 'parasite',
    title: 'Parazit',
    year: '2019',
    genre: 'Gerilim / Dram',
    embedUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY',
  },
  {
    id: 'matrix',
    title: 'Matrix',
    year: '1999',
    genre: 'Bilim Kurgu / Aksiyon',
    embedUrl: 'https://www.youtube.com/embed/vKQi3bBA1y8',
  },
  {
    id: 'shawshank',
    title: 'Esaretin Bedeli',
    year: '1994',
    genre: 'Dram',
    embedUrl: 'https://www.youtube.com/embed/PLl99DlL6b4',
  },
  {
    id: 'godfather',
    title: 'Baba',
    year: '1972',
    genre: 'Suç / Dram',
    embedUrl: 'https://www.youtube.com/embed/UaVTIH8mujA',
  },
  {
    id: 'fight-club',
    title: 'Dövüş Kulübü',
    year: '1999',
    genre: 'Dram / Gerilim',
    embedUrl: 'https://www.youtube.com/embed/qtRKdVHc-cE',
  },
  {
    id: 'gladiator',
    title: 'Gladyatör',
    year: '2000',
    genre: 'Aksiyon / Tarih',
    embedUrl: 'https://www.youtube.com/embed/P5ieIbInFpg',
  },
  {
    id: 'spirited-away',
    title: 'Ruhların Kaçışı',
    year: '2001',
    genre: 'Animasyon / Fantastik',
    embedUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk',
  },
];

export default function TrailerDiscoverView() {
  const [activeTrailer, setActiveTrailer] = useState(TRAILERS[0]);

  return (
    <div id="kesif-ust" className="flex w-full flex-col gap-6">
      {/* 1. Üst Başlık, 7 Fragman Seçici ve YouTube Oynatıcı */}
      <section className="glass-card cm-border-cyan rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <PlayCircle className="h-4 w-4" />
              <span>HGRCine Fragman &amp; Keşif</span>
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Öne Çıkan Fragmanlar
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
              12 üst düzey filmden birini seçip fragmanını izle, ardından 8&apos;li tür haritasından yeni filmler keşfet.
            </p>
          </div>

          <a
            href="#tur-kesif-haritasi"
            className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/50 bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-100 transition hover:bg-amber-500/30"
          >
            <ArrowDownCircle className="h-4 w-4 text-amber-300" />
            <span>Tür Keşif Haritasına İn ↓</span>
          </a>
        </div>

        {/* 12 Film Seçim Izgarası (Geniş ekranda 6x2, orta ekranda 3x4, mobilde 2x6) */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2">
          {TRAILERS.map((t) => {
            const isSelected = activeTrailer.id === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTrailer(t)}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition ${
                  isSelected
                    ? 'border-cyan-400 bg-gradient-to-r from-cyan-500/25 to-blue-500/20 text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.55)]'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-white/10 text-cyan-300'
                  }`}
                >
                  <Play className="h-3 w-3 fill-current" />
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="font-display text-xs font-bold leading-snug">
                    {t.title}
                  </p>
                  <p
                    className={`truncate text-[10px] mt-0.5 ${
                      isSelected ? 'text-cyan-200' : 'text-slate-400'
                    }`}
                  >
                    {t.year} • {t.genre}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Aktif Fragman Bilgi Bandı */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border border-b-0 border-cyan-500/35 bg-cyan-950/35 px-4 py-2 text-xs">
          <span className="font-display font-bold text-white">
            Şu An Oynatılıyor: <span className="text-cyan-300">{activeTrailer.title}</span>
          </span>
          <span className="text-[11px] font-medium text-amber-200">
            {activeTrailer.year} • {activeTrailer.genre}
          </span>
        </div>

        {/* Geniş Fragman Oynatıcısı (<iframe>) */}
        <div className="overflow-hidden rounded-b-2xl border-2 border-cyan-500/35 bg-black aspect-video w-full">
          <iframe
            key={activeTrailer.id}
            src={activeTrailer.embedUrl}
            title={activeTrailer.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {/* 2. 8'li Sinema Tür Keşif Haritası (<img useMap> + <map> + 8 <area>) */}
      <section
        id="tur-kesif-haritasi"
        className="glass-card cm-border-amber rounded-3xl p-5 sm:p-6 scroll-mt-24"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Sinema Tür Keşif Haritası
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              İlgilendiğin tür kutusuna tıklayarak o kategorideki en popüler filmleri anında keşfet.
            </p>
          </div>
          <a
            href="#kesif-ust"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <ArrowUpCircle className="h-3.5 w-3.5 text-amber-300" />
            <span>Yukarı Çık ↑</span>
          </a>
        </div>

        <div className="cm-imagemap-scroll">
          <img
            src="/sinema-harita.svg"
            width="880"
            height="320"
            useMap="#turHaritasi"
            alt="HGRCine 8'li Sinema Tür Keşif Haritası"
            className="cm-imagemap-img"
          />
          <map name="turHaritasi">
            {/* Satır 1 */}
            <area
              shape="rect"
              coords="0,0,220,160"
              href="https://www.themoviedb.org/genre/28-action/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Aksiyon Filmleri"
              title="Aksiyon Filmlerini Keşfet"
            />
            <area
              shape="rect"
              coords="220,0,440,160"
              href="https://www.themoviedb.org/genre/878-science-fiction/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Bilim Kurgu Filmleri"
              title="Bilim Kurgu Filmlerini Keşfet"
            />
            <area
              shape="rect"
              coords="440,0,660,160"
              href="https://www.themoviedb.org/genre/18-drama/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Dram Filmleri"
              title="Dram Filmlerini Keşfet"
            />
            <area
              shape="rect"
              coords="660,0,880,160"
              href="https://www.themoviedb.org/genre/35-comedy/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Komedi Filmleri"
              title="Komedi Filmlerini Keşfet"
            />
            {/* Satır 2 */}
            <area
              shape="rect"
              coords="0,160,220,320"
              href="https://www.themoviedb.org/genre/27-horror/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Korku Filmleri"
              title="Korku Filmlerini Keşfet"
            />
            <area
              shape="rect"
              coords="220,160,440,320"
              href="https://www.themoviedb.org/genre/16-animation/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Animasyon Filmleri"
              title="Animasyon Filmlerini Keşfet"
            />
            <area
              shape="rect"
              coords="440,160,660,320"
              href="https://www.themoviedb.org/genre/53-thriller/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Gerilim Filmleri"
              title="Gerilim Filmlerini Keşfet"
            />
            <area
              shape="rect"
              coords="660,160,880,320"
              href="https://www.themoviedb.org/genre/14-fantasy/movie?language=tr-TR"
              target="_blank"
              rel="noopener noreferrer"
              alt="Fantastik Filmleri"
              title="Fantastik Filmlerini Keşfet"
            />
          </map>
        </div>
      </section>

      {/* 3. Alt Bölüm: Yan Yana 2 Eşit Sütun (Kısa Sinema Sözlüğü & Keşif Bağlantıları) */}
      <section aria-label="Sinema Kültürü ve Keşif Bağlantıları" className="flex flex-wrap gap-5 w-full">
        {/* 1. Kart — Kısa Sinema Sözlüğü (Amber Çerçeve + Doğal Çoklu Boşluk) */}
        <div className="cm-quad-pane cm-border-amber flex-1 min-w-[290px]">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                Sinema Kültürü
              </span>
              <BookOpen className="h-4 w-4 text-amber-400" />
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              Kısa Sinema Sözlüğü
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <b>Auteur</b>&nbsp;&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;Filmin tüm sanatsal diline kişisel imzasını atan yönetmen.
              </li>
              <li>
                <b>Mise-en-scène</b>&nbsp;&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;Kamera çerçevesi içindeki ışık, dekor ve sahne düzeni.
              </li>
              <li>
                <b>Plot Twist</b>&nbsp;&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;Senaryonun gidişatını beklenmedik biçimde değiştiren kırılma.
              </li>
              <li>
                <b>Plan-Sekans</b>&nbsp;&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;Kesintisiz tek çekimle aktarılan akıcı sinema sahnesi.
              </li>
            </ul>
          </div>
          <p className="mt-5 text-[11px] text-amber-300/90">
            Sinefiller İçin Temel Kavramlar
          </p>
        </div>

        {/* 2. Kart — Keşif Bağlantıları (Cyan Çerçeve + Dış Linkler) */}
        <div className="cm-quad-pane cm-border-cyan flex-1 min-w-[290px]">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-bold text-cyan-300">
                Sinema Kaynakları
              </span>
              <Compass className="h-4 w-4 text-cyan-400" />
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              Keşif Bağlantıları
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">
              Film puanlarını, eleştirileri ve dünya sineması listelerini inceleyebileceğin güvenilir kaynaklar:
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href="https://www.themoviedb.org/?language=tr-TR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-rose-100 transition hover:bg-rose-500/25"
              >
                <span className="inline-flex items-center gap-2">
                  <Film className="h-4 w-4 text-rose-300" />
                  TMDB Türkçe Film Arşivi
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://www.imdb.com/chart/top/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-amber-100 transition hover:bg-amber-500/25"
              >
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 text-amber-300" />
                  IMDb Top 250 Filmler
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://letterboxd.com/films/popular/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/25"
              >
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4 text-cyan-300" />
                  Letterboxd Popüler Seçkiler
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
          <p className="mt-5 text-[11px] text-cyan-300/90">
            Yeni sekmede açılan dış bağlantılar
          </p>
        </div>
      </section>

      {/* Zarif <h6> / <small> Dipnotu */}
      <footer className="px-2 pb-2 text-center">
        <h6 className="cm-font-smallest font-normal text-slate-400">
          <small>
            © 2026 HGRCine&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;Ortak Film Keşif &amp; Eşleşme Platformu&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;Film verileri TMDB API üzerinden sağlanmaktadır.
          </small>
        </h6>
      </footer>
    </div>
  );
}
