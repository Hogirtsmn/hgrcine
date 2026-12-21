import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  Film,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Target,
} from 'lucide-react';
import { SERVER_URL } from '../lib/socket';
import { authFetch } from '../lib/api';
import MoviePoster from './MoviePoster';

const GENRE_PROFILES = {
  '878': {
    id: '878',
    name: 'Bilim Kurgu',
    emoji: '🚀',
    archetype: 'Gelecek Kaşifi',
    accent: 'from-cyan-500 to-indigo-500',
    description:
      'Zihnini zorlayan fikirleri, paralel evrenleri, teknoloji bilmecelerini ve görkemli uzay yolculuklarını seviyorsun. Film bittikten sonra bile teoriler üretmek tam sana göre!',
  },
  '28': {
    id: '28',
    name: 'Aksiyon',
    emoji: '💥',
    archetype: 'Adrenalin Tutkunu',
    accent: 'from-red-600 to-orange-500',
    description:
      'Yüksek tempo, çarpıcı sahneler ve nefes kesen maceralar seni ekrana kilitliyor. İlk dakikadan finale kadar enerjisi hiç düşmeyen filmler tam senin tarzın!',
  },
  '18': {
    id: '18',
    name: 'Dram',
    emoji: '🎭',
    archetype: 'Derin Hikâye Avcısı',
    accent: 'from-amber-500 to-rose-500',
    description:
      'Güçlü oyunculuk, katmanlı karakterler ve insan psikolojisine dokunan gerçekçi anlatılar seni derinden etkiliyor. Uzun süre akılda kalan filmlerin peşindesin.',
  },
  '35': {
    id: '35',
    name: 'Komedi',
    emoji: '😂',
    archetype: 'Keyif & Kahkaha Uzmanı',
    accent: 'from-amber-400 to-emerald-500',
    description:
      'Sinema senin için günün stresini atmanın ve arkadaşlarla kahkahalar paylaşmanın en güzel yolu. Zekice diyaloglar ve enerjik senaryolar favorin!',
  },
  '27': {
    id: '27',
    name: 'Korku',
    emoji: '👻',
    archetype: 'Gerilim Cesuru',
    accent: 'from-rose-700 to-purple-700',
    description:
      'Karanlık atmosfer, gizemli olaylar ve nabzı yükselten beklenmedik anlar seni heyecanlandırıyor. Işıkları kapatıp gerilimin tadını çıkarmaktan çekinmiyorsun!',
  },
  '16': {
    id: '16',
    name: 'Animasyon',
    emoji: '✨',
    archetype: 'Hayal Gücü Yolcusu',
    accent: 'from-fuchsia-500 to-amber-400',
    description:
      'Görsel sanat, yaratıcı dünyalar ve her yaştan izleyiciye dokunan samimi hikâyeler seni büyülüyor. Hayal gücünün sınır tanımadığı yapımlar tam sana göre!',
  },
};

