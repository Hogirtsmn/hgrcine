import React, { useState, useEffect, useCallback } from 'react';
import {
  Activity,
  Database,
  DoorOpen,
  Heart,
  Lock,
  RefreshCw,
  Star,
  Users,
} from 'lucide-react';
import { authFetch } from '../lib/api';

export default function DatabaseStatsView({ loggedInMember }) {
  const isAdmin = loggedInMember?.role === 'admin';

  const [stats, setStats] = useState({
    roomsCount: 0,
    membersCount: 0,
    matchesCount: 0,
    onlineUsersCount: 0,
  });
  const [members, setMembers] = useState([]);
  const [recentMatches, setRecentMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const profilePromise = isAdmin
        ? authFetch('/api/members')
        : authFetch(`/api/members/${loggedInMember.id}`);

      const [statsRes, profileRes, matchesRes] = await Promise.all([
        authFetch('/api/stats'),
        profilePromise,
        authFetch('/api/matches/recent'),
      ]);

      if (statsRes.ok) {
        const statsJson = await statsRes.json();
        if (statsJson?.ok && statsJson.stats) {
          setStats(statsJson.stats);
        }
      }

      if (!profileRes.ok) {
        const errData = await profileRes.json().catch(() => ({}));
        throw new Error(errData.error || 'Üye kayıtları yüklenemedi.');
      }

      const profileJson = await profileRes.json();
      if (isAdmin) {
        setMembers(profileJson.members || []);
      } else {
        setMembers(profileJson.member ? [profileJson.member] : []);
      }

      if (matchesRes.ok) {
        const matchesJson = await matchesRes.json();
        setRecentMatches(matchesJson.matches || []);
      }
    } catch (err) {
      setError(err.message || 'Veritabanı verileri alınamadı.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, loggedInMember?.id]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  return (
    <div className="flex w-full flex-col gap-6">
      {/* 1. Üst Geniş Canlı PostgreSQL İstatistik Şeridi */}
      <section className="glass-card cm-border-cyan rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Activity className="h-4 w-4" />
              <span>HGRCine Platform Özeti</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Canlı İstatistikler
            </h2>
          </div>

          <button
            type="button"
            onClick={fetchAllData}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/15 active:scale-95"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Verileri Yenile</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-3.5">
          <div className="flex flex-1 min-w-[160px] items-center gap-3.5 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-white">
                {stats.membersCount}
              </div>
              <div className="text-xs text-cyan-200/90">Kayıtlı Üye</div>
            </div>
          </div>

          <div className="flex flex-1 min-w-[160px] items-center gap-3.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <DoorOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-white">
                {stats.roomsCount}
              </div>
              <div className="text-xs text-amber-200/90">Açılan Oda</div>
            </div>
          </div>

          <div className="flex flex-1 min-w-[160px] items-center gap-3.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
              <Heart className="h-5 w-5 fill-rose-400" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-white">
                {stats.matchesCount}
              </div>
              <div className="text-xs text-rose-200/90">Film Eşleşmesi</div>
            </div>
          </div>

          <div className="flex flex-1 min-w-[160px] items-center gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-white">
                {stats.onlineUsersCount}
              </div>
              <div className="text-xs text-emerald-200/90">Aktif Oda Katılımcısı</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kayıtlı Sinema Üyeleri Tablosu (Kriter 3, 4, 8, 9, 10, 11 — parantezsiz temiz başlıklar) */}
      <section className="glass-card cm-border-rose rounded-3xl p-5 sm:p-6">
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
            <Database className="h-4 w-4" />
            <span>{isAdmin ? 'Yönetici Görünümü' : 'Kişisel Profil Kaydı'}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            {isAdmin ? 'Kayıtlı Sinema Üyeleri Tablosu' : 'Kendi Profil Özeti'}
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Platforma kayıtlı üyeler ve güncel durumları
          </p>
        </div>

        {!isAdmin && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-xs text-cyan-100">
            <Lock className="h-4 w-4 shrink-0 text-cyan-300" />
            <span>
              Gizlilik koruması aktiftir: Yalnızca kendi profil kaydınızı ve ortak film
              eşleşmelerini görüntülüyorsunuz. Diğer üyelerin kişisel bilgileri yalnızca{' '}
              <b>Yönetici</b> hesabına açıktır.
            </span>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs text-rose-200">
            {error}
          </div>
        )}

        <div className="cm-db-table-wrap">
          <table className="cm-db-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Üye</th>
                <th>Favori Tür &amp; Adres</th>
                <th>Telefon</th>
                <th>Üyelik Durumu</th>
                <th>Yaş / Doğum</th>
              </tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-slate-400">
                    {loading ? 'Kayıtlar yükleniyor...' : 'Henüz kayıt bulunmuyor.'}
                  </td>
                </tr>
              ) : (
                members.map((m) => (
                  <tr key={m.id}>
                    <td className="font-mono text-xs text-slate-400">#{m.id}</td>
                    <td>
                      <div className="flex items-end gap-2.5">
                        <img
                          src={m.profil_resmi}
                          alt={m.ad_soyad}
                          className="h-9 w-9 rounded-lg border border-white/15 bg-black/30 object-cover shrink-0"
                        />
                        <div className="leading-tight">
                          <b className="text-white block">{m.ad_soyad}</b>
                          <span className="text-[11px] text-rose-300">
                            <b>@{m.username}</b>{' '}
                            <span className="text-[10px] text-amber-300">
                              ({m.role === 'admin' ? 'Admin' : 'Üye'})
                            </span>
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <i className="text-amber-200 block">{m.favori_tur}</i>
                      <i className="text-xs text-slate-400">{m.adres}</i>
                    </td>
                    <td>
                      <u className="text-cyan-300 decoration-cyan-400/70 underline-offset-4">
                        {m.telefon}
                      </u>
                    </td>
                    <td>
                      <s className="text-rose-300/90 block text-xs">Misafir</s>
                      <span className="text-xs font-semibold text-emerald-300">
                        {m.role === 'admin' ? 'Yönetici Üyeliği' : 'Normal Site Üyeliği'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap text-xs text-slate-300">
                      {m.yas} yaş ({m.dogum_tarihi})
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* 3. Son Eşleşen Filmler Arşivi Tablosu */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-white">
            <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
            <span>Son Eşleşen Filmler Arşivi</span>
          </div>
          <div className="cm-db-table-wrap">
            <table className="cm-db-table">
              <thead>
                <tr>
                  <th>Oda Kodu</th>
                  <th>Film Adı</th>
                  <th>Kategori</th>
                  <th>Puan</th>
                  <th>Eşleşme Durumu</th>
                </tr>
              </thead>
              <tbody>
                {recentMatches.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-xs text-slate-400">
                      Henüz kaydedilmiş bir film eşleşmesi yok. &quot;Kaydır &amp; Eşleş&quot;
                      sekmesinden bir oda başlatıp film beğendiğinizde burada anında listelenir.
                    </td>
                  </tr>
                ) : (
                  recentMatches.map((entry) => (
                    <tr key={`${entry.roomCode}-${entry.movieId}`}>
                      <td className="font-display font-bold tracking-widest text-amber-300">
                        <u>{entry.roomCode}</u>
                      </td>
                      <td>
                        <b className="text-white">{entry.movie?.title}</b>{' '}
                        <span className="text-xs text-slate-400">({entry.movie?.releaseYear})</span>
                      </td>
                      <td>
                        <i className="text-slate-300">{entry.genreName}</i>
                      </td>
                      <td>
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {entry.movie?.rating ?? '—'}
                        </span>
                      </td>
                      <td>
                        <s className="text-rose-300 text-xs">Kararsız</s>{' '}
                        <span className="text-emerald-300 text-xs font-semibold">
                          Eşleşti
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
