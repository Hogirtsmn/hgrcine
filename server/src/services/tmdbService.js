const { FALLBACK_MOVIES } = require('./fallbackMovies');

const GENRES = [
  { id: 'all', name: 'Tümü' },
  { id: '28', name: 'Aksiyon' },
  { id: '35', name: 'Komedi' },
  { id: '18', name: 'Dram' },
  { id: '878', name: 'Bilim Kurgu' },
  { id: '27', name: 'Korku' },
  { id: '16', name: 'Animasyon' },
  { id: '53', name: 'Gerilim' },
  { id: '10749', name: 'Romantik' },
  { id: '12', name: 'Macera' },
];

const GENRE_MAP = Object.fromEntries(
  GENRES.filter((g) => g.id !== 'all').map((g) => [Number(g.id), g.name])
);

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const TMDB_TIMEOUT_MS = 10000;
const TMDB_MAX_RETRIES = 3;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 dakika bellek önbelleği

// Tür bazında başarılı TMDB sonuçlarını önbellekte tutar: Map<genreKey, { movies, expiresAt }>
const movieCache = new Map();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getGenreName(genreId) {
  const found = GENRES.find((g) => g.id === String(genreId));
  return found ? found.name : 'Tümü';
}

function hasConfiguredApiKey() {
  const raw = (process.env.TMDB_API_KEY || '').trim();
  return Boolean(raw && raw !== 'your_tmdb_api_key_here');
}

function getFallbackDeck(genreId, reason) {
  const numericGenre = genreId && genreId !== 'all' ? Number(genreId) : null;

  let ordered = [...FALLBACK_MOVIES];
  if (numericGenre) {
    const matching = ordered.filter((m) => m.genreIds.includes(numericGenre));
    const others = ordered.filter((m) => !m.genreIds.includes(numericGenre));
    ordered =
      matching.length >= 4
        ? matching
        : [...matching, ...others.slice(0, Math.max(0, 6 - matching.length))];
  }

  return {
    movies: ordered,
    isFallback: true,
    fallbackReason: reason,
  };
}

function normalizeTmdbMovie(raw) {
  const releaseYear = raw.release_date ? raw.release_date.slice(0, 4) : 'Bilinmiyor';
  const rating = typeof raw.vote_average === 'number' ? Number(raw.vote_average.toFixed(1)) : 0;
  const genreIds = Array.isArray(raw.genre_ids) ? raw.genre_ids : [];
  const genres = genreIds.map((id) => GENRE_MAP[id]).filter(Boolean);

  return {
    id: raw.id,
    title: raw.title || raw.original_title || 'İsimsiz Film',
    releaseYear,
    rating,
    overview:
      (raw.overview && raw.overview.trim()) ||
      'Bu film için Türkçe özet henüz TMDB veritabanına eklenmemiş.',
    posterUrl: `${TMDB_IMAGE_BASE}${raw.poster_path}`,
    genreIds,
    genres: genres.length > 0 ? genres : ['Sinema'],
  };
}

/**
 * 10 saniye zaman aşımı ve 3 denemeli (retry + kısa bekleme) TMDB JSON isteği.
 */
async function fetchTmdbJsonWithRetry(url, headers) {
  let lastError = null;

  for (let attempt = 1; attempt <= TMDB_MAX_RETRIES; attempt++) {
    try {
      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(TMDB_TIMEOUT_MS),
      });

      // 401 gibi kalıcı yetki hatalarında yeniden denemeye gerek yok
      if (response.status === 401 || response.status === 403) {
        return { ok: false, status: response.status, error: new Error(`HTTP ${response.status}`) };
      }

      // 429 (rate limit) veya 5xx geçici sunucu hatalarında yeniden dene
      if (!response.ok) {
        lastError = new Error(`HTTP ${response.status}`);
        if (attempt < TMDB_MAX_RETRIES) {
          await sleep(450 * attempt);
          continue;
        }
        return { ok: false, status: response.status, error: lastError };
      }

      const data = await response.json();
      return { ok: true, status: response.status, data };
    } catch (err) {
      lastError = err;
      if (attempt < TMDB_MAX_RETRIES) {
        console.warn(
          `[TMDB] Deneme ${attempt}/${TMDB_MAX_RETRIES} başarısız (${err.message}), tekrar deneniyor...`
        );
        await sleep(500 * attempt);
      }
    }
  }

  return { ok: false, status: 0, error: lastError || new Error('TMDB bağlantı hatası') };
}