const QUESTIONS = [
  {
    id: 1,
    question: 'Bu akşamki film modun hangisine daha yakın?',
    options: [
      {
        label: 'Zihnimi zorlayan, geleceğe veya uzaya açılan bir keşif',
        emoji: '🌌',
        weights: { '878': 3, '28': 1 },
      },
      {
        label: 'Koltuktan kalkmadan tempolu bir kovalamaca ve aksiyon',
        emoji: '⚡',
        weights: { '28': 3, '27': 1 },
      },
      {
        label: 'Işıkları kapatıp tüylerimi diken diken eden bir gerilim',
        emoji: '🕯️',
        weights: { '27': 3, '18': 1 },
      },
      {
        label: 'Günün yorgunluğunu unutturan sıcak ve eğlenceli bir akşam',
        emoji: '🍿',
        weights: { '35': 2, '16': 2 },
      },
    ],
  },
  {
    id: 2,
    question: 'Bir filmde seni en çok ne etkiler?',
    options: [
      {
        label: 'Güçlü oyunculuk, gerçekçi karakterler ve çarpıcı diyaloglar',
        emoji: '🎬',
        weights: { '18': 3, '35': 1 },
      },
      {
        label: 'Hayal gücünün sınırlarını zorlayan renkli ve büyülü dünyalar',
        emoji: '🎨',
        weights: { '16': 3, '878': 1 },
      },
      {
        label: 'Akıllıca yazılmış espriler ve beklenmedik komik durumlar',
        emoji: '😄',
        weights: { '35': 3, '16': 1 },
      },
      {
        label: 'Nefes kesen koreografi, görsel efektler ve yüksek tansiyon',
        emoji: '🔥',
        weights: { '28': 2, '27': 2 },
      },
    ],
  },
  {
    id: 3,
    question: 'Tercih ettiğin anlatım temposu hangisi?',
    options: [
      {
        label: 'İlk dakikadan son saniyeye kadar hiç düşmeyen hız',
        emoji: '🏎️',
        weights: { '28': 3, '878': 1 },
      },
      {
        label: 'Gerilimi yavaşça tırmandıran, her köşede sürpriz saklayan tempo',
        emoji: '👁️',
        weights: { '27': 3, '18': 1 },
      },
      {
        label: 'Ağır ve derin ilerleyen, detayları sindirebileceğim bir akış',
        emoji: '🕰️',
        weights: { '18': 3, '878': 1 },
      },
      {
        label: 'Akıcı, neşeli ve yüzümde gülümseme bırakan ritim',
        emoji: '☀️',
        weights: { '35': 2, '16': 2 },
      },
    ],
  },
  {
    id: 4,
    question: 'İdeal sinema atmosferin hangisi?',
    options: [
      {
        label: 'Neon ışıklı fütüristik şehirler, zaman yolculuğu veya derin uzay',
        emoji: '🛸',
        weights: { '878': 3, '28': 1 },
      },
      {
        label: 'Karanlık koridorlar, gizemli sesler ve bilinmezliğin büyüsü',
        emoji: '🌑',
        weights: { '27': 3, '878': 1 },
      },
      {
        label: 'Sanat eseri gibi görünen renkli, masalsı ve çizimli sahneler',
        emoji: '✨',
        weights: { '16': 3, '35': 1 },
      },
      {
        label: 'Gerçek hayattan kesitler, yağmurlu sokaklar ve samimi mekânlar',
        emoji: '🌆',
        weights: { '18': 2, '35': 2 },
      },
    ],
  },
  {
    id: 5,
    question: 'Hangi hikâye tarzı seni anında içine çeker?',
    options: [
      {
        label: 'İmkânsız bir görevi başarmaya çalışan cesur kahramanlar',
        emoji: '🦸',
        weights: { '28': 3, '16': 1 },
      },
      {
        label: 'Teknoloji, paralel evrenler veya insanlığın geleceği üzerine bilmeceler',
        emoji: '🧠',
        weights: { '878': 3, '18': 1 },
      },
      {
        label: 'Arkadaş grubunun başına gelen absürt ve kahkaha dolu olaylar',
        emoji: '🎉',
        weights: { '35': 3, '16': 1 },
      },
      {
        label: 'Gizemli sırlar, hayatta kalma mücadelesi veya psikolojik kâbuslar',
        emoji: '🗝️',
        weights: { '27': 3, '18': 1 },
      },
    ],
  },
  {
    id: 6,
    question: 'Film bittiğinde sende kalmasını istediğin his nedir?',
    options: [
      {
        label: '"Vay be! Zihnim açıldı, üzerine saatlerce konuşmak istiyorum"',
        emoji: '💡',
        weights: { '878': 2, '18': 2 },
      },
      {
        label: '"İçim ısındı, kendimi çok mutlu ve ilham dolu hissediyorum"',
        emoji: '🌈',
        weights: { '16': 3, '35': 2 },
      },
      {
        label: '"Kalbim hâlâ hızlı atıyor, unutulmaz bir heyecan yaşadım"',
        emoji: '💓',
        weights: { '28': 2, '27': 2 },
      },
      {
        label: '"Derin bir iz bıraktı, bu hikâyeyi uzun süre unutamayacağım"',
        emoji: '🎞️',
        weights: { '18': 3, '16': 1 },
      },
    ],
  },
];

