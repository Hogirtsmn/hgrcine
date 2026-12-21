import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { socket, SERVER_URL } from './lib/socket';
import { authFetch } from './lib/api';
import {
  clearActiveSession,
  clearAuthSession,
  getOrCreateClientId,
  loadActiveSession,
  loadAuthSession,
  saveActiveSession,
  saveAuthSession,
} from './lib/session';
import MagicRings from './components/MagicRings';
import AuthGateView from './components/AuthGateView';
import SiteHeader from './components/SiteHeader';
import LeftMenu from './components/LeftMenu';
import RightPanel from './components/RightPanel';
import HomeView from './components/HomeView';
import LobbyView from './components/LobbyView';
import SwipeDeck from './components/SwipeDeck';
import MatchModal from './components/MatchModal';
import MatchesDrawer from './components/MatchesDrawer';
import DatabaseStatsView from './components/DatabaseStatsView';
import MembershipFormsView from './components/MembershipFormsView';
import TrailerDiscoverView from './components/TrailerDiscoverView';
import GenreQuizView from './components/GenreQuizView';

export default function App() {
  const clientId = useMemo(() => getOrCreateClientId(), []);

  // Aktif üye + token oturumu (sessionStorage)
  const [authSession, setAuthSession] = useState(() => loadAuthSession());
  const loggedInMember = authSession?.member || null;

  // Sol menüden seçilen aktif sayfa: 'swipe' | 'quiz' | 'discover' | 'database' | 'forms'
  const [activePage, setActivePage] = useState('swipe');

  // Sağ "HGRCine Hakkında" paneli varsayılan kapalı (tam ekran odak); "Hakkında" butonuyla açılıp kapanır
  const [showRightPanel, setShowRightPanel] = useState(false);

  // Film Türü Testi'nden "Bu Türle Hemen Oda Kur" seçildiğinde ön seçili tür
  const [preselectedGenreId, setPreselectedGenreId] = useState('all');

  const [connected, setConnected] = useState(() => Boolean(socket.connected));
  const [restoring, setRestoring] = useState(true);
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState('');

  const [room, setRoom] = useState(null);
  const [swipedIds, setSwipedIds] = useState([]);
  const [activeMatch, setActiveMatch] = useState(null);
  const [matchesOpen, setMatchesOpen] = useState(false);

  const handleAuthSuccess = useCallback(({ member, token }) => {
    saveAuthSession({ member, token });
    setAuthSession({ member, token });
    setConnected(Boolean(socket.connected));
    if (!socket.connected) {
      socket.connect();
    }
  }, []);

  const handleMemberUpdated = useCallback((updatedMember) => {
    setAuthSession((prev) => {
      if (!prev?.token) return prev;
      const next = { member: updatedMember, token: prev.token };
      saveAuthSession(next);
      return next;
    });
  }, []);

  const handleAuthLogout = useCallback(async () => {
    try {
      await authFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ağ hatası olsa da yerel oturumu temizle
    }
    if (room?.code) {
      socket.emit('room:leave', { roomCode: room.code, clientId });
    }
    clearActiveSession();
    clearAuthSession();
    setRoom(null);
    setSwipedIds([]);
    setActiveMatch(null);
    setMatchesOpen(false);
    setError('');
    setActivePage('swipe');
    setShowRightPanel(false);
    setAuthSession(null);
  }, [room?.code, clientId]);

  const handleSelectPage = useCallback((pageId) => {
    setActivePage(pageId);
    // Kaydır & Eşleş veya yüksek odak sayfalarında sağ paneli otomatik gizle
    if (pageId === 'swipe' || pageId === 'quiz') {
      setShowRightPanel(false);
    }
  }, []);

  const handleCreateRoomWithGenre = useCallback(
    (genreId) => {
      // Eğer kullanıcı eski bir odadaysa temizle ki seçilen türle hemen yeni oda kurabilsin
      if (room?.code) {
        socket.emit('room:leave', { roomCode: room.code, clientId });
        clearActiveSession();
        setRoom(null);
        setSwipedIds([]);
      }
      setPreselectedGenreId(String(genreId || 'all'));
      setShowRightPanel(false);
      setActivePage('swipe');
    },
    [room?.code, clientId]
  );

  // Uygulama açıldığında mevcut token'ı /api/auth/me ile doğrula
  useEffect(() => {
    if (!authSession?.token) return;
    let cancelled = false;

    authFetch('/api/auth/me')
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) {
          clearAuthSession();
          setAuthSession(null);
          return;
        }
        if (res.ok) {
          const data = await res.json();
          if (data?.ok && data.member) {
            const next = { member: data.member, token: authSession.token };
            saveAuthSession(next);
            setAuthSession(next);
          }
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [authSession?.token]);

  // Sayfa yenilendiğinde önceki odayı ve eşleşmelerini geri yükle
  const attemptRejoin = useCallback(() => {
    const saved = loadActiveSession();
    if (!saved?.roomCode) {
      setRestoring(false);
      return;
    }

    socket.emit(
      'room:rejoin',
      { roomCode: saved.roomCode, clientId },
      (res) => {
        if (res?.ok && res.room) {
          setRoom(res.room);
          setSwipedIds(res.room.swipedMovieIds || []);
        } else {
          clearActiveSession();
          setRoom(null);
        }
        setRestoring(false);
      }
    );
  }, [clientId]);

  // Kullanıcı giriş yapıp ana uygulamaya geçtiğinde soket durumunu senkronize et ve bağlı değilse bağlan
  useEffect(() => {
    if (!loggedInMember) return;
    setConnected(Boolean(socket.connected));
    if (!socket.connected) {
      socket.connect();
    }
  }, [loggedInMember]);

  useEffect(() => {
    const handleConnect = () => {
      setConnected(true);
      attemptRejoin();
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleConnectError = () => {
      setConnected(false);
    };

    const handleReconnect = () => {
      setConnected(true);
      attemptRejoin();
    };

    const handleUsersUpdated = ({ users, hostClientId }) => {
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              users,
              hostClientId,
            }
          : prev
      );
    };

    const handleRoomStarted = ({
      movies,
      isFallback,
      fallbackReason,
      matches,
      users,
    }) => {
      setStarting(false);
      setSwipedIds([]);
      setShowRightPanel(false);
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              status: 'swiping',
              movies,
              isFallback,
              fallbackReason,
              matches: matches || prev.matches,
              users: users || prev.users,
            }
          : prev
      );
    };

    const handleMatchFound = (payload) => {
      setActiveMatch(payload);
      setRoom((prev) =>
        prev
          ? {
              ...prev,
              matches: payload.matches || prev.matches,
            }
          : prev
      );
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.io.on('reconnect', handleReconnect);
    socket.on('room:users_updated', handleUsersUpdated);
    socket.on('room:started', handleRoomStarted);
    socket.on('match:found', handleMatchFound);

    // Dinleyiciler bağlandıktan hemen sonra mevcut soket durumunu anlık senkronize et
    setConnected(Boolean(socket.connected));

    let fallbackTimer = null;
    if (socket.connected) {
      attemptRejoin();
    } else {
      fallbackTimer = setTimeout(() => setRestoring(false), 1800);
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.io.off('reconnect', handleReconnect);
      socket.off('room:users_updated', handleUsersUpdated);
      socket.off('room:started', handleRoomStarted);
      socket.off('match:found', handleMatchFound);
    };
  }, [attemptRejoin]);

  // Eşleşme çekmecesi açıldığında veritabanından güncel eşleşmeleri çek
  const handleOpenMatches = useCallback(async () => {
    setMatchesOpen(true);
    if (!room?.code) return;

    try {
      const res = await fetch(`${SERVER_URL}/api/rooms/${room.code}/matches`);
      if (res.ok) {
        const data = await res.json();
        setRoom((prev) => (prev ? { ...prev, matches: data.matches || [] } : prev));
      }
    } catch {
      // Ağ hatası durumunda mevcut bellek listesi gösterilir
    }
  }, [room?.code]);

  const handleCreateRoom = ({ username, genreId }) => {
    if (!connected) {
      setError('Sunucuya bağlanılamadı. Lütfen backend sunucusunun çalıştığından emin olun.');
      return;
    }

    setLoading(true);
    setError('');
    setShowRightPanel(false);

    socket.emit('room:create', { username, genreId, clientId }, (res) => {
      setLoading(false);
      if (res?.ok && res.room) {
        saveActiveSession({ roomCode: res.room.code, username });
        setRoom(res.room);
        setSwipedIds(res.room.swipedMovieIds || []);
      } else {
        setError(res?.error || 'Oda oluşturulamadı.');
      }
    });
  };

  const handleJoinRoom = ({ username, roomCode }) => {
    if (!connected) {
      setError('Sunucuya bağlanılamadı. Lütfen backend sunucusunun çalıştığından emin olun.');
      return;
    }

    setLoading(true);
    setError('');
    setShowRightPanel(false);

    socket.emit('room:join', { username, roomCode, clientId }, (res) => {
      setLoading(false);
      if (res?.ok && res.room) {
        saveActiveSession({ roomCode: res.room.code, username });
        setRoom(res.room);
        setSwipedIds(res.room.swipedMovieIds || []);
      } else {
        setError(res?.error || 'Odaya katılınamadı.');
      }
    });
  };

  const handleStartRoom = () => {
    if (!room) return;
    setStarting(true);
    setError('');
    setShowRightPanel(false);

    socket.emit('room:start', { roomCode: room.code, clientId }, (res) => {
      if (!res?.ok) {
        setStarting(false);
        setError(res?.error || 'Oturum başlatılamadı.');
      }
    });
  };

  const handleSwipe = useCallback(
    (movie, direction) => {
      if (!room || !movie) return;

      setSwipedIds((prev) => (prev.includes(movie.id) ? prev : [...prev, movie.id]));

      socket.emit('swipe:submit', {
        roomCode: room.code,
        clientId,
        movieId: movie.id,
        direction,
      });
    },
    [room, clientId]
  );

  const handleLeaveRoom = () => {
    if (room?.code) {
      socket.emit('room:leave', { roomCode: room.code, clientId });
    }
    clearActiveSession();
    setRoom(null);
    setSwipedIds([]);
    setActiveMatch(null);
    setMatchesOpen(false);
    setError('');
  };

  const remainingMovies = useMemo(() => {
    if (!room?.movies) return [];
    const swipedSet = new Set(swipedIds);
    return room.movies.filter((m) => !swipedSet.has(m.id));
  }, [room?.movies, swipedIds]);

  // Sayfa 1: Mevcut Canlı HGRCine Akışı
  const renderSwipeSection = () => {
    if (restoring) {
      return (
        <div className="flex min-h-[380px] flex-1 flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="h-7 w-7 animate-spin text-rose-400" />
          <span className="text-sm">Oturum kontrol ediliyor...</span>
        </div>
      );
    }

    return (
      <AnimatePresence mode="wait">
        {!room ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col"
          >
            <HomeView
              onCreateRoom={handleCreateRoom}
              onJoinRoom={handleJoinRoom}
              loading={loading}
              error={error}
              onClearError={() => setError('')}
              preselectedGenreId={preselectedGenreId}
              defaultUsername={loggedInMember?.ad_soyad?.split(' ')[0] || ''}
            />
          </motion.div>
        ) : room.status === 'lobby' ? (
          <motion.div
            key="lobby"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col"
          >
            <LobbyView
              room={room}
              currentClientId={clientId}
              onStart={handleStartRoom}
              starting={starting}
              error={error}
            />
          </motion.div>
        ) : (
          <motion.div
            key="swiping"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col"
          >
            <SwipeDeck
              room={room}
              remainingMovies={remainingMovies}
              onSwipe={handleSwipe}
              onOpenMatches={handleOpenMatches}
            />
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <>
      {/* Kriter 2: Saydam Sinema Arka Plan Katmanı */}
      <div className="cm-bg-backdrop" aria-hidden="true" />

      {/* Sabit MagicRings WebGL2 Arka Plan Katmanı */}
      <div className="cm-magic-rings-layer" aria-hidden="true">
        <MagicRings
          color="#f43f5e"
          colorTwo="#f59e0b"
          motion="pulse"
          ringCount={6}
          speed={0.95}
          lineThickness={2}
          glow={1.1}
          hoverScale={1.15}
          clickBurst={true}
          opacity={loggedInMember ? 0.65 : 0.9}
        />
      </div>

      {/* Oturum açılmamışsa Başlangıç Giriş / Kayıt Ekranı */}
      {!loggedInMember ? (
        <AuthGateView onAuthSuccess={handleAuthSuccess} />
      ) : (
        <div className="cm-shell">
          {/* Kriter 1, 6, 7, 12, 17: Kompakt Üst Başlık, <hr>, Kayan Duyuru ve Kayan Film Afişleri */}
          <SiteHeader
            room={room}
            connected={connected}
            matchCount={room?.matches?.length || 0}
            loggedInMember={loggedInMember}
            showRightPanel={showRightPanel}
            onToggleRightPanel={() => setShowRightPanel((prev) => !prev)}
            onOpenMatches={handleOpenMatches}
            onLeaveRoom={handleLeaveRoom}
            onLogoutAuth={handleAuthLogout}
          />

          {/* Kriter 13, 14, 15, 16, 27, 29 + Flex: Tam Ekran Esnek (div) Ana Gövde */}
          <div className="cm-body-flex">
            <LeftMenu
              activePage={activePage}
              onSelectPage={handleSelectPage}
              room={room}
            />

            <main className="cm-main-stage">
              {activePage === 'swipe' && renderSwipeSection()}
              {activePage === 'quiz' && (
                <GenreQuizView
                  loggedInMember={loggedInMember}
                  onMemberUpdated={handleMemberUpdated}
                  onCreateRoomWithGenre={handleCreateRoomWithGenre}
                />
              )}
              {activePage === 'discover' && <TrailerDiscoverView />}
              {activePage === 'database' && (
                <DatabaseStatsView loggedInMember={loggedInMember} />
              )}
              {activePage === 'forms' && (
                <MembershipFormsView
                  loggedInMember={loggedInMember}
                  onMemberUpdated={handleMemberUpdated}
                  onLogout={handleAuthLogout}
                />
              )}
            </main>

            {showRightPanel && (
              <RightPanel onClose={() => setShowRightPanel(false)} />
            )}
          </div>

          {/* Canlı Eşleşme Penceresi ve Kalıcı Eşleşme Çekmecesi */}
          <MatchModal
            matchEvent={activeMatch}
            onContinue={() => setActiveMatch(null)}
            onViewMatches={() => {
              setActiveMatch(null);
              handleOpenMatches();
            }}
          />

          <MatchesDrawer
            open={matchesOpen}
            onClose={() => setMatchesOpen(false)}
            matches={room?.matches || []}
            roomCode={room?.code || ''}
          />
        </div>
      )}
    </>
  );
}
