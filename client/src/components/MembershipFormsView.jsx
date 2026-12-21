import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  Crown,
  Database,
  Download,
  Info,
  KeyRound,
  LogOut,
  Save,
  ShieldCheck,
  Trash2,
  User,
  UserPlus,
} from 'lucide-react';
import { authFetch } from '../lib/api';

const AVATAR_PRESETS = [
  {
    label: 'Sinema 1',
    url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=SinefilBir',
  },
  {
    label: 'Sinema 2',
    url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=YonetmenIki',
  },
  {
    label: 'Sinema 3',
    url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=OyuncuUc',
  },
  {
    label: 'Sinema 4',
    url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=SenaristDort',
  },
];

const FAVORITE_GENRES = [
  'Bilim Kurgu',
  'Aksiyon',
  'Dram',
  'Komedi',
  'Korku',
  'Animasyon',
  'Gerilim',
  'Romantik',
  'Macera',
];

export default function MembershipFormsView({
  loggedInMember,
  onMemberUpdated,
  onLogout,
}) {
  const isAdmin = loggedInMember?.role === 'admin';

  // Form 1 (Sadece Admin): Yeni Üye Kayıt Durumu (Kriter 26)
  const [form1, setForm1] = useState({
    username: '',
    password: '',
    ad_soyad: '',
    yas: '22',
    dogum_tarihi: '2004-06-15',
    profil_resmi: AVATAR_PRESETS[0].url,
    adres: '',
    telefon: '',
    favori_tur: 'Bilim Kurgu',
  });
  const [form1Loading, setForm1Loading] = useState(false);
  const [form1Message, setForm1Message] = useState(null);

  // Form 2: Veritabanından Veri Çekme ve Düzenleme Durumu
  const [membersList, setMembersList] = useState([]);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [form2, setForm2] = useState({
    id: null,
    username: '',
    role: 'user',
    ad_soyad: '',
    yas: '',
    dogum_tarihi: '',
    profil_resmi: '',
    adres: '',
    telefon: '',
    favori_tur: 'Bilim Kurgu',
  });
  const [form2Loading, setForm2Loading] = useState(false);
  const [form2Saving, setForm2Saving] = useState(false);
  const [form2Deleting, setForm2Deleting] = useState(false);
  const [form2Message, setForm2Message] = useState(null);

  // Admin ise tüm üye listesini çek
  const loadMembersList = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const res = await authFetch('/api/members');
      if (!res.ok) return;
      const data = await res.json();
      const list = data.members || [];
      setMembersList(list);
      setSelectedMemberId((prev) =>
        list.some((m) => String(m.id) === String(prev))
          ? prev
          : list[0]
          ? String(list[0].id)
          : ''
      );
    } catch {
      // Sessiz hata yönetimi
    }
  }, [isAdmin]);

  useEffect(() => {
    loadMembersList();
  }, [loadMembersList]);

  // Form 1 (Sadece Admin): Yeni Üye Ekle
  const handleForm1Submit = async (e) => {
    e.preventDefault();
    setForm1Loading(true);
    setForm1Message(null);
    try {
      const res = await authFetch('/api/members', {
        method: 'POST',
        body: JSON.stringify(form1),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setForm1Message({ type: 'error', text: data.error || 'Kayıt eklenemedi.' });
      } else {
        setForm1Message({
          type: 'success',
          text: `"${data.member.ad_soyad}" (#${data.member.id}, rol: user) PostgreSQL veritabanına eklendi!`,
        });
        setForm1({
          username: '',
          password: '',
          ad_soyad: '',
          yas: '22',
          dogum_tarihi: '2004-06-15',
          profil_resmi: AVATAR_PRESETS[0].url,
          adres: '',
          telefon: '',
          favori_tur: 'Bilim Kurgu',
        });
        await loadMembersList();
        setSelectedMemberId(String(data.member.id));
      }
    } catch {
      setForm1Message({ type: 'error', text: 'Sunucuya bağlanılamadı.' });
    } finally {
      setForm1Loading(false);
    }
  };

  // Form 2: Veritabanından Seçilen Üyenin (veya Normal Üye için Kendi Kaydının) Alanlarını Çek
  const handleFetchToForm2 = async () => {
    const targetId = isAdmin ? selectedMemberId : loggedInMember?.id;
    if (!targetId) return;

    setForm2Loading(true);
    setForm2Message(null);
    try {
      const res = await authFetch(`/api/members/${targetId}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setForm2Message({ type: 'error', text: data.error || 'Kayıt çekilemedi.' });
      } else {
        const m = data.member;
        setForm2({
          id: m.id,
          username: m.username,
          role: m.role,
          ad_soyad: m.ad_soyad,
          yas: String(m.yas),
          dogum_tarihi: m.dogum_tarihi,
          profil_resmi: m.profil_resmi,
          adres: m.adres,
          telefon: m.telefon,
          favori_tur: m.favori_tur || 'Bilim Kurgu',
        });
        setForm2Message({
          type: 'success',
          text: `#${m.id} (${m.ad_soyad}) kaydının text, sayı, tarih, resim, adres ve telefon alanları veritabanından Form 2'ye çekildi.`,
        });
      }
    } catch {
      setForm2Message({ type: 'error', text: 'Veri çekme sırasında ağ hatası oluştu.' });
    } finally {
      setForm2Loading(false);
    }
  };

  // Form 2: Güncellenen Verileri PostgreSQL'e Kaydet
  const handleForm2Save = async (e) => {
    e.preventDefault();
    const targetId = isAdmin ? form2.id : loggedInMember?.id;
    if (!targetId || !form2.id) {
      setForm2Message({
        type: 'error',
        text: isAdmin
          ? 'Önce üstten bir kayıt seçip "Veritabanından Form 2\'ye Çek" butonuna basın.'
          : 'Önce "Bilgilerimi Veritabanından Çek" butonuna basarak mevcut verilerinizi yükleyin.',
      });
      return;
    }

    setForm2Saving(true);
    setForm2Message(null);
    try {
      const res = await authFetch(`/api/members/${targetId}`, {
        method: 'PUT',
        body: JSON.stringify({
          ad_soyad: form2.ad_soyad,
          yas: Number(form2.yas),
          dogum_tarihi: form2.dogum_tarihi,
          profil_resmi: form2.profil_resmi,
          adres: form2.adres,
          telefon: form2.telefon,
          favori_tur: form2.favori_tur,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setForm2Message({ type: 'error', text: data.error || 'Güncelleme başarısız.' });
      } else {
        setForm2Message({
          type: 'success',
          text: `"${data.member.ad_soyad}" kaydı PostgreSQL veritabanında başarıyla güncellendi!`,
        });
        if (loggedInMember && loggedInMember.id === data.member.id) {
          onMemberUpdated(data.member);
        }
        await loadMembersList();
      }
    } catch {
      setForm2Message({ type: 'error', text: 'Güncelleme sırasında bağlantı hatası oluştu.' });
    } finally {
      setForm2Saving(false);
    }
  };

  // Sadece Admin: Seçili Üyeyi Sil (Admin kendi kendini silemez)
  const handleDeleteMember = async () => {
    if (!isAdmin || !form2.id || form2.id === loggedInMember?.id) return;

    setForm2Deleting(true);
    setForm2Message(null);
    try {
      const res = await authFetch(`/api/members/${form2.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setForm2Message({ type: 'error', text: data.error || 'Üye silinemedi.' });
      } else {
        setForm2Message({
          type: 'success',
          text: `"${data.deleted.ad_soyad}" (@${data.deleted.username}) veritabanından silindi.`,
        });
        setForm2({
          id: null,
          username: '',
          role: 'user',
          ad_soyad: '',
          yas: '',
          dogum_tarihi: '',
          profil_resmi: '',
          adres: '',
          telefon: '',
          favori_tur: 'Bilim Kurgu',
        });
        await loadMembersList();
      }
    } catch {
      setForm2Message({ type: 'error', text: 'Silme işlemi sırasında hata oluştu.' });
    } finally {
      setForm2Deleting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-rose-400/70 focus:bg-white/[0.08]';

  return (
    <div className="flex flex-col gap-6">
      {/* BÖLÜM 1: AKTİF OTURUM & YETKİ DURUMU (Kriter 21) */}
      <section className="glass-card cm-border-cyan rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <KeyRound className="h-4 w-4" />
              <span>Üyelik Oturumu &amp; Rol Bazlı Yetkilendirme (RBAC)</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              {isAdmin ? 'Yönetici (Admin) Kontrol Paneli' : 'Kişisel Üyelik Hesabım'}
            </h2>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
              isAdmin
                ? 'border border-amber-400/45 bg-gradient-to-r from-amber-500/20 to-purple-600/25 text-amber-200'
                : 'border border-cyan-400/35 bg-cyan-500/15 text-cyan-200'
            }`}
          >
            {isAdmin ? <Crown className="h-3.5 w-3.5 text-amber-300" /> : <User className="h-3.5 w-3.5" />}
            <span>Yetki: {isAdmin ? 'Yönetici (Admin)' : 'Standart Üye (User)'}</span>
          </span>
        </div>

        {loggedInMember && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4">
            <div className="flex items-center gap-3.5">
              <img
                src={loggedInMember.profil_resmi}
                alt={loggedInMember.ad_soyad}
                className="h-14 w-14 rounded-2xl border border-emerald-400/40 bg-black/30 object-cover"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  <span>PostgreSQL Token Oturumu Doğrulandı</span>
                </div>
                <p className="font-display text-lg font-bold text-white">
                  {loggedInMember.ad_soyad}{' '}
                  <span className="text-xs font-normal text-slate-300">
                    (@{loggedInMember.username})
                  </span>
                </p>
                <p className="text-xs text-slate-300">
                  Favori Tür: <b>{loggedInMember.favori_tur}</b> • Tel: {loggedInMember.telefon}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
            >
              <LogOut className="h-4 w-4" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        )}
      </section>

      {/* FORM ALANI: ADMIN İÇİN FORM 1 + FORM 2 | NORMAL ÜYE İÇİN SADECE KİŞİSEL PROFİL (FORM 2) */}
      <div className="flex flex-wrap gap-6">
        {/* SADECE ADMIN: FORM 1 — YENİ ÜYE KAYIT FORMU (Kriter 26) */}
        {isAdmin && (
          <section className="glass-card cm-border-rose flex-1 min-w-[300px] rounded-3xl p-5 sm:p-6">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                <UserPlus className="h-4 w-4" />
                <span>Form 1 — Yeni Kayıt (Admin)</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                PostgreSQL&apos;e Yeni Üye Ekle
              </h3>
            </div>

            <form onSubmit={handleForm1Submit} className="space-y-3.5">
              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[140px]">
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Kullanıcı Adı
                  </label>
                  <input
                    type="text"
                    value={form1.username}
                    onChange={(e) => setForm1({ ...form1, username: e.target.value })}
                    placeholder="orn. deniz_k"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="flex-1 min-w-[140px]">
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Şifre
                  </label>
                  <input
                    type="password"
                    value={form1.password}
                    onChange={(e) => setForm1({ ...form1, password: e.target.value })}
                    placeholder="••••••"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Ad Soyad (Text)
                </label>
                <input
                  type="text"
                  value={form1.ad_soyad}
                  onChange={(e) => setForm1({ ...form1, ad_soyad: e.target.value })}
                  placeholder="Örn. Deniz Karaca"
                  className={inputClass}
                  required
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="w-28">
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Yaş (Sayı)
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={120}
                    value={form1.yas}
                    onChange={(e) => setForm1({ ...form1, yas: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
                <div className="flex-1 min-w-[150px]">
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Doğum Tarihi (Tarih)
                  </label>
                  <input
                    type="date"
                    value={form1.dogum_tarihi}
                    onChange={(e) => setForm1({ ...form1, dogum_tarihi: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[150px]">
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={form1.telefon}
                    onChange={(e) => setForm1({ ...form1, telefon: e.target.value })}
                    placeholder="0532 000 00 00"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="flex-1 min-w-[140px]">
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Favori Film Türü
                  </label>
                  <select
                    value={form1.favori_tur}
                    onChange={(e) => setForm1({ ...form1, favori_tur: e.target.value })}
                    className={`${inputClass} bg-[#141422]`}
                  >
                    {FAVORITE_GENRES.map((g) => (
                      <option key={g} value={g} className="bg-[#141422] text-white">
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Profil Resmi URL (Resim)
                </label>
                <input
                  type="url"
                  value={form1.profil_resmi}
                  onChange={(e) => setForm1({ ...form1, profil_resmi: e.target.value })}
                  placeholder="https://..."
                  className={inputClass}
                  required
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {AVATAR_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setForm1({ ...form1, profil_resmi: preset.url })}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition ${
                        form1.profil_resmi === preset.url
                          ? 'border-rose-400 bg-rose-500/20 text-white'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label}
                        className="h-4 w-4 rounded-full"
                      />
                      <span>{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Adres
                </label>
                <textarea
                  rows={2}
                  value={form1.adres}
                  onChange={(e) => setForm1({ ...form1, adres: e.target.value })}
                  placeholder="Mahalle, Cadde, İlçe / Şehir"
                  className={inputClass}
                  required
                />
              </div>

              {form1Message && (
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                    form1Message.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                      : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                  }`}
                >
                  {form1Message.text}
                </div>
              )}

              <button
                type="submit"
                disabled={form1Loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
              >
                <UserPlus className="h-4 w-4" />
                <span>{form1Loading ? 'Kaydediliyor...' : "Form 1'i Veritabanına Kaydet"}</span>
              </button>
            </form>
          </section>
        )}

        {/* FORM 2 — ADMIN TÜM ÜYELERİ YÖNETİR | NORMAL ÜYE SADECE KENDİ PROFİLİNİ ÇEKER/GÜNCELLER */}
        <section className="glass-card cm-border-emerald flex-1 min-w-[300px] rounded-3xl p-5 sm:p-6">
          <div className="mb-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Database className="h-4 w-4" />
              <span>
                {isAdmin
                  ? 'Form 2 — Veritabanından Veri Çekme & Yönetim'
                  : 'Kişisel Profilim (Form 2)'}
              </span>
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              {isAdmin
                ? "Kayıt Seç, Form 2'ye Çek & Güncelle"
                : 'Bilgilerimi Veritabanından Çek & Güncelle'}
            </h3>
          </div>

          {/* Admin: Üye seçim dropdown + Çek butonu | Normal üye: Sadece kendi kaydını çek butonu */}
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3">
            {isAdmin ? (
              <>
                <select
                  value={selectedMemberId}
                  onChange={(e) => setSelectedMemberId(e.target.value)}
                  className="flex-1 min-w-[160px] rounded-xl border border-white/15 bg-[#121220] px-3 py-2 text-xs font-medium text-white outline-none"
                >
                  {membersList.length === 0 ? (
                    <option value="">Kayıt bulunamadı</option>
                  ) : (
                    membersList.map((m) => (
                      <option key={m.id} value={m.id} className="bg-[#121220] text-white">
                        #{m.id} — {m.ad_soyad} (@{m.username} • {m.role})
                      </option>
                    ))
                  )}
                </select>

                <button
                  type="button"
                  onClick={handleFetchToForm2}
                  disabled={form2Loading || !selectedMemberId}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 active:scale-95 disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{form2Loading ? 'Çekiliyor...' : "Veritabanından Form 2'ye Çek"}</span>
                </button>
              </>
            ) : (
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-emerald-100">
                  Aktif Profil: <b>{loggedInMember?.ad_soyad}</b> (@{loggedInMember?.username})
                </span>
                <button
                  type="button"
                  onClick={handleFetchToForm2}
                  disabled={form2Loading}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 active:scale-95 disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    {form2Loading ? 'Çekiliyor...' : 'Bilgilerimi Veritabanından Çek'}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Form 2 Alanları (Text, Sayı, Tarih, Resim + Önizleme, Adres, Telefon) */}
          <form onSubmit={handleForm2Save} className="space-y-3.5">
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-black/30 p-3">
              {form2.profil_resmi ? (
                <img
                  src={form2.profil_resmi}
                  alt={form2.ad_soyad || 'Profil Önizleme'}
                  className="h-16 w-16 rounded-2xl border-2 border-emerald-400/50 bg-white/5 object-cover shrink-0"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-dashed border-white/20 text-[10px] text-slate-500 text-center p-1">
                  Resim Önizleme
                </div>
              )}
              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-xs font-semibold text-emerald-200">
                  Profil Resmi (Resim URL)
                </label>
                <input
                  type="url"
                  value={form2.profil_resmi}
                  onChange={(e) => setForm2({ ...form2, profil_resmi: e.target.value })}
                  placeholder="Veritabanından çekilen resim URL'si..."
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Ad Soyad (Text)
              </label>
              <input
                type="text"
                value={form2.ad_soyad}
                onChange={(e) => setForm2({ ...form2, ad_soyad: e.target.value })}
                placeholder="Veritabanından çekilecek..."
                className={inputClass}
                required
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="w-28">
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Yaş (Sayı)
                </label>
                <input
                  type="number"
                  min={10}
                  max={120}
                  value={form2.yas}
                  onChange={(e) => setForm2({ ...form2, yas: e.target.value })}
                  className={inputClass}
                  required
                />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Doğum Tarihi (Tarih)
                </label>
                <input
                  type="date"
                  value={form2.dogum_tarihi}
                  onChange={(e) => setForm2({ ...form2, dogum_tarihi: e.target.value })}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex-1 min-w-[150px]">
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Telefon (Telefon)
                </label>
                <input
                  type="tel"
                  value={form2.telefon}
                  onChange={(e) => setForm2({ ...form2, telefon: e.target.value })}
                  placeholder="05XX XXX XX XX"
                  className={inputClass}
                  required
                />
              </div>
              <div className="flex-1 min-w-[140px]">
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Favori Tür
                </label>
                <select
                  value={form2.favori_tur}
                  onChange={(e) => setForm2({ ...form2, favori_tur: e.target.value })}
                  className={`${inputClass} bg-[#141422]`}
                >
                  {FAVORITE_GENRES.map((g) => (
                    <option key={g} value={g} className="bg-[#141422] text-white">
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Adres (Adres)
              </label>
              <textarea
                rows={2}
                value={form2.adres}
                onChange={(e) => setForm2({ ...form2, adres: e.target.value })}
                placeholder="Veritabanından çekilen adres..."
                className={inputClass}
                required
              />
            </div>

            {form2Message && (
              <div
                className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                  form2Message.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                    : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                }`}
              >
                {form2Message.type === 'success' && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                )}
                <span>{form2Message.text}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="submit"
                disabled={form2Saving || !form2.id}
                className="flex flex-1 min-w-[180px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3 text-sm font-bold text-slate-950 shadow-glow-emerald transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>
                  {form2Saving
                    ? 'Güncelleniyor...'
                    : isAdmin
                    ? 'Form 2 Değişikliklerini Kaydet'
                    : 'Profil Bilgilerimi Güncelle'}
                </span>
              </button>

              {isAdmin && form2.id && form2.id !== loggedInMember?.id && (
                <button
                  type="button"
                  onClick={handleDeleteMember}
                  disabled={form2Deleting}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-rose-500/45 bg-rose-500/15 px-4 py-3 text-xs font-bold text-rose-200 transition hover:bg-rose-500/30 active:scale-95 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>{form2Deleting ? 'Siliniyor...' : 'Üyeyi Sil'}</span>
                </button>
              )}
            </div>
          </form>
        </section>

        {/* NORMAL ÜYE BİLGİ KUTUSU */}
        {!isAdmin && (
          <aside className="glass-card cm-border-amber w-full rounded-2xl p-4 flex items-start gap-3">
            <Info className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
            <div className="text-xs leading-relaxed text-amber-100/90">
              <p className="font-semibold text-amber-200">Yetki Bilgilendirmesi</p>
              <p className="mt-1">
                Üye yönetimi ve tüm kayıtların düzenlenmesi yalnızca <b>Yönetici (admin)</b>{' '}
                hesabına açıktır. Bu ekrandan yalnızca kendi profil bilgilerinizi veritabanından
                çekebilir ve güncelleyebilirsiniz.
              </p>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