/**
 * Seçilen türe göre TMDB'den popüler ve mutlaka afişi (poster_path) bulunan filmleri çeker.
 * Başarılı sonuçları 15 dakika bellek önbelleğinde tutar.
 */
async function fetchMoviesForRoom(genreId = 'all') {
  const genreKey = String(genreId || 'all');

  // 1. Önbellek kontrolü (15 dakika geçerli)
  const cached = movieCache.get(genreKey);
  if (cached && cached.expiresAt > Date.now() && cached.movies.length > 0) {
    return {
      movies: cached.movies,
      isFallback: false,
      fallbackReason: null,
      fromCache: true,
    };
  }

  const apiKey = (process.env.TMDB_API_KEY || '').trim();

  if (!hasConfiguredApiKey()) {
    return getFallbackDeck(
      genreKey,
      'TMDB API anahtarı tanımlanmadığı için örnek film listesiyle çalışılıyor.'
    );
  }

  const isBearerToken = apiKey.length > 40 && apiKey.includes('.');
  const headers = { Accept: 'application/json' };
  if (isBearerToken) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const buildUrl = (page) => {
    const params = new URLSearchParams({
      language: 'tr-TR',
      sort_by: 'popularity.desc',
      include_adult: 'false',
      include_video: 'false',
      'vote_count.gte': '150',
      page: String(page),
    });

    if (genreKey !== 'all') {
      params.set('with_genres', genreKey);
    }
    if (!isBearerToken) {
      params.set('api_key', apiKey);
    }

    return `${TMDB_BASE_URL}/discover/movie?${params.toString()}`;
  };

  const result = await fetchTmdbJsonWithRetry(buildUrl(1), headers);

  if (!result.ok) {
    // Süresi geçmiş de olsa elimizde eski başarılı önbellek varsa onu tercih et
    if (cached && cached.movies.length > 0) {
      return {
        movies: cached.movies,
        isFallback: false,
        fallbackReason: null,
        fromCache: true,
      };
    }

    const msg =
      result.status === 401
        ? 'TMDB API anahtarı geçersiz (401). Yedek film listesi gösteriliyor.'
        : 'TMDB sunucusuna şu an erişilemiyor. Yedek film listesiyle devam ediliyor.';
    console.warn('[TMDB] Yedek listeye düşüldü:', result.error?.message || result.status);
    return getFallbackDeck(genreKey, msg);
  }

  const rawList = Array.isArray(result.data?.results) ? result.data.results : [];

  // poster_path değeri boş (null) olanları kesinlikle filtrele
  const seenIds = new Set();
  const normalized = [];
  for (const item of rawList) {
    if (!item || !item.id || !item.title || !item.poster_path) continue;
    if (seenIds.has(item.id)) continue;
    seenIds.add(item.id);
    normalized.push(normalizeTmdbMovie(item));
    if (normalized.length >= 20) break;
  }

  if (normalized.length === 0) {
    return getFallbackDeck(
      genreKey,
      'Seçilen tür için afişli TMDB sonucu bulunamadı. Yedek film listesi gösteriliyor.'
    );
  }

  // Başarılı sonucu 15 dakika önbelleğe al
  movieCache.set(genreKey, {
    movies: normalized,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });

  return {
    movies: normalized,
    isFallback: false,
    fallbackReason: null,
    fromCache: false,
  };
}

/**
 * Film Türü Testi sonuç ekranı için seçilen türün en popüler 4-6 filmini getirir.
 */
async function fetchRecommendationsForGenre(genreId = 'all', limit = 6) {
  const safeLimit = Math.min(Math.max(Number(limit) || 6, 4), 12);
  const deck = await fetchMoviesForRoom(genreId);
  return {
    genreId: String(genreId || 'all'),
    genreName: getGenreName(genreId),
    movies: deck.movies.slice(0, safeLimit),
    isFallback: deck.isFallback,
    fallbackReason: deck.fallbackReason,
    fromCache: Boolean(deck.fromCache),
  };
}

module.exports = {
  GENRES,
  getGenreName,
  hasConfiguredApiKey,
  fetchMoviesForRoom,
  fetchRecommendationsForGenre,
};
