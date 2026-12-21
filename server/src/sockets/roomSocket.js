const {
  getRoom,
  createRoom,
  updateRoomStarted,
  updateRoomHost,
  upsertUser,
  getRoomUsers,
  getUserInRoom,
  getUsersBySocket,
  setUserOfflineBySocket,
  updateUserHostFlag,
  removeUserFromRoom,
  saveRoomMovies,
  getRoomMovieById,
  recordSwipe,
  countRoomParticipants,
  countMovieLikes,
  insertMatch,
  generateUniqueRoomCode,
  getRoomState,
} = require('../db/database');
const { getGenreName, fetchMoviesForRoom } = require('../services/tmdbService');

function sanitizeUsername(name) {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 24);
}

function sanitizeRoomCode(code) {
  return String(code || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

function registerRoomSockets(io) {
  io.on('connection', (socket) => {
    // 1. Yeni oda oluşturma
    socket.on('room:create', async ({ username, genreId = 'all', clientId } = {}, callback) => {
      try {
        const cleanName = sanitizeUsername(username);
        const cleanClientId = String(clientId || '').trim();

        if (!cleanName || cleanName.length < 2) {
          return callback?.({ ok: false, error: 'Lütfen en az 2 karakterli bir kullanıcı adı girin.' });
        }
        if (!cleanClientId) {
          return callback?.({ ok: false, error: 'Geçersiz oturum kimliği.' });
        }

        const roomCode = await generateUniqueRoomCode();
        const normalizedGenreId = String(genreId || 'all');
        const genreName = getGenreName(normalizedGenreId);

        await createRoom(roomCode, normalizedGenreId, genreName, cleanClientId);
        await upsertUser(roomCode, cleanClientId, cleanName, socket.id, true);

        socket.join(roomCode);
        const state = await getRoomState(roomCode, cleanClientId);

        return callback?.({ ok: true, room: state });
      } catch (err) {
        console.error('[room:create] Hata:', err);
        return callback?.({ ok: false, error: 'Oda oluşturulurken bir hata oluştu.' });
      }
    });

    // 2. Mevcut odaya katılma
    socket.on('room:join', async ({ roomCode, username, clientId } = {}, callback) => {
      try {
        const code = sanitizeRoomCode(roomCode);
        const cleanName = sanitizeUsername(username);
        const cleanClientId = String(clientId || '').trim();

        if (code.length !== 6) {
          return callback?.({ ok: false, error: 'Lütfen 6 haneli geçerli bir oda kodu girin.' });
        }
        if (!cleanName || cleanName.length < 2) {
          return callback?.({ ok: false, error: 'Lütfen en az 2 karakterli bir kullanıcı adı girin.' });
        }
        if (!cleanClientId) {
          return callback?.({ ok: false, error: 'Geçersiz oturum kimliği.' });
        }

        const existingRoom = await getRoom(code);
        if (!existingRoom) {
          return callback?.({ ok: false, error: `"${code}" kodlu bir oda bulunamadı.` });
        }

        const isHost = existingRoom.host_client_id === cleanClientId;
        await upsertUser(code, cleanClientId, cleanName, socket.id, isHost);

        socket.join(code);

        const state = await getRoomState(code, cleanClientId);
        io.to(code).emit('room:users_updated', {
          users: state.users,
          hostClientId: state.hostClientId,
        });

        return callback?.({ ok: true, room: state });
      } catch (err) {
        console.error('[room:join] Hata:', err);
        return callback?.({ ok: false, error: 'Odaya katılınırken bir hata oluştu.' });
      }
    });

    // 3. Sayfa yenilendiğinde mevcut oturumu geri yükleme
    socket.on('room:rejoin', async ({ roomCode, clientId } = {}, callback) => {
      try {
        const code = sanitizeRoomCode(roomCode);
        const cleanClientId = String(clientId || '').trim();

        if (!code || !cleanClientId) {
          return callback?.({ ok: false, error: 'Oturum bilgisi eksik.' });
        }

        const existingRoom = await getRoom(code);
        const existingUser = existingRoom ? await getUserInRoom(code, cleanClientId) : null;

        if (!existingRoom || !existingUser) {
          return callback?.({ ok: false, error: 'Önceki oda oturumu bulunamadı.' });
        }

        const isHost = existingRoom.host_client_id === cleanClientId;
        await upsertUser(code, cleanClientId, existingUser.username, socket.id, isHost);

        socket.join(code);
        const state = await getRoomState(code, cleanClientId);

        io.to(code).emit('room:users_updated', {
          users: state.users,
          hostClientId: state.hostClientId,
        });

        return callback?.({ ok: true, room: state, username: existingUser.username });
      } catch (err) {
        console.error('[room:rejoin] Hata:', err);
        return callback?.({ ok: false, error: 'Oturum geri yüklenemedi.' });
      }
    });

    // 4. Oda sahibi oturumu başlatır -> filmler çekilip herkese aynı sırayla gönderilir
    socket.on('room:start', async ({ roomCode, clientId } = {}, callback) => {
      try {
        const code = sanitizeRoomCode(roomCode);
        const cleanClientId = String(clientId || '').trim();

        const room = await getRoom(code);
        if (!room) {
          return callback?.({ ok: false, error: 'Oda bulunamadı.' });
        }
        if (room.host_client_id !== cleanClientId) {
          return callback?.({ ok: false, error: 'Oturumu yalnızca oda sahibi başlatabilir.' });
        }

        const { movies, isFallback, fallbackReason } = await fetchMoviesForRoom(room.genre_id);
        await saveRoomMovies(code, movies);
        await updateRoomStarted(code, isFallback, fallbackReason);

        const state = await getRoomState(code, cleanClientId);

        io.to(code).emit('room:started', {
          roomCode: code,
          movies: state.movies,
          isFallback: state.isFallback,
          fallbackReason: state.fallbackReason,
          matches: state.matches,
          users: state.users,
        });

        return callback?.({ ok: true });
      } catch (err) {
        console.error('[room:start] Hata:', err);
        return callback?.({ ok: false, error: 'Filmler yüklenirken bir hata oluştu.' });
      }
    });

    // 5. Kart kaydırma (Beğen / Geç) ve anlık eşleşme kontrolü
    socket.on('swipe:submit', async ({ roomCode, clientId, movieId, direction } = {}, callback) => {
      try {
        const code = sanitizeRoomCode(roomCode);
        const cleanClientId = String(clientId || '').trim();
        const numericMovieId = Number(movieId);

        if (!code || !cleanClientId || !Number.isFinite(numericMovieId)) {
          return callback?.({ ok: false, error: 'Geçersiz kaydırma verisi.' });
        }
        if (direction !== 'like' && direction !== 'pass') {
          return callback?.({ ok: false, error: 'Geçersiz kaydırma yönü.' });
        }

        const room = await getRoom(code);
        const user = room ? await getUserInRoom(code, cleanClientId) : null;
        if (!room || !user) {
          return callback?.({ ok: false, error: 'Oda veya kullanıcı bulunamadı.' });
        }

        await recordSwipe(code, cleanClientId, numericMovieId, direction);

        let matched = false;

        if (direction === 'like') {
          const [participantCount, likeCount] = await Promise.all([
            countRoomParticipants(code),
            countMovieLikes(code, numericMovieId),
          ]);

          if (participantCount > 0 && likeCount >= participantCount) {
            const movieRow = await getRoomMovieById(code, numericMovieId);
            if (movieRow) {
              const inserted = await insertMatch(code, numericMovieId, movieRow.movie_json);
              if (inserted) {
                matched = true;
                const movie = JSON.parse(movieRow.movie_json);
                const state = await getRoomState(code);
                const matchPayload = {
                  roomCode: code,
                  movie,
                  matchedAt: new Date().toISOString(),
                  participants: state.users.map((u) => u.username),
                  matches: state.matches,
                };

                io.to(code).emit('match:found', matchPayload);
              }
            }
          }
        }

        return callback?.({ ok: true, matched });
      } catch (err) {
        console.error('[swipe:submit] Hata:', err);
        return callback?.({ ok: false, error: 'Kaydırma kaydedilemedi.' });
      }
    });

    // 6. Odadan isteyerek ayrılma
    socket.on('room:leave', async ({ roomCode, clientId } = {}, callback) => {
      try {
        const code = sanitizeRoomCode(roomCode);
        const cleanClientId = String(clientId || '').trim();
        if (!code || !cleanClientId) return callback?.({ ok: true });

        socket.leave(code);
        await removeUserFromRoom(code, cleanClientId);

        const room = await getRoom(code);
        if (room) {
          const remainingUsers = await getRoomUsers(code);
          if (room.host_client_id === cleanClientId && remainingUsers.length > 0) {
            const nextHost =
              remainingUsers.find((u) => u.isOnline) || remainingUsers[0];
            await updateRoomHost(code, nextHost.clientId);
            await updateUserHostFlag(code, nextHost.clientId);
          }

          const state = await getRoomState(code);
          io.to(code).emit('room:users_updated', {
            users: state.users,
            hostClientId: state.hostClientId,
          });
        }

        return callback?.({ ok: true });
      } catch (err) {
        console.error('[room:leave] Hata:', err);
        return callback?.({ ok: false, error: 'Odadan ayrılırken hata oluştu.' });
      }
    });

    // 7. Bağlantı koptuğunda kullanıcıyı çevrimdışı işaretle
    socket.on('disconnect', async () => {
      try {
        const affected = await getUsersBySocket(socket.id);
        if (affected.length === 0) return;

        await setUserOfflineBySocket(socket.id);

        for (const record of affected) {
          const state = await getRoomState(record.roomCode);
          if (state) {
            io.to(record.roomCode).emit('room:users_updated', {
              users: state.users,
              hostClientId: state.hostClientId,
            });
          }
        }
      } catch (err) {
        console.error('[disconnect] Hata:', err);
      }
    });
  });
}

module.exports = { registerRoomSockets };
