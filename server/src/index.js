require('dotenv').config();

const http = require('http');
const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');

const { initDb } = require('./db/database');
const roomRoutes = require('./routes/roomRoutes');
const memberRoutes = require('./routes/memberRoutes');
const { registerRoomSockets } = require('./sockets/roomSocket');
const { hasConfiguredApiKey } = require('./services/tmdbService');

const PORT = Number(process.env.PORT) || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

const app = express();

app.use(
  cors({
    origin: CLIENT_ORIGIN === '*' ? true : CLIENT_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'HGRCine API',
    status: 'running',
    database: 'postgresql',
    tmdbConfigured: hasConfiguredApiKey(),
  });
});

app.use('/api', roomRoutes);
app.use('/api', memberRoutes);

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: CLIENT_ORIGIN === '*' ? true : CLIENT_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

registerRoomSockets(io);

async function bootstrap() {
  try {
    await initDb();
    console.log('✅ PostgreSQL veritabanı bağlantısı kuruldu ve tablolar hazırlandı.');

    server.listen(PORT, () => {
      console.log(`\n🎬 HGRCine sunucusu çalışıyor: http://localhost:${PORT}`);
      if (hasConfiguredApiKey()) {
        console.log('✅ TMDB API anahtarı algılandı (Canlı Türkçe film verisi aktif).');
      } else {
        console.log(
          '⚠️  TMDB_API_KEY tanımlı değil veya örnek değerde. Yedek (demo) film verisi kullanılacak.'
        );
      }
    });
  } catch (err) {
    console.error('❌ PostgreSQL başlatma hatası:', err);
    process.exit(1);
  }
}

bootstrap();
