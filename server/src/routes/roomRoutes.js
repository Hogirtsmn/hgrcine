const express = require('express');
const { getRoomState } = require('../db/database');
const {
  GENRES,
  hasConfiguredApiKey,
  fetchRecommendationsForGenre,
} = require('../services/tmdbService');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'hgrcine-server',
    database: 'postgresql',
    tmdbConfigured: hasConfiguredApiKey(),
    timestamp: new Date().toISOString(),
  });
});

router.get('/genres', (_req, res) => {
  res.json({
    genres: GENRES,
    tmdbConfigured: hasConfiguredApiKey(),
  });
});

// Film Türü Testi için kişiye özel popüler film önerileri (TMDB + 15 dk cache)
router.get('/movies/recommendations', async (req, res) => {
  try {
    const genreId = String(req.query.genreId || 'all').trim();
    const limit = Number(req.query.limit) || 6;
    const result = await fetchRecommendationsForGenre(genreId, limit);

    return res.json({
      ok: true,
      ...result,
    });
  } catch (err) {
    console.error('[GET /api/movies/recommendations] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Film önerileri yüklenemedi.' });
  }
});

router.get('/rooms/:code', async (req, res) => {
  try {
    const code = String(req.params.code || '').trim().toUpperCase();
    const clientId = req.query.clientId ? String(req.query.clientId) : null;
    const state = await getRoomState(code, clientId);

    if (!state) {
      return res.status(404).json({ error: 'Oda bulunamadı.' });
    }

    return res.json({ room: state });
  } catch (err) {
    console.error('[GET /api/rooms/:code] Hata:', err);
    return res.status(500).json({ error: 'Oda bilgisi alınamadı.' });
  }
});

router.get('/rooms/:code/matches', async (req, res) => {
  try {
    const code = String(req.params.code || '').trim().toUpperCase();
    const state = await getRoomState(code);

    if (!state) {
      return res.status(404).json({ error: 'Oda bulunamadı.' });
    }

    return res.json({
      roomCode: state.code,
      matches: state.matches,
    });
  } catch (err) {
    console.error('[GET /api/rooms/:code/matches] Hata:', err);
    return res.status(500).json({ error: 'Eşleşmeler alınamadı.' });
  }
});

module.exports = router;
