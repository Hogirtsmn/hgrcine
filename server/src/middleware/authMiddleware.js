const { getMemberByToken } = require('../db/database');

function extractBearerToken(req) {
  const header = req.headers?.authorization;
  if (!header || typeof header !== 'string') return null;
  const parts = header.trim().split(/\s+/);
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
    return null;
  }
  return parts[1].trim() || null;
}

async function requireAuth(req, res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({
        ok: false,
        error: 'Oturum doğrulanamadı. Lütfen giriş yapın.',
      });
    }

    const member = await getMemberByToken(token);
    if (!member) {
      return res.status(401).json({
        ok: false,
        error: 'Oturumunuz geçersiz veya süresi dolmuş. Lütfen tekrar giriş yapın.',
      });
    }

    req.user = member;
    req.authToken = token;
    return next();
  } catch (err) {
    console.error('[requireAuth] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Oturum kontrolü sırasında sunucu hatası.' });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      ok: false,
      error: 'Bu işlem için yönetici (admin) yetkisi gereklidir.',
    });
  }
  return next();
}

module.exports = {
  extractBearerToken,
  requireAuth,
  requireAdmin,
};
