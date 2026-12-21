import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Crown, Film, Loader2, Play, Sparkles, Users } from 'lucide-react';

export default function LobbyView({ room, currentClientId, onStart, starting, error }) {
  const [copied, setCopied] = useState(false);

  const isHost = room.hostClientId === currentClientId;
  const onlineUsers = room.users.filter((u) => u.isOnline);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(room.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API desteklenmeyen ortamlarda yedek yöntem
      const el = document.createElement('textarea');
      el.value = room.code;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="glass-card relative w-full overflow-hidden rounded-3xl p-6 sm:p-8"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-rose-500/20 blur-3xl" />

        {/* Üst Bilgi ve Oda Kodu */}
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
            <Film className="h-3.5 w-3.5" />
            <span>Kategori: {room.genreName}</span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
            Lobi Hazır! Arkadaşlarını Davet Et
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Aşağıdaki 6 haneli oda kodunu paylaş; herkes bağlandığında aynı filmlerle başlayacaksınız.
          </p>

          {/* Büyük Oda Kodu Kutusu */}
          <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-white/15 bg-black/35 p-5 shadow-inner">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              ODA KODU
            </span>
            <div className="font-display text-5xl font-extrabold tracking-[0.28em] text-white sm:text-6xl pl-[0.28em]">
              {room.code}
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className={`mt-1 inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition active:scale-95 ${
                copied
                  ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/[0.12]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Oda Kodu Kopyalandı!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Kodu Kopyala</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Katılımcı Listesi */}
        <div className="relative z-10 mt-8">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Users className="h-4 w-4 text-rose-400" />
              <span>Katılımcılar</span>
            </div>
            <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs font-medium text-slate-300">
              {onlineUsers.length} aktif / {room.users.length} toplam
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <AnimatePresence initial={false}>
              {room.users.map((user) => {
                const isSelf = user.clientId === currentClientId;
                const initial = (user.username || '?').slice(0, 1).toUpperCase();
                return (
                  <motion.div
                    key={user.clientId}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
                      isSelf
                        ? 'border-rose-500/35 bg-rose-500/10'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/80 to-amber-500/80 font-display text-base font-bold text-white">
                        {initial}
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#12121d] ${
                            user.isOnline ? 'bg-emerald-400' : 'bg-slate-500'
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {user.username}
                          {isSelf && (
                            <span className="ml-1.5 text-xs font-normal text-rose-300">(Sen)</span>
                          )}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {user.isOnline ? 'Lobide hazır' : 'Bağlantı bekleniyor'}
                        </p>
                      </div>
                    </div>

                    {user.isHost && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                        <Crown className="h-3 w-3" />
                        <span>Oda Sahibi</span>
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {error && (
          <div className="relative z-10 mt-5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs font-medium text-rose-200">
            {error}
          </div>
        )}

        {/* Başlat Alanı */}
        <div className="relative z-10 mt-8 border-t border-white/10 pt-6">
          {isHost ? (
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                disabled={starting}
                className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 py-4 text-base font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {starting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Filmler Yükleniyor...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 fill-white" />
                    <span>Kaydırmayı Başlat</span>
                  </>
                )}
              </button>
              {room.users.length === 1 && (
                <p className="text-center text-xs text-slate-400">
                  İpucu: Farklı bir tarayıcı sekmesinden aynı oda koduna katılarak çoklu eşleşmeyi
                  test edebilir veya tek başına da başlatabilirsin.
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-slate-300">
              <Sparkles className="h-4 w-4 animate-pulse text-amber-400" />
              <span>Oda sahibinin oturumu başlatması bekleniyor...</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
