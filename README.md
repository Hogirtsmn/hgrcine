<div align="center">

# 🎬 HGRCine — Arkadaşlarla Canlı Film Seçme Platformu

### **Kaydır. Eşleş. İzle.**
*Ortak film zevkini saniyeler içinde yakala.*

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=fff)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=fff)](https://nodejs.org/)
[![Socket.io](https://img.shields.io/badge/Socket.io-Real--Time-010101?style=for-the-badge&logo=socketdotio&logoColor=fff)](https://socket.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-4169E1?style=for-the-badge&logo=postgresql&logoColor=fff)](https://www.postgresql.org/)
[![TMDB API](https://img.shields.io/badge/TMDB_API-tr--TR-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=fff)](https://www.themoviedb.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](./LICENSE)

[Özellikler](#-öne-çıkan-özellikler) · [Mimari](#️-sistem-mimarisi) · [API & Socket](#-api-ve-socketio-referansı) · [Kurulum](#-kurulum-ve-çalıştırma) · [Klasör Yapısı](#-proje-klasör-yapısı)

</div>

---

## 📖 Proje Hakkında

**HGRCine**, arkadaş gruplarının veya bireysel izleyicilerin *"Bu akşam ne izlesek?"* kararsızlığını hızlı ve eğlenceli biçimde çözen, gerçek zamanlı ve tam yığın (**full-stack**) bir film keşif ve eşleşme platformudur.

Oda sahipleri 6 haneli benzersiz bir oda kodu oluşturup arkadaşlarını lobiye davet eder; herkes aynı popüler film destesini sağa (**İzlerim**) veya sola (**Geç**) kaydırır. Odadaki tüm katılımcılar aynı filmi beğendiğinde anlık **EŞLEŞME!** penceresi açılır ve seçilen filmler PostgreSQL veritabanında kalıcı olarak saklanır.

---

## ✨ Öne Çıkan Özellikler

- **🎬 Canlı Oda & Kart Kaydırma Eşleşmesi:** 6 haneli benzersiz oda kodu, Socket.io üzerinden anlık katılımcı listesi, Framer Motion sürükle-bırak kart fiziği, klavye kısayolları (`←` / `→`), karta tıklayınca açılan Türkçe film özeti ve sayfa yenilense bile korunan kalıcı eşleşme geçmişi.
- **🎯 Etkileşimli Film Türü Testi:** 6 kısa soruda kullanıcının sinema karakterini ve 6 farklı türdeki uyum yüzdesini hesaplar; TMDB API üzerinden o türe ait popüler film önerilerini sunar, sonucu tek tıkla profile kaydeder veya doğrudan o türle yeni oda kurar.
- **🎞️ Fragman & Keşif:** 12 üst düzey filmlik 6×2 simetrik YouTube fragman oynatıcısı, 8 sinema türünü (Aksiyon, Bilim Kurgu, Dram, Komedi, Korku, Animasyon, Gerilim, Fantastik) kapsayan tıklanabilir SVG tür keşif haritası, kısa sinema sözlüğü ve harici keşif bağlantıları.
- **🔐 Rol Bazlı Yetkilendirme (RBAC — `admin` / `user`):** `crypto.randomBytes(32)` ile üretilen kalıcı Bearer oturum token'ları (`auth_sessions`). Yönetici tüm üyeleri listeleyebilir, yeni üye ekleyebilir ve tüm kayıtları düzenleyip silebilir; standart üyeler gizlilik korumasıyla yalnızca kendi profil bilgilerini görüntüleyip güncelleyebilir.
- **🗄️ Canlı İstatistikler & Profil Yönetimi:** PostgreSQL'den beslenen anlık üye, oda, eşleşme ve katılımcı sayaçları; veritabanından profil formuna tüm alanların (metin, sayı, tarih, profil resmi önizlemesi, adres, telefon) tek tıkla çekilip güncellenmesi.
- **🛡️ Dayanıklı TMDB Servisi:** 10 saniye zaman aşımı, 3 kez otomatik yeniden deneme (retry), tür bazlı 15 dakikalık bellek önbelleği, afişsiz kayıt filtresi ve çevrimdışı durumlarda çökmeden çalışan Türkçe yedek film mekanizması.
- **✨ Sinematik Arayüz:** Koyu cam (glassmorphism) kartlar, WebGL2 tabanlı **Magic Rings** arka planı ve 16 ikonik filmden oluşan kesintisiz kayan afiş şeridi.

---

## 🏗️ Sistem Mimarisi

```mermaid
flowchart LR
    Client["React + Vite Client<br/>(Framer Motion · Tailwind · WebGL2)"]
    API["Express REST API<br/>(RBAC · Bearer Auth)"]
    WS["Socket.io Server<br/>(Rooms · Swipes · Matches)"]
    PG[("PostgreSQL<br/>(7 Tablo)")]
    TMDB["TMDB API (tr-TR)<br/>(15 dk Cache · Retry · Fallback)"]

    Client -- "HTTPS / JSON" --> API
    Client <-- "WebSocket" --> WS
    API --> PG
    WS --> PG
    API --> TMDB
    WS --> TMDB
```

---

## 🛠️ Teknoloji Yığını ve Veritabanı

| Katman | Teknolojiler | Rolü |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite 6, Tailwind CSS, `custom.css` | Tam ekran esnek (Flex) arayüz, harici stiller ve modüler bileşenler |
| **Animasyon & Efekt** | Framer Motion, Lucide React, WebGL2 MagicRings | Akıcı kart kaydırma animasyonları, ikonlar ve etkileşimli arka plan |
| **Gerçek Zamanlı** | Socket.io & Socket.io-client | Lobi senkronizasyonu, eşzamanlı oturum başlatma ve anlık eşleşme yayını |
| **Backend** | Node.js, Express 4, dotenv, cors | REST API uçları, Bearer token & RBAC middleware katmanı |
| **Veritabanı** | PostgreSQL (`pg` Pool) | İlişkisel kalıcı veri saklama ve oturum yönetimi |
| **Film Verisi** | TMDB API (`language=tr-TR`) | Canlı Türkçe film verisi, 15 dk önbellek ve yedek liste desteği |

### 🗄️ PostgreSQL Tabloları (7 Tablo)

| Tablo | Açıklama |
| :--- | :--- |
| `rooms` | 6 haneli oda kodları, seçilen film türü, oda sahibi ve oturum durumu |
| `users` | Odalara bağlı katılımcılar, çevrimiçi durumları ve oda sahibi bayrağı |
| `room_movies` | Her oda için sabit sırayla saklanan film destesi |
| `swipes` | Katılımcıların her film için verdiği `like` / `pass` oyları |
| `matches` | Odadaki herkesin ortak beğendiği kalıcı eşleşme arşivi |
| `members` | Site üyeleri, profil bilgileri ve RBAC rolü (`admin` / `user`) |
| `auth_sessions` | Aktif giriş oturumlarının kriptografik Bearer token kayıtları |

---

## 🔌 API ve Socket.io Referansı

<details>
<summary><strong>REST API Uçları (Kimlik Doğrulama, Üyeler, Odalar & Öneriler)</strong></summary>

| Metot | Uç Nokta | Yetki | Açıklama |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Herkese açık | Sunucu, veritabanı ve TMDB durum kontrolü |
| `GET` | `/api/genres` | Herkese açık | Desteklenen Türkçe film tür listesi |
| `GET` | `/api/movies/recommendations?genreId=...` | Herkese açık | Tür bazlı popüler TMDB film önerileri (önbellekli) |
| `POST` | `/api/auth/login` | Herkese açık | Üye girişi ve Bearer oturum token'ı üretimi |
| `POST` | `/api/auth/logout` | Oturumlu | Aktif oturum token'ını sonlandırma |
| `GET` | `/api/auth/me` | Oturumlu | Aktif oturuma ait güncel kullanıcı bilgisi |
| `POST` | `/api/members` | Herkese açık | Yeni üye kaydı (her zaman `user` rolüyle) |
| `GET` | `/api/members` | **Yalnızca Admin** | Tüm kayıtlı üyeleri listeleme |
| `GET` | `/api/members/:id` | Admin / Kendi ID'si | Üye profil detayını getirme |
| `PUT` | `/api/members/:id` | Admin / Kendi ID'si | Üye profil bilgilerini güncelleme |
| `DELETE` | `/api/members/:id` | **Yalnızca Admin** | Üye kaydını silme (admin kendini silemez) |
| `GET` | `/api/matches/recent` | Oturumlu | Son eşleşen filmlerin arşivi |
| `GET` | `/api/stats` | Oturumlu | Canlı veritabanı istatistik sayaçları |
| `GET` | `/api/rooms/:code` | Herkese açık | Oda durumu ve film listesi |
| `GET` | `/api/rooms/:code/matches` | Herkese açık | Belirli bir odaya ait eşleşmeler |

</details>

<details>
<summary><strong>Socket.io Gerçek Zamanlı Olayları</strong></summary>

| Yön | Olay Adı | Açıklama |
| :--- | :--- | :--- |
| İstemci → Sunucu | `room:create` | Seçilen türle 6 haneli yeni oda oluşturur |
| İstemci → Sunucu | `room:join` | 6 haneli kodla mevcut odaya bağlanır |
| İstemci → Sunucu | `room:rejoin` | Sayfa yenilendiğinde mevcut oda oturumunu geri yükler |
| İstemci → Sunucu | `room:start` | Oda sahibi oturumu başlatır, TMDB film destesini odadaki herkese dağıtır |
| İstemci → Sunucu | `swipe:submit` | `like` / `pass` oyunu kaydeder ve ortak eşleşmeyi kontrol eder |
| İstemci → Sunucu | `room:leave` | Odadan ayrılır, gerekirse oda sahipliğini devreder |
| Sunucu → İstemci | `room:users_updated` | Anlık katılımcı listesini ve çevrimiçi durumlarını yayınlar |
| Sunucu → İstemci | `room:started` | Odadaki tüm kullanıcıları aynı film sırasıyla kaydırma ekranına geçirir |
| Sunucu → İstemci | `match:found` | Tüm katılımcılar aynı filmi beğendiğinde eşleşme penceresini tetikler |

</details>

---

## 🚀 Kurulum ve Çalıştırma

### Ön Koşullar
- **Node.js** 18+ (LTS önerilir)
- **PostgreSQL** 15+

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/Hogirtsmn/hgrcine.git
cd hgrcine
```

### 2. PostgreSQL Veritabanını Oluşturun ve İçe Aktarın
PostgreSQL üzerinde `hgrcine` veritabanını oluşturup kök dizindeki `hgrcine.sql` dosyasını içe aktarın:
```bash
createdb -U postgres hgrcine
psql -U postgres -h localhost -p 5432 -d hgrcine -f hgrcine.sql
```

### 3. Ortam Değişkenlerini Ayarlayın
`server/.env.example` dosyasını `server/.env` olarak kopyalayıp kendi yerel değerlerinizi girin:
```bash
# macOS / Linux
cp server/.env.example server/.env

# Windows PowerShell
Copy-Item server\.env.example server\.env
```

| Değişken | Varsayılan | Açıklama |
| :--- | :--- | :--- |
| `PORT` | `3001` | Backend sunucu portu |
| `CLIENT_ORIGIN` | `http://localhost:5173` | CORS izinli frontend adresi |
| `PGHOST` / `PGPORT` | `localhost` / `5432` | PostgreSQL sunucu adresi ve portu |
| `PGUSER` / `PGPASSWORD` | `postgres` / *(şifreniz)* | PostgreSQL kullanıcı bilgileri |
| `PGDATABASE` | `hgrcine` | Hedef veritabanı adı |
| `TMDB_API_KEY` | *(opsiyonel)* | TMDB v3 API Key veya v4 Read Access Token (boşsa yedek Türkçe liste kullanılır) |

> **Güvenlik Notu:** `server/.env` dosyası `.gitignore` ile korunmaktadır; gerçek şifre ve API anahtarlarınızı asla commit etmeyin.

### 4. Bağımlılıkları Yükleyin ve Başlatın

**Terminal 1 — Backend Sunucusu (`http://localhost:3001`):**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 — Frontend İstemcisi (`http://localhost:5173`):**
```bash
cd client
npm install
npm run dev
```
*(Windows PowerShell betik yürütme kısıtı varsa `npm` yerine `npm.cmd` kullanabilirsiniz.)*

Tarayıcıda **`http://localhost:5173`** adresini açın. Çoklu kullanıcı eşleşmesini test etmek için aynı adresi ikinci bir sekmede açıp aynı 6 haneli oda koduna katılabilirsiniz.

### 🔑 Varsayılan Test Hesapları
- **Yönetici (`admin`):** Kullanıcı adı `admin` — Şifre `1234`
- **Normal Üye (`user`):** Giriş ekranındaki **Kayıt Ol** sekmesinden dilediğiniz yeni üyeyi oluşturabilirsiniz (tüm yeni kayıtlar otomatik olarak `user` rolüyle açılır).

---

## 📂 Proje Klasör Yapısı

```text
hgrcine/
├── client/                         # React + Vite ön yüz uygulaması
│   ├── public/
│   │   ├── custom.css              # Harici stil dosyası (Flex iskelet, tablolar, çerçeveler)
│   │   ├── cinema-bg.svg           # Saydam sinema arka plan deseni
│   │   └── sinema-harita.svg       # 8'li etkileşimli tür keşif haritası (880x320)
│   ├── src/
│   │   ├── components/             # AuthGate, MagicRings, SwipeDeck, GenreQuiz, TrailerDiscover, DatabaseStats, MembershipForms...
│   │   ├── constants/              # Film türü sabitleri
│   │   ├── lib/                    # Socket.io istemcisi, sessionStorage ve Bearer authFetch
│   │   └── App.jsx                 # Ana uygulama yönlendiricisi ve gerçek zamanlı durum yönetimi
│   └── package.json
├── server/                         # Node.js + Express + Socket.io arka yüz
│   ├── src/
│   │   ├── db/database.js          # PostgreSQL Pool, 7 tablo initDb() ve parametreli sorgular
│   │   ├── middleware/             # requireAuth (401) ve requireAdmin (403) RBAC koruması
│   │   ├── routes/                 # roomRoutes.js & memberRoutes.js REST API uçları
│   │   ├── services/               # TMDB API (timeout/retry/cache) & fallbackMovies.js
│   │   ├── sockets/roomSocket.js   # Gerçek zamanlı oda, kaydırma ve eşleşme olayları
│   │   └── index.js                # Sunucu başlangıç noktası
│   ├── .env.example                # Ortam değişkeni şablonu
│   └── package.json
├── hgrcine.sql                     # PostgreSQL veritabanı şema ve başlangıç yedeği
├── LICENSE                         # MIT Lisansı
├── .gitignore
└── README.md
```

---

## 📄 Lisans ve Geliştirici

Bu proje [MIT Lisansı](./LICENSE) ile lisanslanmıştır.

**Geliştirici:** [Hogır Tasman](https://github.com/Hogirtsmn)
