import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  KeyRound,
  Lock,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import { SERVER_URL } from '../lib/socket';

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

export default function AuthGateView({ onAuthSuccess }) {
  const [tab, setTab] = useState('login'); // 'login' | 'register'

  // Giriş Yap durumu
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Kayıt Ol durumu
  const [registerForm, setRegisterForm] = useState({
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
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch(`${SERVER_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername.trim(),
          password: loginPassword.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setLoginError(data.error || 'Kullanıcı adı veya şifre hatalı.');
        return;
      }

      onAuthSuccess({ member: data.member, token: data.token });
    } catch {
      setLoginError('Sunucuya bağlanılamadı. Backend sunucusunun çalıştığından emin olun.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegisterLoading(true);
    setRegisterError('');
    setRegisterSuccess('');

    try {
      const res = await fetch(`${SERVER_URL}/api/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setRegisterError(data.error || 'Kayıt işlemi tamamlanamadı.');
        return;
      }

      setRegisterSuccess('Kayıt başarılı! HGRCine oturumunuz açılıyor...');
      setTimeout(() => {
        onAuthSuccess({ member: data.member, token: data.token });
      }, 650);
    } catch {
      setRegisterError('Sunucuya bağlanılamadı. Backend sunucusunun çalıştığından emin olun.');
    } finally {
      setRegisterLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-orange-500/20 bg-[#0d0707]/80 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-500 outline-none transition focus:border-orange-500/75 focus:bg-[#140a0a]/90 focus:ring-2 focus:ring-red-600/25';

  return (
    <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45 }}
        className={`relative w-full overflow-hidden rounded-3xl border border-orange-500/20 bg-[#100808]/75 backdrop-blur-xl shadow-[0_0_70px_-18px_rgba(220,38,38,0.45)] p-6 sm:p-8 transition-all duration-300 ${
          tab === 'register' ? 'max-w-xl' : 'max-w-md'
        }`}
      >
        {/* Arka plan halkalarıyla uyumlu kor-kırmızı / turuncu yumuşak parlama */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-red-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-44 w-44 rounded-full bg-orange-600/20 blur-3xl" />

        {/* Marka Başlığı & Slogan */}
        <div className="relative z-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-700 via-red-600 to-orange-500 shadow-[0_0_28px_-4px_rgba(234,88,12,0.7)] border border-orange-300/25">
            <Clapperboard className="h-7 w-7 text-white" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white">
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
              HGR
            </span>
            <span className="text-white">Cine</span>
          </h1>
          <p className="mt-2 font-display text-sm sm:text-base font-semibold tracking-wide text-amber-400">
            Kaydır. Eşleş. İzle.
          </p>
          <p className="mt-0.5 text-xs text-stone-400">
            Ortak film zevkini saniyeler içinde yakala.
          </p>
        </div>

        {/* 2 Sekme: Giriş Yap / Kayıt Ol */}
        <div className="relative z-10 mt-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-orange-500/20 bg-[#090404]/75 p-1.5">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setRegisterError('');
            }}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
              tab === 'login'
                ? 'bg-gradient-to-r from-red-700 via-red-600 to-orange-500 text-white shadow-[0_0_24px_-4px_rgba(234,88,12,0.65)]'
                : 'text-stone-400 hover:text-stone-100'
            }`}
          >
            <KeyRound className="h-4 w-4" />
            <span>Giriş Yap</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab('register');
              setLoginError('');
            }}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
              tab === 'register'
                ? 'bg-gradient-to-r from-red-700 via-red-600 to-orange-500 text-white shadow-[0_0_24px_-4px_rgba(234,88,12,0.65)]'
                : 'text-stone-400 hover:text-stone-100'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            <span>Kayıt Ol</span>
          </button>
        </div>

        {/* Sekme İçerikleri */}
        <div className="relative z-10 mt-6">
          <AnimatePresence mode="wait">
            {tab === 'login' ? (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleLogin}
                className="space-y-4"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Kullanıcı Adı
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => {
                        setLoginUsername(e.target.value);
                        setLoginError('');
                      }}
                      placeholder="Kullanıcı adınız"
                      className={`${inputClass} pl-10`}
                      autoComplete="username"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Şifre
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        setLoginError('');
                      }}
                      placeholder="••••••"
                      className={`${inputClass} pl-10`}
                      autoComplete="current-password"
                      required
                    />
                  </div>
                </div>

                {loginError && (
                  <div className="rounded-xl border border-rose-500/45 bg-rose-500/15 px-4 py-3 text-xs font-medium text-rose-200">
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_-4px_rgba(234,88,12,0.7)] transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
                >
                  <span>{loginLoading ? 'Doğrulanıyor...' : 'HGRCine’e Giriş Yap'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <div className="flex items-center justify-center gap-1.5 pt-2 text-center text-[11px] text-stone-400">
                  <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                  <span>PostgreSQL üyelik ve yönetici girişi desteklenir.</span>
                </div>
              </motion.form>
            ) : (
              <motion.form
                key="register-form"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleRegister}
                className="space-y-3.5"
              >
                <div className="flex flex-wrap gap-3">
                  <div className="flex-1 min-w-[160px]">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Kullanıcı Adı
                    </label>
                    <input
                      type="text"
                      value={registerForm.username}
                      onChange={(e) => {
                        setRegisterForm({ ...registerForm, username: e.target.value });
                        setRegisterError('');
                      }}
                      placeholder="orn. deniz_k"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="flex-1 min-w-[160px]">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Şifre
                    </label>
                    <input
                      type="password"
                      value={registerForm.password}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, password: e.target.value })
                      }
                      placeholder="••••••"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    value={registerForm.ad_soyad}
                    onChange={(e) =>
                      setRegisterForm({ ...registerForm, ad_soyad: e.target.value })
                    }
                    placeholder="Örn. Deniz Karaca"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="w-24">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Yaş
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={120}
                      value={registerForm.yas}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, yas: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="flex-1 min-w-[140px]">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Doğum Tarihi
                    </label>
                    <input
                      type="date"
                      value={registerForm.dogum_tarihi}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, dogum_tarihi: e.target.value })
                      }
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="flex-1 min-w-[140px]">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Favori Film Türü
                    </label>
                    <select
                      value={registerForm.favori_tur}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, favori_tur: e.target.value })
                      }
                      className={`${inputClass} bg-[#131320]`}
                    >
                      {FAVORITE_GENRES.map((g) => (
                        <option key={g} value={g} className="bg-[#131320] text-white">
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="flex-1 min-w-[160px]">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={registerForm.telefon}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, telefon: e.target.value })
                      }
                      placeholder="0532 000 00 00"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="flex-1 min-w-[180px]">
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Profil Resmi URL
                    </label>
                    <input
                      type="url"
                      value={registerForm.profil_resmi}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, profil_resmi: e.target.value })
                      }
                      placeholder="https://..."
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                {/* Hazır Avatar Seçenekleri + Canlı Önizleme */}
                <div className="flex flex-wrap items-center gap-2">
                  <img
                    src={registerForm.profil_resmi}
                    alt="Avatar Önizleme"
                    className="h-9 w-9 rounded-xl border border-orange-500/50 bg-black/40 object-cover"
                  />
                  {AVATAR_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        setRegisterForm({ ...registerForm, profil_resmi: preset.url })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                        registerForm.profil_resmi === preset.url
                          ? 'border-orange-500 bg-orange-500/20 text-white'
                          : 'border-white/10 bg-white/[0.04] text-stone-300 hover:bg-white/10'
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

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Adres
                  </label>
                  <textarea
                    rows={2}
                    value={registerForm.adres}
                    onChange={(e) =>
                      setRegisterForm({ ...registerForm, adres: e.target.value })
                    }
                    placeholder="Mahalle, Cadde, İlçe / Şehir"
                    className={inputClass}
                    required
                  />
                </div>

                {registerError && (
                  <div className="rounded-xl border border-rose-500/45 bg-rose-500/15 px-4 py-2.5 text-xs font-medium text-rose-200">
                    {registerError}
                  </div>
                )}

                {registerSuccess && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-500/15 px-4 py-2.5 text-xs font-medium text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{registerSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={registerLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-red-500 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_-4px_rgba(234,88,12,0.7)] transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{registerLoading ? 'Kayıt Oluşturuluyor...' : 'Kayıt Ol ve Başla'}</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
