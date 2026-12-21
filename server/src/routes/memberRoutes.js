const express = require('express');
const {
  authenticateMember,
  createAuthSession,
  deleteAuthSession,
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMemberById,
  getRecentMatches,
  getDashboardStats,
} = require('../db/database');
const {
  extractBearerToken,
  requireAuth,
  requireAdmin,
} = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/auth/login -> PostgreSQL doğrulaması + oturum token'ı üretimi
router.post('/auth/login', async (req, res) => {
  try {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '').trim();

    if (!username || !password) {
      return res
        .status(400)
        .json({ ok: false, error: 'Kullanıcı adı ve şifre alanları zorunludur.' });
    }

    const member = await authenticateMember(username, password);
    if (!member) {
      return res
        .status(401)
        .json({ ok: false, error: 'Kullanıcı adı veya şifre hatalı.' });
    }

    const token = await createAuthSession(member.id);
    return res.json({ ok: true, member, token });
  } catch (err) {
    console.error('[POST /api/auth/login] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Giriş kontrolü sırasında sunucu hatası.' });
  }
});

// POST /api/auth/logout -> Token kaydını auth_sessions tablosundan siler
router.post('/auth/logout', async (req, res) => {
  try {
    const token = extractBearerToken(req);
    if (token) {
      await deleteAuthSession(token);
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error('[POST /api/auth/logout] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Çıkış işlemi sırasında hata oluştu.' });
  }
});

// GET /api/auth/me -> Aktif token'a ait güncel kullanıcı bilgisini döndürür
router.get('/auth/me', requireAuth, (req, res) => {
  return res.json({ ok: true, member: req.user });
});

// GET /api/members -> SADECE ADMIN tüm üyeleri listeleyebilir
router.get('/members', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const members = await getAllMembers();
    return res.json({ ok: true, members });
  } catch (err) {
    console.error('[GET /api/members] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Üyeler listelenemedi.' });
  }
});

// GET /api/members/:id -> Admin tüm üyelere, normal üye YALNIZCA kendi ID'sine erişebilir
router.get('/members/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ ok: false, error: 'Geçersiz üye kimliği.' });
    }

    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({
        ok: false,
        error: 'Yalnızca kendi profil bilgilerinize erişebilirsiniz.',
      });
    }

    const member = await getMemberById(id);
    if (!member) {
      return res.status(404).json({ ok: false, error: 'Üye kaydı bulunamadı.' });
    }

    return res.json({ ok: true, member });
  } catch (err) {
    console.error('[GET /api/members/:id] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Üye bilgisi getirilemedi.' });
  }
});

// POST /api/members -> Yeni üye kaydı (her zaman role = 'user' olarak oluşturulur) + token döner
router.post('/members', async (req, res) => {
  try {
    const {
      username,
      password,
      ad_soyad,
      yas,
      dogum_tarihi,
      profil_resmi,
      adres,
      telefon,
      favori_tur,
      eski_uyelik_notu,
    } = req.body || {};

    const cleanUsername = String(username || '').trim();
    const cleanPassword = String(password || '').trim();
    const cleanAdSoyad = String(ad_soyad || '').trim();
    const numericYas = Number(yas);
    const cleanDogum = String(dogum_tarihi || '').trim();
    const cleanResim =
      String(profil_resmi || '').trim() ||
      `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(cleanUsername || 'CineUser')}`;
    const cleanAdres = String(adres || '').trim();
    const cleanTelefon = String(telefon || '').trim();

    if (
      !cleanUsername ||
      !cleanPassword ||
      !cleanAdSoyad ||
      !Number.isFinite(numericYas) ||
      numericYas < 10 ||
      numericYas > 120 ||
      !cleanDogum ||
      !cleanAdres ||
      !cleanTelefon
    ) {
      return res.status(400).json({
        ok: false,
        error:
          'Lütfen tüm zorunlu alanları (kullanıcı adı, şifre, ad soyad, geçerli yaş, doğum tarihi, adres, telefon) doldurun.',
      });
    }

    const member = await createMember({
      username: cleanUsername,
      password: cleanPassword,
      ad_soyad: cleanAdSoyad,
      yas: numericYas,
      dogum_tarihi: cleanDogum,
      profil_resmi: cleanResim,
      adres: cleanAdres,
      telefon: cleanTelefon,
      favori_tur: String(favori_tur || 'Bilim Kurgu').trim(),
      eski_uyelik_notu: String(eski_uyelik_notu || 'Misafir').trim(),
    });

    const token = await createAuthSession(member.id);
    return res.status(201).json({ ok: true, member, token });
  } catch (err) {
    if (err.code === '23505') {
      return res
        .status(409)
        .json({ ok: false, error: 'Bu kullanıcı adı zaten kayıtlı. Farklı bir kullanıcı adı seçin.' });
    }
    console.error('[POST /api/members] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Yeni üye kaydı oluşturulamadı.' });
  }
});

