const path = require('path');
const crypto = require('crypto');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });

const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT) || 5432,
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD ?? '',
  database: process.env.PGDATABASE || 'hgrcine',
});

async function initDb() {
  // 1. Odalar tablosu
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooms (
      code TEXT PRIMARY KEY,
      genre_id TEXT NOT NULL DEFAULT 'all',
      genre_name TEXT NOT NULL DEFAULT 'Tümü',
      host_client_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'lobby',
      is_fallback BOOLEAN NOT NULL DEFAULT FALSE,
      fallback_reason TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 2. Oda kullanıcıları tablosu
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
      client_id TEXT NOT NULL,
      username TEXT NOT NULL,
      socket_id TEXT,
      is_host BOOLEAN NOT NULL DEFAULT FALSE,
      is_online BOOLEAN NOT NULL DEFAULT TRUE,
      joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(room_code, client_id)
    );
  `);

  // 3. Odaya atanan filmler tablosu
  await pool.query(`
    CREATE TABLE IF NOT EXISTS room_movies (
      id SERIAL PRIMARY KEY,
      room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
      movie_id INTEGER NOT NULL,
      position INTEGER NOT NULL,
      movie_json TEXT NOT NULL,
      UNIQUE(room_code, movie_id)
    );
  `);

  // 4. Kaydırmalar (beğeni / geç) tablosu
  await pool.query(`
    CREATE TABLE IF NOT EXISTS swipes (
      id SERIAL PRIMARY KEY,
      room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
      client_id TEXT NOT NULL,
      movie_id INTEGER NOT NULL,
      direction TEXT NOT NULL CHECK (direction IN ('like', 'pass')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(room_code, client_id, movie_id)
    );
  `);

  // 5. Eşleşen filmler tablosu
  await pool.query(`
    CREATE TABLE IF NOT EXISTS matches (
      id SERIAL PRIMARY KEY,
      room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
      movie_id INTEGER NOT NULL,
      movie_json TEXT NOT NULL,
      matched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(room_code, movie_id)
    );
  `);

  // 6. Üyeler tablosu (RBAC role sütunu ile)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS members (
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
      ad_soyad TEXT NOT NULL,
      yas INTEGER NOT NULL,
      dogum_tarihi DATE NOT NULL,
      profil_resmi TEXT NOT NULL,
      adres TEXT NOT NULL,
      telefon TEXT NOT NULL,
      favori_tur TEXT NOT NULL DEFAULT 'Bilim Kurgu',
      eski_uyelik_notu TEXT DEFAULT 'Misafir',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Mevcut veritabanı silinmeden role sütunu güvenli geçişi
  await pool.query(`
    ALTER TABLE members
    ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user'
    CHECK (role IN ('admin', 'user'));
  `);
  await pool.query(`UPDATE members SET role = 'admin' WHERE username = 'admin';`);
  await pool.query(`
    UPDATE members
    SET role = 'user'
    WHERE username <> 'admin' AND (role IS NULL OR role = '');
  `);
  await pool.query(`
    UPDATE members
    SET eski_uyelik_notu = 'Misafir'
    WHERE eski_uyelik_notu IS NULL OR eski_uyelik_notu LIKE '%₺%' OR eski_uyelik_notu LIKE '%Standart%';
  `);

  // 7. Kalıcı oturum token tablosu
  await pool.query(`
    CREATE TABLE IF NOT EXISTS auth_sessions (
      token TEXT PRIMARY KEY,
      member_id INTEGER NOT NULL REFERENCES members(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Başlangıç seed verisi (admin / 1234 — Hogır Tasman)
  await pool.query(
    `
      INSERT INTO members (
        username, password, role, ad_soyad, yas, dogum_tarihi,
        profil_resmi, adres, telefon, favori_tur, eski_uyelik_notu
      )
      VALUES ($1, $2, 'admin', $3, $4, $5, $6, $7, $8, $9, $10)
      ON CONFLICT (username) DO NOTHING
    `,
    [
      'admin',
      '1234',
      'Hogır Tasman',
      21,
      '2005-01-05',
      'https://api.dicebear.com/9.x/avataaars/svg?seed=HogirTasman',
      'Maslak Mah. Sinema Cad. No:12 Sarıyer / İstanbul',
      '0532 100 12 34',
      'Bilim Kurgu',
      'Misafir',
    ]
  );
}

// ---------- ODA & EŞLEŞME SORGULARI ----------

async function getRoom(code) {
  const { rows } = await pool.query('SELECT * FROM rooms WHERE code = $1', [code]);
  return rows[0] || null;
}

async function createRoom(code, genreId, genreName, hostClientId) {
  await pool.query(
    `
      INSERT INTO rooms (code, genre_id, genre_name, host_client_id, status)
      VALUES ($1, $2, $3, $4, 'lobby')
    `,
    [code, genreId, genreName, hostClientId]
  );
}

async function updateRoomStarted(code, isFallback, fallbackReason) {
  await pool.query(
    `
      UPDATE rooms
      SET status = 'swiping', is_fallback = $1, fallback_reason = $2
      WHERE code = $3
    `,
    [Boolean(isFallback), fallbackReason || null, code]
  );
}

async function updateRoomHost(code, hostClientId) {
  await pool.query('UPDATE rooms SET host_client_id = $1 WHERE code = $2', [hostClientId, code]);
}

async function upsertUser(roomCode, clientId, username, socketId, isHost) {
  await pool.query(
    `
      INSERT INTO users (room_code, client_id, username, socket_id, is_host, is_online)
      VALUES ($1, $2, $3, $4, $5, TRUE)
      ON CONFLICT (room_code, client_id) DO UPDATE SET
        username = EXCLUDED.username,
        socket_id = EXCLUDED.socket_id,
        is_online = TRUE
    `,
    [roomCode, clientId, username, socketId, Boolean(isHost)]
  );
}

async function getRoomUsers(roomCode) {
  const { rows } = await pool.query(
    `
      SELECT
        client_id AS "clientId",
        username,
        is_host AS "isHost",
        is_online AS "isOnline",
        joined_at AS "joinedAt"
      FROM users
      WHERE room_code = $1
      ORDER BY joined_at ASC, id ASC
    `,
    [roomCode]
  );
  return rows.map((u) => ({
    ...u,
    isHost: Boolean(u.isHost),
    isOnline: Boolean(u.isOnline),
  }));
}

async function getUserInRoom(roomCode, clientId) {
  const { rows } = await pool.query(
    `
      SELECT
        client_id AS "clientId",
        username,
        socket_id AS "socketId",
        is_host AS "isHost",
        is_online AS "isOnline"
      FROM users
      WHERE room_code = $1 AND client_id = $2
    `,
    [roomCode, clientId]
  );
  return rows[0] || null;
}

async function getUsersBySocket(socketId) {
  const { rows } = await pool.query(
    `
      SELECT
        room_code AS "roomCode",
        client_id AS "clientId",
        username,
        is_host AS "isHost"
      FROM users
      WHERE socket_id = $1
    `,
    [socketId]
  );
  return rows;
}

async function setUserOfflineBySocket(socketId) {
  await pool.query(
    'UPDATE users SET is_online = FALSE, socket_id = NULL WHERE socket_id = $1',
    [socketId]
  );
}

async function updateUserHostFlag(roomCode, hostClientId) {
  await pool.query(
    `
      UPDATE users
      SET is_host = CASE WHEN client_id = $1 THEN TRUE ELSE FALSE END
      WHERE room_code = $2
    `,
    [hostClientId, roomCode]
  );
}

async function removeUserFromRoom(roomCode, clientId) {
  await pool.query('DELETE FROM users WHERE room_code = $1 AND client_id = $2', [
    roomCode,
    clientId,
  ]);
}

async function saveRoomMovies(roomCode, movies) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('DELETE FROM room_movies WHERE room_code = $1', [roomCode]);
    for (let index = 0; index < movies.length; index++) {
      const movie = movies[index];
      await client.query(
        `
          INSERT INTO room_movies (room_code, movie_id, position, movie_json)
          VALUES ($1, $2, $3, $4)
          ON CONFLICT (room_code, movie_id) DO UPDATE SET
            position = EXCLUDED.position,
            movie_json = EXCLUDED.movie_json
        `,
        [roomCode, movie.id, index, JSON.stringify(movie)]
      );
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function getRoomMovies(roomCode) {
  const { rows } = await pool.query(
    'SELECT movie_json FROM room_movies WHERE room_code = $1 ORDER BY position ASC',
    [roomCode]
  );
  return rows.map((r) => JSON.parse(r.movie_json));
}

async function getRoomMovieById(roomCode, movieId) {
  const { rows } = await pool.query(
    'SELECT movie_json FROM room_movies WHERE room_code = $1 AND movie_id = $2',
    [roomCode, movieId]
  );
  return rows[0] || null;
}

async function recordSwipe(roomCode, clientId, movieId, direction) {
  await pool.query(
    `
      INSERT INTO swipes (room_code, client_id, movie_id, direction)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (room_code, client_id, movie_id) DO UPDATE SET
        direction = EXCLUDED.direction,
        created_at = CURRENT_TIMESTAMP
    `,
    [roomCode, clientId, movieId, direction]
  );
}

async function getUserSwipedMovieIds(roomCode, clientId) {
  const { rows } = await pool.query(
    'SELECT movie_id AS "movieId" FROM swipes WHERE room_code = $1 AND client_id = $2',
    [roomCode, clientId]
  );
  return rows.map((r) => r.movieId);
}

async function countRoomParticipants(roomCode) {
  const { rows } = await pool.query(
    'SELECT COUNT(*)::int AS count FROM users WHERE room_code = $1',
    [roomCode]
  );
  return rows[0]?.count || 0;
}

async function countMovieLikes(roomCode, movieId) {
  const { rows } = await pool.query(
    `
      SELECT COUNT(DISTINCT s.client_id)::int AS count
      FROM swipes s
      INNER JOIN users u ON u.room_code = s.room_code AND u.client_id = s.client_id
      WHERE s.room_code = $1 AND s.movie_id = $2 AND s.direction = 'like'
    `,
    [roomCode, movieId]
  );
  return rows[0]?.count || 0;
}

async function insertMatch(roomCode, movieId, movieJson) {
  const result = await pool.query(
    `
      INSERT INTO matches (room_code, movie_id, movie_json)
      VALUES ($1, $2, $3)
      ON CONFLICT (room_code, movie_id) DO NOTHING
      RETURNING id
    `,
    [roomCode, movieId, movieJson]
  );
  return result.rowCount > 0;
}

async function getRoomMatches(roomCode) {
  const { rows } = await pool.query(
    `
      SELECT
        id,
        movie_id AS "movieId",
        movie_json AS "movieJson",
        matched_at AS "matchedAt"
      FROM matches
      WHERE room_code = $1
      ORDER BY matched_at DESC, id DESC
    `,
    [roomCode]
  );
  return rows.map((row) => ({
    id: row.id,
    movieId: row.movieId,
    matchedAt: row.matchedAt,
    movie: JSON.parse(row.movieJson),
  }));
}

async function getRecentMatches(limit = 20) {
  const { rows } = await pool.query(
    `
      SELECT
        m.id,
        m.room_code AS "roomCode",
        r.genre_name AS "genreName",
        m.movie_id AS "movieId",
        m.movie_json AS "movieJson",
        m.matched_at AS "matchedAt"
      FROM matches m
      LEFT JOIN rooms r ON r.code = m.room_code
      ORDER BY m.matched_at DESC, m.id DESC
      LIMIT $1
    `,
    [limit]
  );
  return rows.map((row) => ({
    id: row.id,
    roomCode: row.roomCode,
    genreName: row.genreName || 'Tümü',
    movieId: row.movieId,
    matchedAt: row.matchedAt,
    movie: JSON.parse(row.movieJson),
  }));
}

async function generateUniqueRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 25; attempt++) {
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    const existing = await getRoom(code);
    if (!existing) {
      return code;
    }
  }
  throw new Error('Benzersiz oda kodu oluşturulamadı.');
}

async function getRoomState(roomCode, clientId = null) {
  const room = await getRoom(roomCode);
  if (!room) return null;

  const [users, movies, matches, swipedMovieIds] = await Promise.all([
    getRoomUsers(roomCode),
    getRoomMovies(roomCode),
    getRoomMatches(roomCode),
    clientId ? getUserSwipedMovieIds(roomCode, clientId) : Promise.resolve([]),
  ]);

  return {
    code: room.code,
    genreId: room.genre_id,
    genreName: room.genre_name,
    hostClientId: room.host_client_id,
    status: room.status,
    isFallback: Boolean(room.is_fallback),
    fallbackReason: room.fallback_reason || null,
    createdAt: room.created_at,
    users,
    movies,
    matches,
    swipedMovieIds,
  };
}

// ---------- ÜYELER (MEMBERS) & OTURUM (AUTH_SESSIONS) SORGULARI ----------

const MEMBER_SELECT_COLUMNS = `
  id,
  username,
  role,
  ad_soyad,
  yas,
  TO_CHAR(dogum_tarihi, 'YYYY-MM-DD') AS dogum_tarihi,
  profil_resmi,
  adres,
  telefon,
  favori_tur,
  eski_uyelik_notu,
  created_at
`;

async function authenticateMember(username, password) {
  const { rows } = await pool.query(
    `
      SELECT ${MEMBER_SELECT_COLUMNS}
      FROM members
      WHERE username = $1 AND password = $2
    `,
    [username, password]
  );
  return rows[0] || null;
}

async function createAuthSession(memberId) {
  const token = crypto.randomBytes(32).toString('hex');
  await pool.query(
    `
      INSERT INTO auth_sessions (token, member_id)
      VALUES ($1, $2)
    `,
    [token, memberId]
  );
  return token;
}

async function getMemberByToken(token) {
  if (!token) return null;
  const { rows } = await pool.query(
    `
      SELECT
        m.id,
        m.username,
        m.role,
        m.ad_soyad,
        m.yas,
        TO_CHAR(m.dogum_tarihi, 'YYYY-MM-DD') AS dogum_tarihi,
        m.profil_resmi,
        m.adres,
        m.telefon,
        m.favori_tur,
        m.eski_uyelik_notu,
        m.created_at
      FROM auth_sessions s
      INNER JOIN members m ON m.id = s.member_id
      WHERE s.token = $1
    `,
    [token]
  );
  return rows[0] || null;
}

async function deleteAuthSession(token) {
  if (!token) return;
  await pool.query('DELETE FROM auth_sessions WHERE token = $1', [token]);
}

async function getAllMembers() {
  const { rows } = await pool.query(
    `
      SELECT ${MEMBER_SELECT_COLUMNS}
      FROM members
      ORDER BY id ASC
    `
  );
  return rows;
}

async function getMemberById(id) {
  const { rows } = await pool.query(
    `
      SELECT ${MEMBER_SELECT_COLUMNS}
      FROM members
      WHERE id = $1
    `,
    [id]
  );
  return rows[0] || null;
}

// Yeni kayıtlar her zaman role = 'user' olarak eklenir (istemciden gelen role yok sayılır)
async function createMember({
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
}) {
  const { rows } = await pool.query(
    `
      INSERT INTO members (
        username, password, role, ad_soyad, yas, dogum_tarihi,
        profil_resmi, adres, telefon, favori_tur, eski_uyelik_notu
      )
      VALUES ($1, $2, 'user', $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING ${MEMBER_SELECT_COLUMNS}
    `,
    [
      username,
      password,
      ad_soyad,
      Number(yas),
      dogum_tarihi,
      profil_resmi,
      adres,
      telefon,
      favori_tur || 'Bilim Kurgu',
      eski_uyelik_notu || 'Misafir',
    ]
  );
  return rows[0];
}

async function updateMember(
  id,
  { ad_soyad, yas, dogum_tarihi, profil_resmi, adres, telefon, favori_tur, eski_uyelik_notu }
) {
  const { rows } = await pool.query(
    `
      UPDATE members
      SET
        ad_soyad = $1,
        yas = $2,
        dogum_tarihi = $3,
        profil_resmi = $4,
        adres = $5,
        telefon = $6,
        favori_tur = $7,
        eski_uyelik_notu = COALESCE($8, eski_uyelik_notu)
      WHERE id = $9
      RETURNING ${MEMBER_SELECT_COLUMNS}
    `,
    [
      ad_soyad,
      Number(yas),
      dogum_tarihi,
      profil_resmi,
      adres,
      telefon,
      favori_tur || 'Bilim Kurgu',
      eski_uyelik_notu ?? null,
      id,
    ]
  );
  return rows[0] || null;
}

async function deleteMemberById(id) {
  const { rows } = await pool.query(
    'DELETE FROM members WHERE id = $1 RETURNING id, username, ad_soyad',
    [id]
  );
  return rows[0] || null;
}

async function getDashboardStats() {
  const [roomsRes, membersRes, matchesRes, usersRes] = await Promise.all([
    pool.query('SELECT COUNT(*)::int AS count FROM rooms'),
    pool.query('SELECT COUNT(*)::int AS count FROM members'),
    pool.query('SELECT COUNT(*)::int AS count FROM matches'),
    pool.query('SELECT COUNT(*)::int AS count FROM users WHERE is_online = TRUE'),
  ]);

  return {
    roomsCount: roomsRes.rows[0]?.count || 0,
    membersCount: membersRes.rows[0]?.count || 0,
    matchesCount: matchesRes.rows[0]?.count || 0,
    onlineUsersCount: usersRes.rows[0]?.count || 0,
  };
}

module.exports = {
  pool,
  initDb,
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
  getRoomMovies,
  getRoomMovieById,
  recordSwipe,
  getUserSwipedMovieIds,
  countRoomParticipants,
  countMovieLikes,
  insertMatch,
  getRoomMatches,
  getRecentMatches,
  generateUniqueRoomCode,
  getRoomState,
  authenticateMember,
  findMemberByCredentials: authenticateMember,
  createAuthSession,
  getMemberByToken,
  deleteAuthSession,
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMemberById,
  getDashboardStats,
};