function computeQuizResult(answers) {
  const scores = { '878': 0, '28': 0, '18': 0, '35': 0, '27': 0, '16': 0 };

  answers.forEach((optionIndex, qIndex) => {
    const option = QUESTIONS[qIndex]?.options[optionIndex];
    if (!option) return;
    Object.entries(option.weights).forEach(([genreId, points]) => {
      scores[genreId] = (scores[genreId] || 0) + points;
    });
  });

  const totalPoints = Object.values(scores).reduce((sum, val) => sum + val, 0) || 1;
  const breakdown = Object.entries(scores)
    .map(([genreId, points]) => ({
      ...GENRE_PROFILES[genreId],
      points,
      percent: Math.round((points / totalPoints) * 100),
    }))
    .sort((a, b) => b.points - a.points);

  return {
    winner: breakdown[0],
    breakdown,
  };
}

export default function GenreQuizView({
  loggedInMember,
  onMemberUpdated,
  onCreateRoomWithGenre,
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const [recommendations, setRecommendations] = useState([]);
  const [recLoading, setRecLoading] = useState(false);

  const [savingFavorite, setSavingFavorite] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);

  useEffect(() => {
    if (!result?.winner?.id) return;
    let active = true;
    setRecLoading(true);

    fetch(`${SERVER_URL}/api/movies/recommendations?genreId=${result.winner.id}&limit=6`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok && Array.isArray(data.movies)) {
          setRecommendations(data.movies);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setRecLoading(false);
      });

    return () => {
      active = false;
    };
  }, [result?.winner?.id]);

  const handleSelectOption = (optionIndex) => {
    const nextAnswers = [...answers.slice(0, step), optionIndex];
    setAnswers(nextAnswers);

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      const computed = computeQuizResult(nextAnswers);
      setResult(computed);
      setSaveMessage(null);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
    setRecommendations([]);
    setSaveMessage(null);
  };

  const handleSaveFavoriteGenre = async () => {
    if (!loggedInMember?.id || !result?.winner?.name) return;
    setSavingFavorite(true);
    setSaveMessage(null);

    try {
      const res = await authFetch(`/api/members/${loggedInMember.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          ad_soyad: loggedInMember.ad_soyad,
          yas: Number(loggedInMember.yas),
          dogum_tarihi: loggedInMember.dogum_tarihi,
          profil_resmi: loggedInMember.profil_resmi,
          adres: loggedInMember.adres,
          telefon: loggedInMember.telefon,
          favori_tur: result.winner.name,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSaveMessage({
          type: 'error',
          text: data.error || 'Favori tür profilinize kaydedilemedi.',
        });
      } else {
        onMemberUpdated(data.member);
        setSaveMessage({
          type: 'success',
          text: `Favori film türün "${result.winner.name}" olarak profiline kaydedildi!`,
        });
      }
    } catch {
      setSaveMessage({
        type: 'error',
        text: 'Sunucuya bağlanılamadığı için kaydedilemedi.',
      });
    } finally {
      setSavingFavorite(false);
    }
  };

  const currentQuestion = QUESTIONS[step];
  const progress = result
    ? 100
    : Math.round(((step + 1) / QUESTIONS.length) * 100);

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Üst Başlık ve İlerleme Çubuğu */}
      <section className="glass-card cm-border-rose rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <Target className="h-4 w-4" />
              <span>Kişisel Sinema Zevki Analizi</span>
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Sen Hangi Film Türünü Seversin?
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              6 kısa soruyu yanıtla, sana en uyumlu film türünü ve popüler önerileri hemen keşfet.
            </p>
          </div>

          <span className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3.5 py-1.5 font-display text-xs font-bold text-rose-200">
            {result ? 'Analiz Tamamlandı ✓' : `Soru ${step + 1} / ${QUESTIONS.length}`}
          </span>
        </div>

        {/* İlerleme Çubuğu */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
      </section>

      {/* Soru Ekranı veya Sonuç Ekranı */}
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.section
            key={`q-${currentQuestion.id}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Soru {step + 1}</span>
              </span>

              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Önceki Soru</span>
                </button>
              )}
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {currentQuestion.question}
            </h3>

            <div className="mt-6 flex flex-wrap gap-3.5">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className="group flex flex-1 min-w-[260px] basis-[calc(50%-0.5rem)] items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:p-5 text-left transition hover:border-rose-400/70 hover:bg-rose-500/15 hover:shadow-glow active:scale-[0.99]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-black/35 text-2xl transition group-hover:scale-110">
                    {option.emoji}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-slate-100 group-hover:text-white">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.section>
        ) : (
          <motion.div
            key="quiz-result"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Kazanan Tür ve Yüzde Dağılımı */}
            <section className="glass-card cm-border-amber rounded-3xl p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex-1 min-w-[260px] space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Sinema Karakterin: {result.winner.archetype}</span>
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="text-4xl sm:text-5xl">{result.winner.emoji}</span>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">
                        Sana En Uygun Film Türü
                      </p>
                      <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                        {result.winner.name}
                      </h3>
                    </div>
                  </div>

                  <p className="max-w-2xl text-sm leading-relaxed text-slate-200/90">
                    {result.winner.description}
                  </p>

                  {/* Aksiyon Butonları */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onCreateRoomWithGenre(result.winner.id)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
                    >
                      <Play className="h-4 w-4 fill-white" />
                      <span>Bu Türle Hemen Oda Kur</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveFavoriteGenre}
                      disabled={savingFavorite}
                      className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25 active:scale-95 disabled:opacity-60"
                    >
                      <BookmarkCheck className="h-4 w-4" />
                      <span>
                        {savingFavorite ? 'Kaydediliyor...' : 'Favori Türümü Profilime Kaydet'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/15 active:scale-95"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Testi Tekrar Çöz</span>
                    </button>
                  </div>

                  {saveMessage && (
                    <div
                      className={`mt-2 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                        saveMessage.type === 'success'
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                          : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                      }`}
                    >
                      {saveMessage.type === 'success' && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      <span>{saveMessage.text}</span>
                    </div>
                  )}
                </div>

                {/* Yüzde Dağılımı */}
                <div className="w-full lg:w-72 rounded-2xl border border-white/10 bg-black/30 p-4 space-y-2.5">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-300">
                    Tür Uyum Dağılımın
                  </p>
                  {result.breakdown.map((item) => (
                    <div key={item.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">
                          {item.emoji} {item.name}
                        </span>
                        <span className="font-bold text-amber-300">%{item.percent}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(item.percent, 4)}%` }}
                          transition={{ duration: 0.45 }}
                          className={`h-full rounded-full bg-gradient-to-r ${item.accent}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Kişiye Özel Popüler Film Önerileri (TMDB + Cache) */}
            <section className="glass-card cm-border-cyan rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    <Film className="h-4 w-4" />
                    <span>Sana Özel Popüler Öneriler</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    {result.winner.emoji} Öne Çıkan {result.winner.name} Filmleri
                  </h3>
                </div>
              </div>

              {recLoading ? (
                <div className="flex items-center justify-center gap-2.5 py-12 text-sm text-slate-300">
                  <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
                  <span>{result.winner.name} önerileri yükleniyor...</span>
                </div>
              ) : (
                <div className="flex flex-wrap gap-4">
                  {recommendations.map((movie) => (
                    <article
                      key={movie.id}
                      className="flex flex-1 min-w-[220px] basis-[calc(33.333%-0.75rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#10101c]/80 transition hover:border-cyan-400/50"
                    >
                      <div className="relative aspect-[2/3] w-full overflow-hidden bg-black/40">
                        <MoviePoster movie={movie} />
                        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-black/70 px-2.5 py-0.5 text-xs font-bold text-amber-300 backdrop-blur-md">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {movie.rating > 0 ? movie.rating.toFixed(1) : '—'}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-3.5">
                        <h4 className="font-display text-base font-bold text-white line-clamp-1">
                          {movie.title}
                        </h4>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                          <Calendar className="h-3 w-3 text-rose-300" />
                          <span>{movie.releaseYear}</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300 line-clamp-3">
                          {movie.overview}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