// PUT /api/members/:id -> Admin tüm üyeleri, normal üye YALNIZCA kendi ID'sini güncelleyebilir
router.put('/members/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ ok: false, error: 'Geçersiz üye kimliği.' });
    }

    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({
        ok: false,
        error: 'Yalnızca kendi profil bilgilerinizi güncelleyebilirsiniz.',
      });
    }

    const {
      ad_soyad,
      yas,
      dogum_tarihi,
      profil_resmi,
      adres,
      telefon,
      favori_tur,
      eski_uyelik_notu,
    } = req.body || {};

    const cleanAdSoyad = String(ad_soyad || '').trim();
    const numericYas = Number(yas);
    const cleanDogum = String(dogum_tarihi || '').trim();
    const cleanResim = String(profil_resmi || '').trim();
    const cleanAdres = String(adres || '').trim();
    const cleanTelefon = String(telefon || '').trim();

    if (
      !cleanAdSoyad ||
      !Number.isFinite(numericYas) ||
      numericYas < 10 ||
      numericYas > 120 ||
      !cleanDogum ||
      !cleanResim ||
      !cleanAdres ||
      !cleanTelefon
    ) {
      return res.status(400).json({
        ok: false,
        error: 'Güncelleme için tüm alanlar geçerli şekilde doldurulmalıdır.',
      });
    }

    const updated = await updateMember(id, {
      ad_soyad: cleanAdSoyad,
      yas: numericYas,
      dogum_tarihi: cleanDogum,
      profil_resmi: cleanResim,
      adres: cleanAdres,
      telefon: cleanTelefon,
      favori_tur: String(favori_tur || 'Bilim Kurgu').trim(),
      eski_uyelik_notu: eski_uyelik_notu ? String(eski_uyelik_notu).trim() : undefined,
    });

    if (!updated) {
      return res.status(404).json({ ok: false, error: 'Güncellenecek üye bulunamadı.' });
    }

    return res.json({ ok: true, member: updated });
  } catch (err) {
    console.error('[PUT /api/members/:id] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Üye bilgileri güncellenemedi.' });
  }
});

// DELETE /api/members/:id -> SADECE ADMIN üye silebilir (kendi kendini silemez)
router.delete('/members/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ ok: false, error: 'Geçersiz üye kimliği.' });
    }

    if (req.user.id === id) {
      return res.status(400).json({
        ok: false,
        error: 'Yönetici kendi hesabını silemez.',
      });
    }

    const deleted = await deleteMemberById(id);
    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'Silinecek üye bulunamadı.' });
    }

    return res.json({ ok: true, deleted });
  } catch (err) {
    console.error('[DELETE /api/members/:id] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Üye silinemedi.' });
  }
});

// GET /api/matches/recent -> Giriş yapmış tüm kullanıcılar görebilir (kişisel üye verisi içermez)
router.get('/matches/recent', requireAuth, async (_req, res) => {
  try {
    const matches = await getRecentMatches(20);
    return res.json({ ok: true, matches });
  } catch (err) {
    console.error('[GET /api/matches/recent] Hata:', err);
    return res.status(500).json({ ok: false, error: 'Eşleşme geçmişi getirilemedi.' });
  }
});

// GET /api/stats -> Giriş yapmış tüm kullanıcılar genel istatistikleri görebilir
router.get('/stats', requireAuth, async (_req, res) => {
  try {
    const stats = await getDashboardStats();
    return res.json({ ok: true, stats });
  } catch (err) {
    console.error('[GET /api/stats] Hata:', err);
    return res.status(500).json({ ok: false, error: 'İstatistikler alınamadı.' });
  }
});

module.exports = router;
