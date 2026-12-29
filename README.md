<div align="center">

# 🎬 HGRCine — Real-Time Collaborative Movie Picker

### **Swipe. Match. Watch.**
*Find a movie everyone agrees on in seconds.*

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=fff)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=fff)](https://nodejs.org/)
[![Socket.io](https://img.shields.io/badge/Socket.io-Real--Time-010101?style=for-the-badge&logo=socketdotio&logoColor=fff)](https://socket.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-4169E1?style=for-the-badge&logo=postgresql&logoColor=fff)](https://www.postgresql.org/)
[![TMDB API](https://img.shields.io/badge/TMDB_API-tr--TR-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=fff)](https://www.themoviedb.org/)
[![UI Language](https://img.shields.io/badge/UI_Language-Turkish_(TR)-E11D48?style=for-the-badge)](https://github.com/Hogirtsmn/hgrcine)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](./LICENSE)

[Features](#-key-features) · [Architecture](#️-system-architecture) · [API & Socket.io](#-api--socketio-reference) · [Getting Started](#-getting-started) · [Project Structure](#-project-structure)

</div>

> [!NOTE]
> **Language Note:** The web application's user interface, genre quiz, and TMDB movie metadata (`language=tr-TR`) are built in **Turkish**.

---

## 📖 About the Project

**HGRCine** is a full-stack, real-time movie discovery and group matching web application designed to end the *"What should we watch tonight?"* dilemma.

A room host creates a unique 6-character room code and invites friends into a live lobby. Everyone swipes through the exact same synchronized deck of popular movies — **right** to watch, **left** to pass. The moment every participant in the room likes the same movie, an instant **Match!** celebration modal appears for everyone simultaneously, and matched movies are persisted in PostgreSQL.

---

## ✨ Key Features

- **🎬 Real-Time Room & Card Swiping:** 6-character room codes, live participant presence over Socket.io, Framer Motion drag-and-drop card physics, keyboard shortcuts (`←` / `→`), click-to-reveal movie synopses, and persistent match history that survives page reloads.
- **🎯 Interactive Movie Genre Quiz:** A 6-question quiz that calculates your cinema profile and genre affinity percentages across 6 categories, fetches tailored TMDB recommendations, lets you save your favorite genre to your profile, or immediately launch a room pre-filtered to that genre.
- **🎞️ Trailers & Discovery Hub:** A symmetric 6×2 embedded YouTube trailer player featuring 12 acclaimed films, an interactive 8-genre clickable SVG discovery map (Action, Sci-Fi, Drama, Comedy, Horror, Animation, Thriller, Fantasy), a cinema glossary, and external discovery links.
- **🔐 Role-Based Access Control (RBAC — `admin` / `user`):** Persistent Bearer session tokens generated with `crypto.randomBytes(32)` (`auth_sessions`). Administrators can view all members, add new accounts, and edit or delete records; standard users have privacy-scoped access to view and update only their own profile.
- **🗄️ Live PostgreSQL Stats & Profile Management:** Real-time member, room, match, and participant counters backed by PostgreSQL, alongside one-click database retrieval and editing of profile fields (text, age, birth date, avatar preview, address, and phone).
- **🛡️ Resilient TMDB Service:** Built-in 10-second request timeouts, 3x automatic retries, per-genre 15-minute in-memory caching, poster-path validation, and an offline-safe curated Turkish fallback movie list so the app never crashes without an API key.
- **✨ Cinematic Dark UI:** Glassmorphism surfaces, an interactive WebGL2 **Magic Rings** auth backdrop, and a continuous scrolling marquee of 16 iconic movie posters.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    Client["React + Vite Client<br/>(Framer Motion · Tailwind · WebGL2)"]
    API["Express REST API<br/>(RBAC · Bearer Auth)"]
    WS["Socket.io Server<br/>(Rooms · Swipes · Matches)"]
    PG[("PostgreSQL<br/>(7 Tables)")]
    TMDB["TMDB API (tr-TR)<br/>(15m Cache · Retry · Fallback)"]

    Client -- "HTTPS / JSON" --> API
    Client <-- "WebSocket" --> WS
    API --> PG
    WS --> PG
    API --> TMDB
    WS --> TMDB
```

---

## 🛠️ Tech Stack & Database

| Layer | Technologies | Responsibility |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite 6, Tailwind CSS, `custom.css` | Responsive full-width Flex UI, external stylesheets, modular views |
| **Motion & Visuals** | Framer Motion, Lucide React, WebGL2 MagicRings | Fluid swipe gestures, icons, and interactive shader background |
| **Real-Time** | Socket.io & Socket.io-client | Lobby sync, simultaneous session starts, and live match broadcasts |
| **Backend** | Node.js, Express 4, dotenv, cors | REST API endpoints, Bearer token auth, and RBAC middleware |
| **Database** | PostgreSQL (`pg` Pool) | Relational persistence for rooms, swipes, matches, members, and sessions |
| **Movie Data** | TMDB API (`language=tr-TR`) | Live Turkish movie metadata with caching, retries, and fallback support |

### 🗄️ PostgreSQL Schema (7 Tables)

| Table | Description |
| :--- | :--- |
| `rooms` | 6-character room codes, selected genre, host client ID, and session state |
| `users` | Room participants, online presence flags, and host ownership |
| `room_movies` | Fixed-order movie deck saved per room so all participants swipe in sync |
| `swipes` | Per-participant `like` / `pass` votes for each movie |
| `matches` | Persistent archive of movies liked by every participant in a room |
| `members` | Registered users, profile details, and RBAC role (`admin` / `user`) |
| `auth_sessions` | Active login sessions backed by cryptographic Bearer tokens |

---

## 🔌 API & Socket.io Reference

<details>
<summary><strong>REST API Endpoints (Auth, Members, Rooms & Recommendations)</strong></summary>

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server, database, and TMDB configuration health check |
| `GET` | `/api/genres` | Public | Supported movie genre list |
| `GET` | `/api/movies/recommendations?genreId=...` | Public | Cached popular TMDB movie recommendations by genre |
| `POST` | `/api/auth/login` | Public | Member sign-in and Bearer session token issuance |
| `POST` | `/api/auth/logout` | Authenticated | Revoke the active Bearer session token |
| `GET` | `/api/auth/me` | Authenticated | Fetch the currently authenticated member profile |
| `POST` | `/api/members` | Public | Register a new member (always created with `role = 'user'`) |
| `GET` | `/api/members` | **Admin Only** | List all registered members |
| `GET` | `/api/members/:id` | Admin / Self | Retrieve member profile details |
| `PUT` | `/api/members/:id` | Admin / Self | Update member profile details |
| `DELETE` | `/api/members/:id` | **Admin Only** | Delete a member account (admins cannot delete themselves) |
| `GET` | `/api/matches/recent` | Authenticated | Retrieve recent matched movies across rooms |
| `GET` | `/api/stats` | Authenticated | Live PostgreSQL dashboard counts |
| `GET` | `/api/rooms/:code` | Public | Retrieve room state and synchronized movie list |
| `GET` | `/api/rooms/:code/matches` | Public | Retrieve matched movies for a specific room |

</details>

<details>
<summary><strong>Socket.io Real-Time Events</strong></summary>

| Direction | Event | Description |
| :--- | :--- | :--- |
| Client → Server | `room:create` | Creates a new 6-character room with the chosen genre |
| Client → Server | `room:join` | Joins an existing room by code |
| Client → Server | `room:rejoin` | Restores an active room session after a page refresh |
| Client → Server | `room:start` | Host starts the session and broadcasts the synchronized movie deck |
| Client → Server | `swipe:submit` | Records a `like` / `pass` vote and checks for a unanimous match |
| Client → Server | `room:leave` | Leaves the room and reassigns host ownership if needed |
| Server → Client | `room:users_updated` | Broadcasts live participant list and online statuses |
| Server → Client | `room:started` | Transitions all room members to the swipe deck simultaneously |
| Server → Client | `match:found` | Triggers the Match modal when all participants like the same movie |

</details>

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (LTS recommended)
- **PostgreSQL** 15+

### 1. Clone the Repository
```bash
git clone https://github.com/Hogirtsmn/hgrcine.git
cd hgrcine
```

### 2. Create and Import the PostgreSQL Database
Create a database named `hgrcine` and import the included schema & seed dump (`hgrcine.sql`):
```bash
createdb -U postgres hgrcine
psql -U postgres -h localhost -p 5432 -d hgrcine -f hgrcine.sql
```

### 3. Configure Environment Variables
Copy `server/.env.example` to `server/.env` and fill in your local PostgreSQL password and optional TMDB API key:
```bash
# macOS / Linux
cp server/.env.example server/.env

# Windows PowerShell
Copy-Item server\.env.example server\.env
```

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3001` | Backend server port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed frontend origin for CORS |
| `PGHOST` / `PGPORT` | `localhost` / `5432` | PostgreSQL host and port |
| `PGUSER` / `PGPASSWORD` | `postgres` / *(your password)* | PostgreSQL credentials |
| `PGDATABASE` | `hgrcine` | Target PostgreSQL database name |
| `TMDB_API_KEY` | *(optional)* | TMDB v3 API Key or v4 Read Access Token (falls back to built-in curated Turkish movies if omitted) |

> **Security Note:** `server/.env` is excluded via `.gitignore` — never commit real credentials or API keys.

### 4. Install Dependencies and Run

**Terminal 1 — Backend Server (`http://localhost:3001`):**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 — Frontend Client (`http://localhost:5173`):**
```bash
cd client
npm install
npm run dev
```
*(On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.)*

Open **`http://localhost:5173`** in your browser. To test multi-user matching locally, open a second browser tab and join using the same 6-character room code.

### 🔑 Default Test Accounts
- **Admin:** Username `admin` — Password `1234`
- **Standard User:** Register any new account from the **Sign Up** tab (all self-registered accounts are automatically assigned the `user` role).

---

## 📂 Project Structure

```text
hgrcine/
├── client/                         # React + Vite frontend
│   ├── public/
│   │   ├── custom.css              # External stylesheet (Flex layout, tables, framed sections)
│   │   ├── cinema-bg.svg           # Semi-transparent cinema background pattern
│   │   └── sinema-harita.svg       # 8-genre interactive SVG image map (880x320)
│   ├── src/
│   │   ├── components/             # AuthGate, MagicRings, SwipeDeck, GenreQuiz, TrailerDiscover, DatabaseStats, MembershipForms...
│   │   ├── constants/              # Movie genre constants
│   │   ├── lib/                    # Socket.io client, sessionStorage, Bearer authFetch
│   │   └── App.jsx                 # Main application shell & real-time state
│   └── package.json
├── server/                         # Node.js + Express + Socket.io backend
│   ├── src/
│   │   ├── db/database.js          # PostgreSQL Pool, 7-table initDb(), parameterized queries
│   │   ├── middleware/             # requireAuth (401) & requireAdmin (403) RBAC guards
│   │   ├── routes/                 # roomRoutes.js & memberRoutes.js REST endpoints
│   │   ├── services/               # TMDB API service (timeout/retry/cache) & fallbackMovies.js
│   │   ├── sockets/roomSocket.js   # Real-time room, swipe, and match event handlers
│   │   └── index.js                # Server entry point
│   ├── .env.example                # Environment variable template
│   └── package.json
├── hgrcine.sql                     # PostgreSQL schema & sanitized seed dump
├── LICENSE                         # MIT License
├── .gitignore
└── README.md
```

---

## 📄 License & Author

Distributed under the [MIT License](./LICENSE).

**Author:** [Hogır Tasman](https://github.com/Hogirtsmn)
