--
-- PostgreSQL database dump
--

\restrict WwnGjPzhMhieJ2FoqEIzr2Od4dDpk2kNPEsxRWuVWMzkmuMLT8233AqajahjGk3

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

-- Started on 2026-12-20 01:14:52

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 230 (class 1259 OID 16525)
-- Name: auth_sessions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.auth_sessions (
    token text NOT NULL,
    member_id integer NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.auth_sessions OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16478)
-- Name: matches; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.matches (
    id integer NOT NULL,
    room_code text NOT NULL,
    movie_id integer NOT NULL,
    movie_json text NOT NULL,
    matched_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.matches OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 16477)
-- Name: matches_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.matches_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.matches_id_seq OWNER TO postgres;

--
-- TOC entry 5099 (class 0 OID 0)
-- Dependencies: 226
-- Name: matches_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.matches_id_seq OWNED BY public.matches.id;


--
-- TOC entry 229 (class 1259 OID 16499)
-- Name: members; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.members (
    id integer NOT NULL,
    username text NOT NULL,
    password text NOT NULL,
    ad_soyad text NOT NULL,
    yas integer NOT NULL,
    dogum_tarihi date NOT NULL,
    profil_resmi text NOT NULL,
    adres text NOT NULL,
    telefon text NOT NULL,
    favori_tur text DEFAULT 'Bilim Kurgu'::text NOT NULL,
    eski_uyelik_notu text DEFAULT 'Standart Üye'::text,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    role text DEFAULT 'user'::text NOT NULL,
    CONSTRAINT members_role_check CHECK ((role = ANY (ARRAY['admin'::text, 'user'::text])))
);


ALTER TABLE public.members OWNER TO postgres;

--
-- TOC entry 228 (class 1259 OID 16498)
-- Name: members_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.members_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.members_id_seq OWNER TO postgres;

--
-- TOC entry 5100 (class 0 OID 0)
-- Dependencies: 228
-- Name: members_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.members_id_seq OWNED BY public.members.id;


--
-- TOC entry 223 (class 1259 OID 16434)
-- Name: room_movies; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.room_movies (
    id integer NOT NULL,
    room_code text NOT NULL,
    movie_id integer NOT NULL,
    "position" integer NOT NULL,
    movie_json text NOT NULL
);


ALTER TABLE public.room_movies OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 16433)
-- Name: room_movies_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.room_movies_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.room_movies_id_seq OWNER TO postgres;

--
-- TOC entry 5101 (class 0 OID 0)
-- Dependencies: 222
-- Name: room_movies_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.room_movies_id_seq OWNED BY public.room_movies.id;


--
-- TOC entry 219 (class 1259 OID 16390)
-- Name: rooms; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.rooms (
    code text NOT NULL,
    genre_id text DEFAULT 'all'::text NOT NULL,
    genre_name text DEFAULT 'Tümü'::text NOT NULL,
    host_client_id text NOT NULL,
    status text DEFAULT 'lobby'::text NOT NULL,
    is_fallback boolean DEFAULT false NOT NULL,
    fallback_reason text,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.rooms OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16455)
-- Name: swipes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.swipes (
    id integer NOT NULL,
    room_code text NOT NULL,
    client_id text NOT NULL,
    movie_id integer NOT NULL,
    direction text NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT swipes_direction_check CHECK ((direction = ANY (ARRAY['like'::text, 'pass'::text])))
);


ALTER TABLE public.swipes OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 16454)
-- Name: swipes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.swipes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.swipes_id_seq OWNER TO postgres;

--
-- TOC entry 5102 (class 0 OID 0)
-- Dependencies: 224
-- Name: swipes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.swipes_id_seq OWNED BY public.swipes.id;


--
-- TOC entry 221 (class 1259 OID 16409)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    room_code text NOT NULL,
    client_id text NOT NULL,
    username text NOT NULL,
    socket_id text,
    is_host boolean DEFAULT false NOT NULL,
    is_online boolean DEFAULT true NOT NULL,
    joined_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 16408)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- TOC entry 5103 (class 0 OID 0)
-- Dependencies: 220
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 4896 (class 2604 OID 16481)
-- Name: matches id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.matches ALTER COLUMN id SET DEFAULT nextval('public.matches_id_seq'::regclass);


--
-- TOC entry 4898 (class 2604 OID 16502)
-- Name: members id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.members ALTER COLUMN id SET DEFAULT nextval('public.members_id_seq'::regclass);


--
-- TOC entry 4893 (class 2604 OID 16437)
-- Name: room_movies id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.room_movies ALTER COLUMN id SET DEFAULT nextval('public.room_movies_id_seq'::regclass);


--
-- TOC entry 4894 (class 2604 OID 16458)
-- Name: swipes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swipes ALTER COLUMN id SET DEFAULT nextval('public.swipes_id_seq'::regclass);


--
-- TOC entry 4889 (class 2604 OID 16412)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 5093 (class 0 OID 16525)
-- Dependencies: 230
-- Data for Name: auth_sessions; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.auth_sessions VALUES ('2dc5f5d57eb53d7d9c7f9c40824e451e81af64c277718c5d47a434b1ddf6ae43', 1, '2026-12-10 18:53:42.728603');
INSERT INTO public.auth_sessions VALUES ('b07385fa9ba9536818eef95153552a719c614f2f647c5b5b1dd81a04210fdf2c', 1, '2026-12-10 22:30:53.689275');
INSERT INTO public.auth_sessions VALUES ('8fed9190afadab5e9d70bace40c574ed0f261713d0f21de1c696eb3f7ffea2f4', 1, '2026-12-10 23:46:22.177746');
INSERT INTO public.auth_sessions VALUES ('727a14025cb20cb7afc467a38e031f7b0ba940a918b62cdcc757a1f2fda71a66', 1, '2026-12-12 22:28:07.19544');
INSERT INTO public.auth_sessions VALUES ('7af23ffb639ff71032b648907648a749ffb45d487427c5eec6f6c96adc811094', 1, '2026-12-12 22:28:12.814191');
INSERT INTO public.auth_sessions VALUES ('f1ecc5af3cbf567868546b209c9273914a8f54f4a98a301c21cf90dcaba1ac72', 1, '2026-12-12 22:46:46.242316');
INSERT INTO public.auth_sessions VALUES ('5fc7011e1fb5aefc8121aee5956c4bbe04c83a102b527bf1261e93fe5d213f8c', 1, '2026-12-12 23:35:54.614791');
INSERT INTO public.auth_sessions VALUES ('d1d5df096c00cd0ee20e690919be71febb760f97357f363dbf967ad26fd38396', 1, '2026-12-12 23:46:42.237318');
INSERT INTO public.auth_sessions VALUES ('5ffde7a34bc5fcf6f73360076b5d3a59616604020d76ab277d78297f95154802', 1, '2026-12-12 23:50:34.420715');
INSERT INTO public.auth_sessions VALUES ('eb6d51e153e25a0ae328af4a0a1f35c70054435103123e95777de1fe51fd6f2f', 1, '2026-12-12 23:58:51.429244');
INSERT INTO public.auth_sessions VALUES ('df21aeb654f3ab62d1f2946b3a0e381a53b24c414a2034d4f894cf0013911dc5', 1, '2026-12-13 18:37:00.108197');
INSERT INTO public.auth_sessions VALUES ('7fbb99e9377b28cb7281ce7481fa0a28f674b5ab713595832b26434725ab104e', 1, '2026-12-14 02:30:01.163185');
INSERT INTO public.auth_sessions VALUES ('9b6b8bc6e2d95a4e22bffbd93c09d742e3e9284eaad7099fb4920647d7445bd8', 1, '2026-12-14 02:49:42.631045');
INSERT INTO public.auth_sessions VALUES ('0d97b66e68edf81428307c2764615460cf006f8baa2baa6aa3c9f5c7feaa402e', 1, '2026-12-20 00:42:27.575451');
INSERT INTO public.auth_sessions VALUES ('ade8d2711fbd15d7e0af0035840092a28b3bb0dbf1e905655ceb34d0519adabb', 58, '2026-12-20 00:42:38.06385');


--
-- TOC entry 5090 (class 0 OID 16478)
-- Dependencies: 227
-- Data for Name: matches; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.matches VALUES (2, 'C5N9UB', 27205, '{"id":27205,"title":"Başlangıç (Inception)","releaseYear":"2010","rating":8.4,"overview":"Dom Cobb, rüyaların en savunmasız anında bilinçaltının derinliklerinden değerli sırları çalabilen yetenekli bir hırsızdır. Bu kez bir fikri çalmak değil, bir zihne yerleştirmek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg","genreIds":[28,878,12],"genres":["Aksiyon","Bilim Kurgu","Macera"]}', '2026-12-10 23:46:06.661696');
INSERT INTO public.matches VALUES (3, 'JP8MDU', 1368337, '{"id":1368337,"title":"Odyssey","releaseYear":"2026","rating":8,"overview":"Homeros''un yaklaşık 2700 yıl önce yazdığı Odysseia destanından uyarlanan Christopher Nolan imzalı film Truva Savaşı kazanıldıktan sonra evlerine dönmek üzere yolculuğa çıkan İthaka''nın efsanevi kralı Odysseus ve askerlerinin yaşadıkları maceraları konu alıyor.","posterUrl":"https://image.tmdb.org/t/p/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.jpg","genreIds":[12,28,14],"genres":["Macera","Aksiyon"]}', '2026-12-12 22:29:18.913138');
INSERT INTO public.matches VALUES (5, 'GUVQ2A', 1400940, '{"id":1400940,"title":"Clayface","releaseYear":"2026","rating":7.7,"overview":"Matt Hagen’ın Gotham sokaklarından Hollywood’un başrollerine uzanan hızlı yükselişi, yerel bir suç baronunun hamlesiyle korkunç şekilde tanınmaz hale gelmesi sonucu yarıda kesilir. Ekibi tarafından yüzüstü bırakılan ve tutunacak hiçbir şeyi kalmayan Matt, kendisini mucizevi bir şekilde eski haline getireceğine inandığı son teknoloji bir tedavinin peşine düşer. Ancak bu tedavi beklenmedik bir şekilde gerçeklikle olan bağını koparmaya başlar ve onu, önüne çıkan her şeyi yutan yıkıcı bir intikam sarmalına sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/1Xkpx33q2wZ9DEfdJbz1l1id00A.jpg","genreIds":[27,53,878],"genres":["Korku","Gerilim","Bilim Kurgu"]}', '2026-12-14 02:37:28.84653');


--
-- TOC entry 5092 (class 0 OID 16499)
-- Dependencies: 229
-- Data for Name: members; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.members VALUES (57, 'yusa', '1234', 'Yuşa Tekdemir', 22, '2004-06-15', 'https://api.dicebear.com/9.x/avataaars/svg?seed=Yusa', 'Esenler, İstanbul', '0532 210 34 56', 'Aksiyon', 'Misafir', '2026-12-20 00:32:41.660731', 'user');
INSERT INTO public.members VALUES (1, 'admin', '1234', 'Hogır Tasman', 21, '2005-01-05', 'https://api.dicebear.com/9.x/avataaars/svg?seed=HogirTasman', 'Maslak Mah. Sinema Cad. No:12 Sarıyer / İstanbul', '0532 100 12 34', 'Bilim Kurgu', 'Misafir', '2026-12-10 17:45:09.628322', 'admin');
INSERT INTO public.members VALUES (58, 'yavuz', '1234', 'Yavuz Bılbıl', 21, '2005-03-12', 'https://api.dicebear.com/9.x/avataaars/svg?seed=Yavuz', 'Şişli, İstanbul', '0534 321 45 67', 'Dram', 'Misafir', '2026-12-20 00:32:41.660731', 'user');
INSERT INTO public.members VALUES (59, 'hamza', '1234', 'Hamza Yazıcı', 24, '2002-11-08', 'https://api.dicebear.com/9.x/avataaars/svg?seed=Hamza', 'Beylikdüzü, İstanbul', '0535 432 56 78', 'Korku', 'Misafir', '2026-12-20 00:32:41.660731', 'user');


--
-- TOC entry 5086 (class 0 OID 16434)
-- Dependencies: 223
-- Data for Name: room_movies; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.room_movies VALUES (22, 'C5N9UB', 157336, 1, '{"id":157336,"title":"Yıldızlararası (Interstellar)","releaseYear":"2014","rating":8.4,"overview":"Dünya üzerindeki yaşam sona yaklaşırken bir grup kaşif, insanlık için yeni bir yuva bulmak üzere solucan deliğinden geçerek galaksiler arası tehlikeli bir yolculuğa çıkar.","posterUrl":"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg","genreIds":[12,18,878],"genres":["Macera","Dram","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (21, 'C5N9UB', 27205, 0, '{"id":27205,"title":"Başlangıç (Inception)","releaseYear":"2010","rating":8.4,"overview":"Dom Cobb, rüyaların en savunmasız anında bilinçaltının derinliklerinden değerli sırları çalabilen yetenekli bir hırsızdır. Bu kez bir fikri çalmak değil, bir zihne yerleştirmek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg","genreIds":[28,878,12],"genres":["Aksiyon","Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (23, 'C5N9UB', 496243, 2, '{"id":496243,"title":"Parazit (Parasite)","releaseYear":"2019","rating":8.5,"overview":"Yoksul Kim ailesi, zengin Park ailesinin lüks malikanesine birer birer sızar. Ancak beklenmedik bir sır, iki aile arasındaki dengeyi altüst edecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg","genreIds":[35,53,18],"genres":["Komedi","Gerilim","Dram"]}');
INSERT INTO public.room_movies VALUES (24, 'C5N9UB', 155, 3, '{"id":155,"title":"Kara Şövalye (The Dark Knight)","releaseYear":"2008","rating":8.5,"overview":"Batman, Teğmen Gordon ve Savcı Harvey Dent, Gotham şehrini suçtan temizlemeye çalışırken kaosun efendisi Joker tüm şehri karanlığa sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg","genreIds":[28,18,53],"genres":["Aksiyon","Dram","Gerilim"]}');
INSERT INTO public.room_movies VALUES (25, 'C5N9UB', 120467, 4, '{"id":120467,"title":"Büyük Budapeşte Oteli","releaseYear":"2014","rating":8,"overview":"İki savaş arası dönemde ünlü bir Avrupa otelinin efsanevi konsiyerji Gustave H. ve genç lobi görevlisi Zero, çalınan paha biçilmez bir tablonun peşinde absürt bir maceraya atılır.","posterUrl":"https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg","genreIds":[35,18],"genres":["Komedi","Dram"]}');
INSERT INTO public.room_movies VALUES (26, 'C5N9UB', 324857, 5, '{"id":324857,"title":"Örümcek-Adam: Örümcek Evreninde","releaseYear":"2018","rating":8.4,"overview":"Genç Miles Morales, paralel evrenlerden gelen diğer Örümcek-Kahramanlarla güçlerini birleştirerek tüm gerçekliği tehdit eden Kingpin planını durdurmak zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg","genreIds":[16,28,12,878],"genres":["Animasyon","Aksiyon","Macera","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (27, 'C5N9UB', 419430, 6, '{"id":419430,"title":"Kapan (Get Out)","releaseYear":"2017","rating":7.6,"overview":"Chris, kız arkadaşının ailesiyle hafta sonu tanışmak için şehir dışındaki malikaneye gider. Başta sıcak görünen bu ziyaret hızla tüyler ürpertici bir kâbusa dönüşür.","posterUrl":"https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg","genreIds":[27,53],"genres":["Korku","Gerilim"]}');
INSERT INTO public.room_movies VALUES (28, 'C5N9UB', 129, 7, '{"id":129,"title":"Ruhların Kaçışı (Spirited Away)","releaseYear":"2001","rating":8.5,"overview":"On yaşındaki Chihiro, ailesiyle taşındığı yeni kasabada gizemli bir ruhlar dünyasına adım atar. Anne ve babasını kurtarmak için büyülü bir hamamda çalışmaya başlar.","posterUrl":"https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg","genreIds":[16,12],"genres":["Animasyon","Macera"]}');
INSERT INTO public.room_movies VALUES (29, 'C5N9UB', 313369, 8, '{"id":313369,"title":"Aşıklar Şehri (La La Land)","releaseYear":"2016","rating":7.9,"overview":"Los Angeles sokaklarında hayallerinin peşinden koşan caz piyanisti Sebastian ve oyuncu adayı Mia, aşk ile kariyer tutkuları arasında unutulmaz bir yolculuğa çıkar.","posterUrl":"https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg","genreIds":[35,18,10749],"genres":["Komedi","Dram","Romantik"]}');
INSERT INTO public.room_movies VALUES (30, 'C5N9UB', 438631, 9, '{"id":438631,"title":"Dune: Çöl Gezegeni","releaseYear":"2021","rating":7.8,"overview":"Genç Paul Atreides, ailesinin ve halkının geleceğini korumak için evrendeki en tehlikeli ama en değerli gezegen olan Arrakis’e doğru kaderini değiştirecek bir yolculuğa çıkar.","posterUrl":"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg","genreIds":[878,12,28],"genres":["Bilim Kurgu","Macera","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (31, 'C5N9UB', 493922, 10, '{"id":493922,"title":"Ayin (Hereditary)","releaseYear":"2018","rating":7.3,"overview":"Büyükannelerinin ölümünün ardından Graham ailesi, soylarına dair karanlık ve kaçınılmaz sırları keşfetmeye başlar.","posterUrl":"https://image.tmdb.org/t/p/w500/p9fmuz2Oj3HtEJEqbIwkFGUhVUu.jpg","genreIds":[27,18,53],"genres":["Korku","Dram","Gerilim"]}');
INSERT INTO public.room_movies VALUES (32, 'C5N9UB', 546554, 11, '{"id":546554,"title":"Bıçaklar Çekildi (Knives Out)","releaseYear":"2019","rating":7.8,"overview":"Ünlü polisiye yazarı Harlan Thrombey, 85. doğum günü partisinde gizemli biçimde ölünce dedektif Benoit Blanc, sırlarla dolu ailenin her ferdini sorguya çeker.","posterUrl":"https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg","genreIds":[35,53],"genres":["Komedi","Gerilim"]}');
INSERT INTO public.room_movies VALUES (33, 'JP8MDU', 1368337, 0, '{"id":1368337,"title":"Odyssey","releaseYear":"2026","rating":8,"overview":"Homeros''un yaklaşık 2700 yıl önce yazdığı Odysseia destanından uyarlanan Christopher Nolan imzalı film Truva Savaşı kazanıldıktan sonra evlerine dönmek üzere yolculuğa çıkan İthaka''nın efsanevi kralı Odysseus ve askerlerinin yaşadıkları maceraları konu alıyor.","posterUrl":"https://image.tmdb.org/t/p/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.jpg","genreIds":[12,28,14],"genres":["Macera","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (34, 'JP8MDU', 1400940, 1, '{"id":1400940,"title":"Clayface","releaseYear":"2026","rating":7.7,"overview":"Matt Hagen’ın Gotham sokaklarından Hollywood’un başrollerine uzanan hızlı yükselişi, yerel bir suç baronunun hamlesiyle korkunç şekilde tanınmaz hale gelmesi sonucu yarıda kesilir. Ekibi tarafından yüzüstü bırakılan ve tutunacak hiçbir şeyi kalmayan Matt, kendisini mucizevi bir şekilde eski haline getireceğine inandığı son teknoloji bir tedavinin peşine düşer. Ancak bu tedavi beklenmedik bir şekilde gerçeklikle olan bağını koparmaya başlar ve onu, önüne çıkan her şeyi yutan yıkıcı bir intikam sarmalına sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/1Xkpx33q2wZ9DEfdJbz1l1id00A.jpg","genreIds":[27,53,878],"genres":["Korku","Gerilim","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (35, 'JP8MDU', 969681, 2, '{"id":969681,"title":"Örümcek-Adam: Yepyeni Bir Gün","releaseYear":"2026","rating":8.4,"overview":"Artık onu hatırlamayan bir dünyada tam zamanlı olarak Örümcek Adamlık yapmak ve eski arkadaşlarının hayatlarına o olmadan devam ettiklerini görmenin yarattığı baskı, Peter Parker''da kontrol edemeyeceği bir değişimi tetikler. Ancak bu değişim; şehre ve sevdiklerine yönelik olan yeni bir tehdidi, yani kimsenin göremediği güçlü bir düşmanı durdurabilecek tek şey de olabilir.","posterUrl":"https://image.tmdb.org/t/p/w500/9r8kzuHQ4m9vvoyJO3fVH5nj8yC.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (36, 'JP8MDU', 1300968, 3, '{"id":1300968,"title":"Açlık Oyunları: Hasatta Gündoğumu","releaseYear":"2026","rating":7.6,"overview":"Açlık Oyunları olaylarından 24 yıl öncesine, 50. Açlık Oyunları ya da diğer adıyla İkinci Çeyrek Kıyamet''in kura çekimi için Panem dünyasına geri dönün.","posterUrl":"https://image.tmdb.org/t/p/w500/6C1nypUUUUUdX4XTCG2LdZXXo4Y.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (37, 'JP8MDU', 1137888, 4, '{"id":1137888,"title":"Sihirli Torba","releaseYear":"2026","rating":6.5,"overview":"Noel Baba''nın simgesi olan kırmızı torbası, kin güden asi bir elf tarafından çalınınca, Noel birdenbire tehlikeye girer. Yılın en önemli gecesi hızla yaklaşırken Noel Baba, \"Yaramazlar Listesi\"nden bir hırsız seçer. Bu hırsız, elflerin ve ren geyiğinin de yardımıyla, suç işleme konusunda yetenekli bir ekip kurar ve hayatlarının en beklenmedik soygununu gerçekleştirir.","posterUrl":"https://image.tmdb.org/t/p/w500/3ts1m51RycnJSrDNK7kPYO7IGfy.jpg","genreIds":[10751,35,28,14],"genres":["Komedi","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (38, 'JP8MDU', 1437511, 5, '{"id":1437511,"title":"Bir Banka Nasıl Soyulur","releaseYear":"2026","rating":6.5,"overview":"Sosyal medyayı ustalıkla kullanan bir grup banka soyguncusu, gerçekleştirdikleri planlı soygunları internet üzerinden canlı yayınlamaya başlar. Ancak giderek artan viral şöhretlerinin, onları deneyimli bir FBI ajanı ile yetenekli bir yazılım mühendisinin açık hedefi haline getirdiğinden habersizdirler. Bu beklenmedik ikilinin çemberi giderek daraltmasına rağmen sınırları zorlamaktan vazgeçmeyen suç örgütü hem kendi inançları hem de şimdiye kadarki en iddialı soygunları için her şeyi riske atacaktır.","posterUrl":"https://image.tmdb.org/t/p/w500/weIxIAPibAFqBoqYmJWMNowPQM1.jpg","genreIds":[28,80,53],"genres":["Aksiyon","Gerilim"]}');
INSERT INTO public.room_movies VALUES (39, 'JP8MDU', 771, 6, '{"id":771,"title":"Evde Tek Başına","releaseYear":"1990","rating":7.5,"overview":"Sekiz yaşındaki Kevin McCallister evin reisi olur, hem de bir gecede! Ailesi noel tatiline gidince yanlışlıkla evde unutulan Kevin, evi yılbaşı için süslemekle meşguldür. Fakat Kevin evinin duvarlarını renkli şeritler ve püsküllü oyuncaklarla süslemez. İki hırsız Kevin''ın ailesinin yokluğundan yararlanarak eve girmeye çalışır. Kevin ise onları karşılamak için bubi tuzaklarından oluşan bir donanım hazırlamıştır.","posterUrl":"https://image.tmdb.org/t/p/w500/eW5LQO6pyd3WyFUvyeL5WAffZmL.jpg","genreIds":[35,10751],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (40, 'JP8MDU', 791523, 7, '{"id":791523,"title":"Vahşi Orman","releaseYear":"2026","rating":8.3,"overview":"Prue McKeel isimli bir çocuk, küçük erkek kardeşi bir karga sürüsü tarafından kaçırıldıktan sonra Oregon''un hemen ötesindeki gizli ve büyülü vahşi ormanda umutsuz bir arama çalışmasına girişir. Talihsiz ama sadık sınıf arkadaşı Curtis''in de katılımıyla Prue; konuşan hayvanların, haydutların, keder ve hırsla hareket eden güçlü figürlerin dünyasında yol alır. İkili, ormanın dengesini tehdit eden bir çatışmaya sürüklenirken güç ve inancı keşfetmek zorundadırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/lRzszeQzp1sLEsVMdvHFKsdorcI.jpg","genreIds":[16,12,14],"genres":["Animasyon","Macera"]}');
INSERT INTO public.room_movies VALUES (41, 'JP8MDU', 1153576, 8, '{"id":1153576,"title":"Street Fighter","releaseYear":"2026","rating":6.5,"overview":"Dövüşçü Ryu yapılan ilk \"Dünya Savaşçısı\" Turnuvasında Dark Hadou tekniğini kullanarak dövüşçü Sagat''ı yenmeyi başarır. Bu karanlık dövüş tekniği iblis Akuma''nın dikkatini çeker ve Ryu''yu bu tekniği tekrar kullanmaya zorlamak için ustası Gouken''i öldürür. Ryu Dark Hadou tekniğini yeniden kullanınca en yakın arkadaşı ama karakterleri tamamen zıt olan Ken ile yolları ayrılır. Ta ki 6 yıl sonra ikinci \"Dünya Savaşçısı\" turnuvası için intikam peşindeki gizemli bir kadından davet alana kadar.","posterUrl":"https://image.tmdb.org/t/p/w500/p7rhLltWk0wx6cNB0uPl95wPTUG.jpg","genreIds":[28,14],"genres":["Aksiyon"]}');
INSERT INTO public.room_movies VALUES (42, 'JP8MDU', 1255833, 9, '{"id":1255833,"title":"Balina Düşüşü","releaseYear":"2026","rating":7.2,"overview":"Babasının kalıntılarını aramak için dalış yapan Jay Gardiner, dev bir ispermeçet balinası tarafından yutulur ve oksijeni tükenmeden balinadan kurtulmaya çalışır.","posterUrl":"https://image.tmdb.org/t/p/w500/uIkjsuUOMnliwh0l7OorEbzCvdz.jpg","genreIds":[53],"genres":["Gerilim"]}');
INSERT INTO public.room_movies VALUES (43, 'JP8MDU', 1765072, 10, '{"id":1765072,"title":"Her Şey Ortada","releaseYear":"2026","rating":8.3,"overview":"Hapishaneye gönderilmesine otuz dört gün kala, kötü şöhretli Theranos''un kurucusu Elizabeth Holmes, şüpheci bir film ekibini her hareketini belgelemeye davet eder. Samimi bir portre olarak başlayan bu süreç, akıl almaz üç yıllık bir yolculuğa dönüşür.","posterUrl":"https://image.tmdb.org/t/p/w500/lsgXMiAd3r5rtCjzS09Aao8jXNJ.jpg","genreIds":[99],"genres":["Sinema"]}');
INSERT INTO public.room_movies VALUES (44, 'JP8MDU', 693134, 11, '{"id":693134,"title":"Dune: Çöl Gezegeni – Bölüm İki","releaseYear":"2024","rating":8.1,"overview":"Paul, Harkonnen ailesinin saldırısından kurtulduktan sonra Fremenler ile birlikte yaşamaya başlar. Fremenler''in yardımı ile, Arrakis''in kontrolüne yeniden sahip olmak ve evrenin kaderini değiştirmek için mücadele eder. Fremenler, Paul''un liderliğinde Arrakis gezegenini özgürleştireceklerine ve galakside eşitlik ile adaleti sağlayacaklarına inanırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/tihf8Trht9zP3scmUQfvGlAY9FU.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (45, 'JP8MDU', 755898, 12, '{"id":755898,"title":"Dünyalar Savaşı","releaseYear":"2025","rating":4,"overview":"Bilim kurgu türünde dönüm noktası sayılan aynı isimli kitabın bu yepyeni yorumunda devasa bir istila gerçekleşmek üzere. Günümüz teknoloji, gözetim ve mahremiyet temalarının işlendiğ heyecan verici bu dünya dışı macera için ünlü aktris Eva Longoria, ikonik rapçi ve aktor Ice Cube, Michael O’Neill ve Iman Benson bir araya geliyor.","posterUrl":"https://image.tmdb.org/t/p/w500/iFWDt2eS91aK1TLxZT1rEZq3QB3.jpg","genreIds":[878,53],"genres":["Bilim Kurgu","Gerilim"]}');
INSERT INTO public.room_movies VALUES (46, 'JP8MDU', 687163, 13, '{"id":687163,"title":"Kurtuluş Projesi","releaseYear":"2026","rating":8.6,"overview":"Fen bilgisi öğretmeni Ryland Grace, evinden ışık yılları uzakta bir uzay gemisinde uyanır, kim olduğuna ya da oraya nasıl geldiğine dair hiçbir şey hatırlamaz. Hafızası yavaş yavaş yerine gelirken görevini de çözmeye başlar: Güneşin sönmesine neden olan gizemli maddenin sırrını çözmek. Dünyadaki her şeyi yok olmaktan kurtarmak için tüm bilimsel bilgisine ve sıra dışı fikirlerine başvurmak zorundadır. Ancak beklenmedik bir dostluk, bu görevi tek başına yapmak zorunda kalmayacağı anlamına gelecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/suFNqtGOi0BsBI3uJPKkDXCwgVI.jpg","genreIds":[878,12,35],"genres":["Bilim Kurgu","Macera","Komedi"]}');
INSERT INTO public.room_movies VALUES (47, 'JP8MDU', 438631, 14, '{"id":438631,"title":"Dune: Çöl Gezegeni","releaseYear":"2021","rating":7.8,"overview":"Paul Atreides, kavrayışının ötesinde büyük bir kaderle dünyaya gelmiş zeki ve yetenekli bir gençtir. Paul, ailesinin ve halkının geleceğini güvence altına almak için evrendeki en tehlikeli gezegene gitmek zorunda kalır. İnsanlığın en büyük potansiyelini açığa çıkarma gücüne sahip, var olan en değerli maddenin tek kaynağı olan gezegenin üzerinde kötü niyetli güçler çatışmaya tutuşurken, yalnızca korkularını yenebilenler hayatta kalabilecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/roeYIqWHyVHcjWDk6SOaepNEk0y.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (48, 'JP8MDU', 872585, 15, '{"id":872585,"title":"Oppenheimer","releaseYear":"2023","rating":8,"overview":"İkinci Dünya Savaşı sırasında atom bombasının geliştirilmesine liderlik eden Amerikalı fizikçi J. Robert Oppenheimer''ın hikayesi. Manhattan Projesi''nin başına geçen Oppenheimer, insanlık tarihini değiştirecek bu ölümcül icadı hayata geçirirken, yarattığı gücün doğuracağı vicdani ve siyasi sonuçlarla da yüzleşmek zorunda kalır.","posterUrl":"https://image.tmdb.org/t/p/w500/mmZi0tyPFfbcCqEsJIPxVldCPOL.jpg","genreIds":[18,36,10752],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (136, '9WG5SA', 1623160, 3, '{"id":1623160,"title":"Başkaları Adına","releaseYear":"2026","rating":7.9,"overview":"Bir adam itirafte bulunmak için karakola gelir. Ancak kısa süre sonra, imkânsız görünen bir cinayetle bağlantılı akılalmaz bir oyunu başlatacak büyük bir planı açığa çıkarır.","posterUrl":"https://image.tmdb.org/t/p/w500/4g77pG5VsQzcWW660Q9ayFwUNCf.jpg","genreIds":[9648,53,80],"genres":["Gerilim"]}');
INSERT INTO public.room_movies VALUES (49, 'JP8MDU', 1423191, 16, '{"id":1423191,"title":"Resident Evil","releaseYear":"2026","rating":7.5,"overview":"Uzak bir hastaneye paket götürmekle görevlendirilen talihsiz bir kurye, vardığında kendini aniden bir salgının tam ortasında bulur. Hayatta kalabilmek için mutasyona uğramış yaratık sürülerine karşı amansız bir mücadele vermek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/yXs3qdcTxteZnZZH78xvm7Q6iK2.jpg","genreIds":[27,878,12],"genres":["Korku","Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (50, 'JP8MDU', 157336, 17, '{"id":157336,"title":"Yıldızlararası","releaseYear":"2014","rating":8.5,"overview":"Dünya''nın kuraklık ve kıtlıkla yok oluşun eşiğine geldiği bir gelecekte, insanlığın hayatta kalabilmesi için yeni bir yuva bulması şarttır. Keşfedilen gizemli bir solucan deliği, bir grup astronot ve bilim insanına insanlık tarihinin en önemli görevini üstlenme fırsatı verir. Eski bir NASA pilotu olan Cooper, ailesini geride bırakarak yıldızlararası bir yolculuğa çıkar ve bilinmeyen galaksilerde insanlığın kurtuluşunu arar.","posterUrl":"https://image.tmdb.org/t/p/w500/xbiycuc84TrieEWwkkuH2hoEa9S.jpg","genreIds":[12,18,878],"genres":["Macera","Dram","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (51, 'JP8MDU', 1058424, 18, '{"id":1058424,"title":"Hope","releaseYear":"2026","rating":7.1,"overview":"Güney Kore’nin gözden ırak sahil kasabası Hope Harbor’da, polis şefi Bum-seok ve memur Sung-ae, kasabayı kaosa sürükleyen gizemli bir yaratığı bulmakla görevlendirilir. Yakındaki ormanda ise, aralarında Sung-ki’nin de bulunduğu bir grup avcı canavarın izini sürmek için harekete geçer; ancak çok geçmeden avcıyken av konumuna düşerler. Fakat hiçbir şey göründüğü gibi değildir ve algılar aldatıcı olabilir. Gafletle ekilen felaket tohumları, insanlar arasındaki çatışmalarla körüklenerek kontrolden çıkacak ve kozmik boyutlarda bir trajediye dönüşecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/bwJE5UPzgiANYmux3t1dccYU0yc.jpg","genreIds":[878,9648,28],"genres":["Bilim Kurgu","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (52, 'JP8MDU', 1339713, 19, '{"id":1339713,"title":"Saplantı","releaseYear":"2026","rating":8.1,"overview":"​Hoşlandığı kızın kalbini kazanmak için gizemli \"Tek Dilek Söğüdü\"nü (One Wish Willow) kıran umutsuz bir romantik, tam da dilediği şeye kavuşur; ancak çok geçmeden bazı arzuların karanlık ve tekinsiz bir bedeli olduğunu keşfeder.","posterUrl":"https://image.tmdb.org/t/p/w500/nriiXc6VbD6qWBj7INOElJbX8mp.jpg","genreIds":[27,53],"genres":["Korku","Gerilim"]}');
INSERT INTO public.room_movies VALUES (137, '9WG5SA', 1515392, 4, '{"id":1515392,"title":"Hayatımın En Kötü Günü","releaseYear":"2026","rating":6.1,"overview":"Cameron Diaz''ın başrolde olduğu bu komedide kızına verdiği küçük bir sözü tutmak için mücadele eden bekâr anne Joy, hayatının en kötü ve en çılgın günlerinden birini geçiriyor.","posterUrl":"https://image.tmdb.org/t/p/w500/1dZ6tVBmhobjGL9DcDQvnbN0Nyq.jpg","genreIds":[35],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (138, '9WG5SA', 1300968, 5, '{"id":1300968,"title":"Açlık Oyunları: Hasatta Gündoğumu","releaseYear":"2026","rating":7.6,"overview":"Açlık Oyunları olaylarından 24 yıl öncesine, 50. Açlık Oyunları ya da diğer adıyla İkinci Çeyrek Kıyamet''in kura çekimi için Panem dünyasına geri dönün.","posterUrl":"https://image.tmdb.org/t/p/w500/6C1nypUUUUUdX4XTCG2LdZXXo4Y.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (139, '9WG5SA', 1368337, 6, '{"id":1368337,"title":"Odyssey","releaseYear":"2026","rating":8,"overview":"Homeros''un yaklaşık 2700 yıl önce yazdığı Odysseia destanından uyarlanan Christopher Nolan imzalı film Truva Savaşı kazanıldıktan sonra evlerine dönmek üzere yolculuğa çıkan İthaka''nın efsanevi kralı Odysseus ve askerlerinin yaşadıkları maceraları konu alıyor.","posterUrl":"https://image.tmdb.org/t/p/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.jpg","genreIds":[12,28,14],"genres":["Macera","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (140, '9WG5SA', 1400940, 7, '{"id":1400940,"title":"Clayface","releaseYear":"2026","rating":7.7,"overview":"Matt Hagen’ın Gotham sokaklarından Hollywood’un başrollerine uzanan hızlı yükselişi, yerel bir suç baronunun hamlesiyle korkunç şekilde tanınmaz hale gelmesi sonucu yarıda kesilir. Ekibi tarafından yüzüstü bırakılan ve tutunacak hiçbir şeyi kalmayan Matt, kendisini mucizevi bir şekilde eski haline getireceğine inandığı son teknoloji bir tedavinin peşine düşer. Ancak bu tedavi beklenmedik bir şekilde gerçeklikle olan bağını koparmaya başlar ve onu, önüne çıkan her şeyi yutan yıkıcı bir intikam sarmalına sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/1Xkpx33q2wZ9DEfdJbz1l1id00A.jpg","genreIds":[27,53,878],"genres":["Korku","Gerilim","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (141, '9WG5SA', 693134, 8, '{"id":693134,"title":"Dune: Çöl Gezegeni – Bölüm İki","releaseYear":"2024","rating":8.1,"overview":"Paul, Harkonnen ailesinin saldırısından kurtulduktan sonra Fremenler ile birlikte yaşamaya başlar. Fremenler''in yardımı ile, Arrakis''in kontrolüne yeniden sahip olmak ve evrenin kaderini değiştirmek için mücadele eder. Fremenler, Paul''un liderliğinde Arrakis gezegenini özgürleştireceklerine ve galakside eşitlik ile adaleti sağlayacaklarına inanırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/tihf8Trht9zP3scmUQfvGlAY9FU.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (142, '9WG5SA', 771, 9, '{"id":771,"title":"Evde Tek Başına","releaseYear":"1990","rating":7.5,"overview":"Sekiz yaşındaki Kevin McCallister evin reisi olur, hem de bir gecede! Ailesi noel tatiline gidince yanlışlıkla evde unutulan Kevin, evi yılbaşı için süslemekle meşguldür. Fakat Kevin evinin duvarlarını renkli şeritler ve püsküllü oyuncaklarla süslemez. İki hırsız Kevin''ın ailesinin yokluğundan yararlanarak eve girmeye çalışır. Kevin ise onları karşılamak için bubi tuzaklarından oluşan bir donanım hazırlamıştır.","posterUrl":"https://image.tmdb.org/t/p/w500/eW5LQO6pyd3WyFUvyeL5WAffZmL.jpg","genreIds":[35,10751],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (143, '9WG5SA', 438631, 10, '{"id":438631,"title":"Dune: Çöl Gezegeni","releaseYear":"2021","rating":7.8,"overview":"Paul Atreides, kavrayışının ötesinde büyük bir kaderle dünyaya gelmiş zeki ve yetenekli bir gençtir. Paul, ailesinin ve halkının geleceğini güvence altına almak için evrendeki en tehlikeli gezegene gitmek zorunda kalır. İnsanlığın en büyük potansiyelini açığa çıkarma gücüne sahip, var olan en değerli maddenin tek kaynağı olan gezegenin üzerinde kötü niyetli güçler çatışmaya tutuşurken, yalnızca korkularını yenebilenler hayatta kalabilecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/roeYIqWHyVHcjWDk6SOaepNEk0y.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (144, '9WG5SA', 1286656, 11, '{"id":1286656,"title":"Ben, Rocky","releaseYear":"2026","rating":8.1,"overview":"Oyunculuk sektöründe var olma mücadelesi veren ve fiziksel özellikleri nedeniyle başrol için uygun görülmeyen Sylvester Stallone, kendi kariyerini şekillendirmek amacıyla kısa sürede bir senaryo yazar. Yapımcılar senaryoyu beğenmesine rağmen başrolde farklı tanınmış oyuncuları oynatmak ister ve projeyi devretmesi için Stallone''a yüksek para teklifleri sunar. Stallone, bu teklifleri reddederek kendi yazdığı karakteri canlandırmakta ısrar eder ve aktörlük kariyerini başlatma yönünde adım atar.","posterUrl":"https://image.tmdb.org/t/p/w500/xE5tY3lppZUyG7WKKThsuYHuAHr.jpg","genreIds":[18,36],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (145, '9WG5SA', 755898, 12, '{"id":755898,"title":"Dünyalar Savaşı","releaseYear":"2025","rating":4,"overview":"Bilim kurgu türünde dönüm noktası sayılan aynı isimli kitabın bu yepyeni yorumunda devasa bir istila gerçekleşmek üzere. Günümüz teknoloji, gözetim ve mahremiyet temalarının işlendiğ heyecan verici bu dünya dışı macera için ünlü aktris Eva Longoria, ikonik rapçi ve aktor Ice Cube, Michael O’Neill ve Iman Benson bir araya geliyor.","posterUrl":"https://image.tmdb.org/t/p/w500/iFWDt2eS91aK1TLxZT1rEZq3QB3.jpg","genreIds":[878,53],"genres":["Bilim Kurgu","Gerilim"]}');
INSERT INTO public.room_movies VALUES (146, '9WG5SA', 299536, 13, '{"id":299536,"title":"Avengers: Sonsuzluk Savaşı","releaseYear":"2018","rating":8.2,"overview":"Kaptan Amerika ve Iron Man''in arasında yaşanan olayların ardından bölünen kahramanlarımız, birbirlerinden uzaklara savrulurlar. Hepsi kendi yandaşlarıyla dünyayı korumaya çalışmaktadır. Ancak dünyanın kaderi bir kez daha tehlikeye girer. Sınırsız bir güç kaynağı olan sonsuzluk taşlarının peşine düşen Thanos, dünyanın gördüğü en büyük tehdittir. İnsanlığın kaderi bir kez daha, insanlık için savaşmaya ant içmiş kahramanlarımız elindedir. Hiçbir süper kahramanın tek başına yenemeyeceği büyüklükteki bu tehdit için ekipler birleşmeli ve tehdide tüm güçleriyle karşı koymalıdır...","posterUrl":"https://image.tmdb.org/t/p/w500/7FQTJyrvhUp9oYDhHgujWRlxUES.jpg","genreIds":[12,28,878],"genres":["Macera","Aksiyon","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (147, '9WG5SA', 157336, 14, '{"id":157336,"title":"Yıldızlararası","releaseYear":"2014","rating":8.5,"overview":"Dünya''nın kuraklık ve kıtlıkla yok oluşun eşiğine geldiği bir gelecekte, insanlığın hayatta kalabilmesi için yeni bir yuva bulması şarttır. Keşfedilen gizemli bir solucan deliği, bir grup astronot ve bilim insanına insanlık tarihinin en önemli görevini üstlenme fırsatı verir. Eski bir NASA pilotu olan Cooper, ailesini geride bırakarak yıldızlararası bir yolculuğa çıkar ve bilinmeyen galaksilerde insanlığın kurtuluşunu arar.","posterUrl":"https://image.tmdb.org/t/p/w500/xbiycuc84TrieEWwkkuH2hoEa9S.jpg","genreIds":[12,18,878],"genres":["Macera","Dram","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (73, 'PNA65S', 1368337, 0, '{"id":1368337,"title":"Odyssey","releaseYear":"2026","rating":8,"overview":"Homeros''un yaklaşık 2700 yıl önce yazdığı Odysseia destanından uyarlanan Christopher Nolan imzalı film Truva Savaşı kazanıldıktan sonra evlerine dönmek üzere yolculuğa çıkan İthaka''nın efsanevi kralı Odysseus ve askerlerinin yaşadıkları maceraları konu alıyor.","posterUrl":"https://image.tmdb.org/t/p/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.jpg","genreIds":[12,28,14],"genres":["Macera","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (74, 'PNA65S', 1400940, 1, '{"id":1400940,"title":"Clayface","releaseYear":"2026","rating":7.7,"overview":"Matt Hagen’ın Gotham sokaklarından Hollywood’un başrollerine uzanan hızlı yükselişi, yerel bir suç baronunun hamlesiyle korkunç şekilde tanınmaz hale gelmesi sonucu yarıda kesilir. Ekibi tarafından yüzüstü bırakılan ve tutunacak hiçbir şeyi kalmayan Matt, kendisini mucizevi bir şekilde eski haline getireceğine inandığı son teknoloji bir tedavinin peşine düşer. Ancak bu tedavi beklenmedik bir şekilde gerçeklikle olan bağını koparmaya başlar ve onu, önüne çıkan her şeyi yutan yıkıcı bir intikam sarmalına sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/1Xkpx33q2wZ9DEfdJbz1l1id00A.jpg","genreIds":[27,53,878],"genres":["Korku","Gerilim","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (75, 'PNA65S', 969681, 2, '{"id":969681,"title":"Örümcek-Adam: Yepyeni Bir Gün","releaseYear":"2026","rating":8.4,"overview":"Artık onu hatırlamayan bir dünyada tam zamanlı olarak Örümcek Adamlık yapmak ve eski arkadaşlarının hayatlarına o olmadan devam ettiklerini görmenin yarattığı baskı, Peter Parker''da kontrol edemeyeceği bir değişimi tetikler. Ancak bu değişim; şehre ve sevdiklerine yönelik olan yeni bir tehdidi, yani kimsenin göremediği güçlü bir düşmanı durdurabilecek tek şey de olabilir.","posterUrl":"https://image.tmdb.org/t/p/w500/9r8kzuHQ4m9vvoyJO3fVH5nj8yC.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (76, 'PNA65S', 1300968, 3, '{"id":1300968,"title":"Açlık Oyunları: Hasatta Gündoğumu","releaseYear":"2026","rating":7.6,"overview":"Açlık Oyunları olaylarından 24 yıl öncesine, 50. Açlık Oyunları ya da diğer adıyla İkinci Çeyrek Kıyamet''in kura çekimi için Panem dünyasına geri dönün.","posterUrl":"https://image.tmdb.org/t/p/w500/6C1nypUUUUUdX4XTCG2LdZXXo4Y.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (77, 'PNA65S', 1137888, 4, '{"id":1137888,"title":"Sihirli Torba","releaseYear":"2026","rating":6.5,"overview":"Noel Baba''nın simgesi olan kırmızı torbası, kin güden asi bir elf tarafından çalınınca, Noel birdenbire tehlikeye girer. Yılın en önemli gecesi hızla yaklaşırken Noel Baba, \"Yaramazlar Listesi\"nden bir hırsız seçer. Bu hırsız, elflerin ve ren geyiğinin de yardımıyla, suç işleme konusunda yetenekli bir ekip kurar ve hayatlarının en beklenmedik soygununu gerçekleştirir.","posterUrl":"https://image.tmdb.org/t/p/w500/3ts1m51RycnJSrDNK7kPYO7IGfy.jpg","genreIds":[10751,35,28,14],"genres":["Komedi","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (78, 'PNA65S', 1437511, 5, '{"id":1437511,"title":"Bir Banka Nasıl Soyulur","releaseYear":"2026","rating":6.5,"overview":"Sosyal medyayı ustalıkla kullanan bir grup banka soyguncusu, gerçekleştirdikleri planlı soygunları internet üzerinden canlı yayınlamaya başlar. Ancak giderek artan viral şöhretlerinin, onları deneyimli bir FBI ajanı ile yetenekli bir yazılım mühendisinin açık hedefi haline getirdiğinden habersizdirler. Bu beklenmedik ikilinin çemberi giderek daraltmasına rağmen sınırları zorlamaktan vazgeçmeyen suç örgütü hem kendi inançları hem de şimdiye kadarki en iddialı soygunları için her şeyi riske atacaktır.","posterUrl":"https://image.tmdb.org/t/p/w500/weIxIAPibAFqBoqYmJWMNowPQM1.jpg","genreIds":[28,80,53],"genres":["Aksiyon","Gerilim"]}');
INSERT INTO public.room_movies VALUES (79, 'PNA65S', 771, 6, '{"id":771,"title":"Evde Tek Başına","releaseYear":"1990","rating":7.5,"overview":"Sekiz yaşındaki Kevin McCallister evin reisi olur, hem de bir gecede! Ailesi noel tatiline gidince yanlışlıkla evde unutulan Kevin, evi yılbaşı için süslemekle meşguldür. Fakat Kevin evinin duvarlarını renkli şeritler ve püsküllü oyuncaklarla süslemez. İki hırsız Kevin''ın ailesinin yokluğundan yararlanarak eve girmeye çalışır. Kevin ise onları karşılamak için bubi tuzaklarından oluşan bir donanım hazırlamıştır.","posterUrl":"https://image.tmdb.org/t/p/w500/eW5LQO6pyd3WyFUvyeL5WAffZmL.jpg","genreIds":[35,10751],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (80, 'PNA65S', 791523, 7, '{"id":791523,"title":"Vahşi Orman","releaseYear":"2026","rating":8.3,"overview":"Prue McKeel isimli bir çocuk, küçük erkek kardeşi bir karga sürüsü tarafından kaçırıldıktan sonra Oregon''un hemen ötesindeki gizli ve büyülü vahşi ormanda umutsuz bir arama çalışmasına girişir. Talihsiz ama sadık sınıf arkadaşı Curtis''in de katılımıyla Prue; konuşan hayvanların, haydutların, keder ve hırsla hareket eden güçlü figürlerin dünyasında yol alır. İkili, ormanın dengesini tehdit eden bir çatışmaya sürüklenirken güç ve inancı keşfetmek zorundadırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/lRzszeQzp1sLEsVMdvHFKsdorcI.jpg","genreIds":[16,12,14],"genres":["Animasyon","Macera"]}');
INSERT INTO public.room_movies VALUES (81, 'PNA65S', 1153576, 8, '{"id":1153576,"title":"Street Fighter","releaseYear":"2026","rating":6.5,"overview":"Dövüşçü Ryu yapılan ilk \"Dünya Savaşçısı\" Turnuvasında Dark Hadou tekniğini kullanarak dövüşçü Sagat''ı yenmeyi başarır. Bu karanlık dövüş tekniği iblis Akuma''nın dikkatini çeker ve Ryu''yu bu tekniği tekrar kullanmaya zorlamak için ustası Gouken''i öldürür. Ryu Dark Hadou tekniğini yeniden kullanınca en yakın arkadaşı ama karakterleri tamamen zıt olan Ken ile yolları ayrılır. Ta ki 6 yıl sonra ikinci \"Dünya Savaşçısı\" turnuvası için intikam peşindeki gizemli bir kadından davet alana kadar.","posterUrl":"https://image.tmdb.org/t/p/w500/p7rhLltWk0wx6cNB0uPl95wPTUG.jpg","genreIds":[28,14],"genres":["Aksiyon"]}');
INSERT INTO public.room_movies VALUES (82, 'PNA65S', 1255833, 9, '{"id":1255833,"title":"Balina Düşüşü","releaseYear":"2026","rating":7.2,"overview":"Babasının kalıntılarını aramak için dalış yapan Jay Gardiner, dev bir ispermeçet balinası tarafından yutulur ve oksijeni tükenmeden balinadan kurtulmaya çalışır.","posterUrl":"https://image.tmdb.org/t/p/w500/uIkjsuUOMnliwh0l7OorEbzCvdz.jpg","genreIds":[53],"genres":["Gerilim"]}');
INSERT INTO public.room_movies VALUES (83, 'PNA65S', 1765072, 10, '{"id":1765072,"title":"Her Şey Ortada","releaseYear":"2026","rating":8.3,"overview":"Hapishaneye gönderilmesine otuz dört gün kala, kötü şöhretli Theranos''un kurucusu Elizabeth Holmes, şüpheci bir film ekibini her hareketini belgelemeye davet eder. Samimi bir portre olarak başlayan bu süreç, akıl almaz üç yıllık bir yolculuğa dönüşür.","posterUrl":"https://image.tmdb.org/t/p/w500/lsgXMiAd3r5rtCjzS09Aao8jXNJ.jpg","genreIds":[99],"genres":["Sinema"]}');
INSERT INTO public.room_movies VALUES (84, 'PNA65S', 693134, 11, '{"id":693134,"title":"Dune: Çöl Gezegeni – Bölüm İki","releaseYear":"2024","rating":8.1,"overview":"Paul, Harkonnen ailesinin saldırısından kurtulduktan sonra Fremenler ile birlikte yaşamaya başlar. Fremenler''in yardımı ile, Arrakis''in kontrolüne yeniden sahip olmak ve evrenin kaderini değiştirmek için mücadele eder. Fremenler, Paul''un liderliğinde Arrakis gezegenini özgürleştireceklerine ve galakside eşitlik ile adaleti sağlayacaklarına inanırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/tihf8Trht9zP3scmUQfvGlAY9FU.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (85, 'PNA65S', 755898, 12, '{"id":755898,"title":"Dünyalar Savaşı","releaseYear":"2025","rating":4,"overview":"Bilim kurgu türünde dönüm noktası sayılan aynı isimli kitabın bu yepyeni yorumunda devasa bir istila gerçekleşmek üzere. Günümüz teknoloji, gözetim ve mahremiyet temalarının işlendiğ heyecan verici bu dünya dışı macera için ünlü aktris Eva Longoria, ikonik rapçi ve aktor Ice Cube, Michael O’Neill ve Iman Benson bir araya geliyor.","posterUrl":"https://image.tmdb.org/t/p/w500/iFWDt2eS91aK1TLxZT1rEZq3QB3.jpg","genreIds":[878,53],"genres":["Bilim Kurgu","Gerilim"]}');
INSERT INTO public.room_movies VALUES (86, 'PNA65S', 687163, 13, '{"id":687163,"title":"Kurtuluş Projesi","releaseYear":"2026","rating":8.6,"overview":"Fen bilgisi öğretmeni Ryland Grace, evinden ışık yılları uzakta bir uzay gemisinde uyanır, kim olduğuna ya da oraya nasıl geldiğine dair hiçbir şey hatırlamaz. Hafızası yavaş yavaş yerine gelirken görevini de çözmeye başlar: Güneşin sönmesine neden olan gizemli maddenin sırrını çözmek. Dünyadaki her şeyi yok olmaktan kurtarmak için tüm bilimsel bilgisine ve sıra dışı fikirlerine başvurmak zorundadır. Ancak beklenmedik bir dostluk, bu görevi tek başına yapmak zorunda kalmayacağı anlamına gelecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/suFNqtGOi0BsBI3uJPKkDXCwgVI.jpg","genreIds":[878,12,35],"genres":["Bilim Kurgu","Macera","Komedi"]}');
INSERT INTO public.room_movies VALUES (87, 'PNA65S', 438631, 14, '{"id":438631,"title":"Dune: Çöl Gezegeni","releaseYear":"2021","rating":7.8,"overview":"Paul Atreides, kavrayışının ötesinde büyük bir kaderle dünyaya gelmiş zeki ve yetenekli bir gençtir. Paul, ailesinin ve halkının geleceğini güvence altına almak için evrendeki en tehlikeli gezegene gitmek zorunda kalır. İnsanlığın en büyük potansiyelini açığa çıkarma gücüne sahip, var olan en değerli maddenin tek kaynağı olan gezegenin üzerinde kötü niyetli güçler çatışmaya tutuşurken, yalnızca korkularını yenebilenler hayatta kalabilecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/roeYIqWHyVHcjWDk6SOaepNEk0y.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (88, 'PNA65S', 872585, 15, '{"id":872585,"title":"Oppenheimer","releaseYear":"2023","rating":8,"overview":"İkinci Dünya Savaşı sırasında atom bombasının geliştirilmesine liderlik eden Amerikalı fizikçi J. Robert Oppenheimer''ın hikayesi. Manhattan Projesi''nin başına geçen Oppenheimer, insanlık tarihini değiştirecek bu ölümcül icadı hayata geçirirken, yarattığı gücün doğuracağı vicdani ve siyasi sonuçlarla da yüzleşmek zorunda kalır.","posterUrl":"https://image.tmdb.org/t/p/w500/mmZi0tyPFfbcCqEsJIPxVldCPOL.jpg","genreIds":[18,36,10752],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (89, 'PNA65S', 1423191, 16, '{"id":1423191,"title":"Resident Evil","releaseYear":"2026","rating":7.5,"overview":"Uzak bir hastaneye paket götürmekle görevlendirilen talihsiz bir kurye, vardığında kendini aniden bir salgının tam ortasında bulur. Hayatta kalabilmek için mutasyona uğramış yaratık sürülerine karşı amansız bir mücadele vermek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/yXs3qdcTxteZnZZH78xvm7Q6iK2.jpg","genreIds":[27,878,12],"genres":["Korku","Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (90, 'PNA65S', 157336, 17, '{"id":157336,"title":"Yıldızlararası","releaseYear":"2014","rating":8.5,"overview":"Dünya''nın kuraklık ve kıtlıkla yok oluşun eşiğine geldiği bir gelecekte, insanlığın hayatta kalabilmesi için yeni bir yuva bulması şarttır. Keşfedilen gizemli bir solucan deliği, bir grup astronot ve bilim insanına insanlık tarihinin en önemli görevini üstlenme fırsatı verir. Eski bir NASA pilotu olan Cooper, ailesini geride bırakarak yıldızlararası bir yolculuğa çıkar ve bilinmeyen galaksilerde insanlığın kurtuluşunu arar.","posterUrl":"https://image.tmdb.org/t/p/w500/xbiycuc84TrieEWwkkuH2hoEa9S.jpg","genreIds":[12,18,878],"genres":["Macera","Dram","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (91, 'PNA65S', 1058424, 18, '{"id":1058424,"title":"Hope","releaseYear":"2026","rating":7.1,"overview":"Güney Kore’nin gözden ırak sahil kasabası Hope Harbor’da, polis şefi Bum-seok ve memur Sung-ae, kasabayı kaosa sürükleyen gizemli bir yaratığı bulmakla görevlendirilir. Yakındaki ormanda ise, aralarında Sung-ki’nin de bulunduğu bir grup avcı canavarın izini sürmek için harekete geçer; ancak çok geçmeden avcıyken av konumuna düşerler. Fakat hiçbir şey göründüğü gibi değildir ve algılar aldatıcı olabilir. Gafletle ekilen felaket tohumları, insanlar arasındaki çatışmalarla körüklenerek kontrolden çıkacak ve kozmik boyutlarda bir trajediye dönüşecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/bwJE5UPzgiANYmux3t1dccYU0yc.jpg","genreIds":[878,9648,28],"genres":["Bilim Kurgu","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (92, 'PNA65S', 1339713, 19, '{"id":1339713,"title":"Saplantı","releaseYear":"2026","rating":8.1,"overview":"​Hoşlandığı kızın kalbini kazanmak için gizemli \"Tek Dilek Söğüdü\"nü (One Wish Willow) kıran umutsuz bir romantik, tam da dilediği şeye kavuşur; ancak çok geçmeden bazı arzuların karanlık ve tekinsiz bir bedeli olduğunu keşfeder.","posterUrl":"https://image.tmdb.org/t/p/w500/nriiXc6VbD6qWBj7INOElJbX8mp.jpg","genreIds":[27,53],"genres":["Korku","Gerilim"]}');
INSERT INTO public.room_movies VALUES (93, 'GUVQ2A', 1400940, 0, '{"id":1400940,"title":"Clayface","releaseYear":"2026","rating":7.7,"overview":"Matt Hagen’ın Gotham sokaklarından Hollywood’un başrollerine uzanan hızlı yükselişi, yerel bir suç baronunun hamlesiyle korkunç şekilde tanınmaz hale gelmesi sonucu yarıda kesilir. Ekibi tarafından yüzüstü bırakılan ve tutunacak hiçbir şeyi kalmayan Matt, kendisini mucizevi bir şekilde eski haline getireceğine inandığı son teknoloji bir tedavinin peşine düşer. Ancak bu tedavi beklenmedik bir şekilde gerçeklikle olan bağını koparmaya başlar ve onu, önüne çıkan her şeyi yutan yıkıcı bir intikam sarmalına sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/1Xkpx33q2wZ9DEfdJbz1l1id00A.jpg","genreIds":[27,53,878],"genres":["Korku","Gerilim","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (94, 'GUVQ2A', 1368337, 1, '{"id":1368337,"title":"Odyssey","releaseYear":"2026","rating":8,"overview":"Homeros''un yaklaşık 2700 yıl önce yazdığı Odysseia destanından uyarlanan Christopher Nolan imzalı film Truva Savaşı kazanıldıktan sonra evlerine dönmek üzere yolculuğa çıkan İthaka''nın efsanevi kralı Odysseus ve askerlerinin yaşadıkları maceraları konu alıyor.","posterUrl":"https://image.tmdb.org/t/p/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.jpg","genreIds":[12,28,14],"genres":["Macera","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (95, 'GUVQ2A', 969681, 2, '{"id":969681,"title":"Örümcek-Adam: Yepyeni Bir Gün","releaseYear":"2026","rating":8.4,"overview":"Artık onu hatırlamayan bir dünyada tam zamanlı olarak Örümcek Adamlık yapmak ve eski arkadaşlarının hayatlarına o olmadan devam ettiklerini görmenin yarattığı baskı, Peter Parker''da kontrol edemeyeceği bir değişimi tetikler. Ancak bu değişim; şehre ve sevdiklerine yönelik olan yeni bir tehdidi, yani kimsenin göremediği güçlü bir düşmanı durdurabilecek tek şey de olabilir.","posterUrl":"https://image.tmdb.org/t/p/w500/9r8kzuHQ4m9vvoyJO3fVH5nj8yC.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (96, 'GUVQ2A', 1300968, 3, '{"id":1300968,"title":"Açlık Oyunları: Hasatta Gündoğumu","releaseYear":"2026","rating":7.6,"overview":"Açlık Oyunları olaylarından 24 yıl öncesine, 50. Açlık Oyunları ya da diğer adıyla İkinci Çeyrek Kıyamet''in kura çekimi için Panem dünyasına geri dönün.","posterUrl":"https://image.tmdb.org/t/p/w500/6C1nypUUUUUdX4XTCG2LdZXXo4Y.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (97, 'GUVQ2A', 1437511, 4, '{"id":1437511,"title":"Bir Banka Nasıl Soyulur","releaseYear":"2026","rating":6.6,"overview":"Sosyal medyayı ustalıkla kullanan bir grup banka soyguncusu, gerçekleştirdikleri planlı soygunları internet üzerinden canlı yayınlamaya başlar. Ancak giderek artan viral şöhretlerinin, onları deneyimli bir FBI ajanı ile yetenekli bir yazılım mühendisinin açık hedefi haline getirdiğinden habersizdirler. Bu beklenmedik ikilinin çemberi giderek daraltmasına rağmen sınırları zorlamaktan vazgeçmeyen suç örgütü hem kendi inançları hem de şimdiye kadarki en iddialı soygunları için her şeyi riske atacaktır.","posterUrl":"https://image.tmdb.org/t/p/w500/weIxIAPibAFqBoqYmJWMNowPQM1.jpg","genreIds":[28,80,53],"genres":["Aksiyon","Gerilim"]}');
INSERT INTO public.room_movies VALUES (98, 'GUVQ2A', 771, 5, '{"id":771,"title":"Evde Tek Başına","releaseYear":"1990","rating":7.5,"overview":"Sekiz yaşındaki Kevin McCallister evin reisi olur, hem de bir gecede! Ailesi noel tatiline gidince yanlışlıkla evde unutulan Kevin, evi yılbaşı için süslemekle meşguldür. Fakat Kevin evinin duvarlarını renkli şeritler ve püsküllü oyuncaklarla süslemez. İki hırsız Kevin''ın ailesinin yokluğundan yararlanarak eve girmeye çalışır. Kevin ise onları karşılamak için bubi tuzaklarından oluşan bir donanım hazırlamıştır.","posterUrl":"https://image.tmdb.org/t/p/w500/eW5LQO6pyd3WyFUvyeL5WAffZmL.jpg","genreIds":[35,10751],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (99, 'GUVQ2A', 1137888, 6, '{"id":1137888,"title":"Sihirli Torba","releaseYear":"2026","rating":6.6,"overview":"Noel Baba''nın simgesi olan kırmızı torbası, kin güden asi bir elf tarafından çalınınca, Noel birdenbire tehlikeye girer. Yılın en önemli gecesi hızla yaklaşırken Noel Baba, \"Yaramazlar Listesi\"nden bir hırsız seçer. Bu hırsız, elflerin ve ren geyiğinin de yardımıyla, suç işleme konusunda yetenekli bir ekip kurar ve hayatlarının en beklenmedik soygununu gerçekleştirir.","posterUrl":"https://image.tmdb.org/t/p/w500/3ts1m51RycnJSrDNK7kPYO7IGfy.jpg","genreIds":[10751,35,28,14],"genres":["Komedi","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (100, 'GUVQ2A', 791523, 7, '{"id":791523,"title":"Vahşi Orman","releaseYear":"2026","rating":8.3,"overview":"Prue McKeel isimli bir çocuk, küçük erkek kardeşi bir karga sürüsü tarafından kaçırıldıktan sonra Oregon''un hemen ötesindeki gizli ve büyülü vahşi ormanda umutsuz bir arama çalışmasına girişir. Talihsiz ama sadık sınıf arkadaşı Curtis''in de katılımıyla Prue; konuşan hayvanların, haydutların, keder ve hırsla hareket eden güçlü figürlerin dünyasında yol alır. İkili, ormanın dengesini tehdit eden bir çatışmaya sürüklenirken güç ve inancı keşfetmek zorundadırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/lRzszeQzp1sLEsVMdvHFKsdorcI.jpg","genreIds":[16,12,14],"genres":["Animasyon","Macera"]}');
INSERT INTO public.room_movies VALUES (101, 'GUVQ2A', 693134, 8, '{"id":693134,"title":"Dune: Çöl Gezegeni – Bölüm İki","releaseYear":"2024","rating":8.1,"overview":"Paul, Harkonnen ailesinin saldırısından kurtulduktan sonra Fremenler ile birlikte yaşamaya başlar. Fremenler''in yardımı ile, Arrakis''in kontrolüne yeniden sahip olmak ve evrenin kaderini değiştirmek için mücadele eder. Fremenler, Paul''un liderliğinde Arrakis gezegenini özgürleştireceklerine ve galakside eşitlik ile adaleti sağlayacaklarına inanırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/tihf8Trht9zP3scmUQfvGlAY9FU.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (102, 'GUVQ2A', 755898, 9, '{"id":755898,"title":"Dünyalar Savaşı","releaseYear":"2025","rating":4,"overview":"Bilim kurgu türünde dönüm noktası sayılan aynı isimli kitabın bu yepyeni yorumunda devasa bir istila gerçekleşmek üzere. Günümüz teknoloji, gözetim ve mahremiyet temalarının işlendiğ heyecan verici bu dünya dışı macera için ünlü aktris Eva Longoria, ikonik rapçi ve aktor Ice Cube, Michael O’Neill ve Iman Benson bir araya geliyor.","posterUrl":"https://image.tmdb.org/t/p/w500/iFWDt2eS91aK1TLxZT1rEZq3QB3.jpg","genreIds":[878,53],"genres":["Bilim Kurgu","Gerilim"]}');
INSERT INTO public.room_movies VALUES (103, 'GUVQ2A', 1765072, 10, '{"id":1765072,"title":"Her Şey Ortada","releaseYear":"2026","rating":8.3,"overview":"Hapishaneye gönderilmesine otuz dört gün kala, kötü şöhretli Theranos''un kurucusu Elizabeth Holmes, şüpheci bir film ekibini her hareketini belgelemeye davet eder. Samimi bir portre olarak başlayan bu süreç, akıl almaz üç yıllık bir yolculuğa dönüşür.","posterUrl":"https://image.tmdb.org/t/p/w500/lsgXMiAd3r5rtCjzS09Aao8jXNJ.jpg","genreIds":[99],"genres":["Sinema"]}');
INSERT INTO public.room_movies VALUES (125, 'TC4S4H', 755898, 12, '{"id":755898,"title":"Dünyalar Savaşı","releaseYear":"2025","rating":4,"overview":"Bilim kurgu türünde dönüm noktası sayılan aynı isimli kitabın bu yepyeni yorumunda devasa bir istila gerçekleşmek üzere. Günümüz teknoloji, gözetim ve mahremiyet temalarının işlendiğ heyecan verici bu dünya dışı macera için ünlü aktris Eva Longoria, ikonik rapçi ve aktor Ice Cube, Michael O’Neill ve Iman Benson bir araya geliyor.","posterUrl":"https://image.tmdb.org/t/p/w500/iFWDt2eS91aK1TLxZT1rEZq3QB3.jpg","genreIds":[878,53],"genres":["Bilim Kurgu","Gerilim"]}');
INSERT INTO public.room_movies VALUES (104, 'GUVQ2A', 1153576, 11, '{"id":1153576,"title":"Street Fighter","releaseYear":"2026","rating":6.5,"overview":"Dövüşçü Ryu yapılan ilk \"Dünya Savaşçısı\" Turnuvasında Dark Hadou tekniğini kullanarak dövüşçü Sagat''ı yenmeyi başarır. Bu karanlık dövüş tekniği iblis Akuma''nın dikkatini çeker ve sonunda dişine göre bir rakip bulduğu için Ryu''yu bu tekniği tekrar kullanmaya zorlamak için ustası Gouken''i öldürür. Gouken Usta''nın ölümünden sonra Ryu ile en yakın dostu olan Gouken''in haylaz öğrencisi Ken''in yolları ayrılır. Ryu inzivaya çekilir ve içindeki karanlıktan korktuğu için bir daha dövüşmemeye yemin eder. 6 yıl sonra \"Dünya Savaşçısı\" turnuvasının ikincisi düzenlenir ve Ken, Gouken Usta''nın anısını onurlandırmak için turnuvaya katılır. İblis Akuma ise Ryu''yu turnuvaya katılıp Dark Hadou tekniğini kullanmaya zorlamak için turnuvayı kazanan kişiyi öldüreceğini söyler. Ryu, Ken''i turnuvadan çekilmeye ikna edemeyince tek bir çaresi kalır. Turnuvayı kazanıp Akuma ile yüzleşmek.","posterUrl":"https://image.tmdb.org/t/p/w500/p7rhLltWk0wx6cNB0uPl95wPTUG.jpg","genreIds":[28,14],"genres":["Aksiyon"]}');
INSERT INTO public.room_movies VALUES (105, 'GUVQ2A', 438631, 12, '{"id":438631,"title":"Dune: Çöl Gezegeni","releaseYear":"2021","rating":7.8,"overview":"Paul Atreides, kavrayışının ötesinde büyük bir kaderle dünyaya gelmiş zeki ve yetenekli bir gençtir. Paul, ailesinin ve halkının geleceğini güvence altına almak için evrendeki en tehlikeli gezegene gitmek zorunda kalır. İnsanlığın en büyük potansiyelini açığa çıkarma gücüne sahip, var olan en değerli maddenin tek kaynağı olan gezegenin üzerinde kötü niyetli güçler çatışmaya tutuşurken, yalnızca korkularını yenebilenler hayatta kalabilecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/roeYIqWHyVHcjWDk6SOaepNEk0y.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (106, 'GUVQ2A', 687163, 13, '{"id":687163,"title":"Kurtuluş Projesi","releaseYear":"2026","rating":8.6,"overview":"Fen bilgisi öğretmeni Ryland Grace, evinden ışık yılları uzakta bir uzay gemisinde uyanır, kim olduğuna ya da oraya nasıl geldiğine dair hiçbir şey hatırlamaz. Hafızası yavaş yavaş yerine gelirken görevini de çözmeye başlar: Güneşin sönmesine neden olan gizemli maddenin sırrını çözmek. Dünyadaki her şeyi yok olmaktan kurtarmak için tüm bilimsel bilgisine ve sıra dışı fikirlerine başvurmak zorundadır. Ancak beklenmedik bir dostluk, bu görevi tek başına yapmak zorunda kalmayacağı anlamına gelecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/suFNqtGOi0BsBI3uJPKkDXCwgVI.jpg","genreIds":[878,12,35],"genres":["Bilim Kurgu","Macera","Komedi"]}');
INSERT INTO public.room_movies VALUES (107, 'GUVQ2A', 157336, 14, '{"id":157336,"title":"Yıldızlararası","releaseYear":"2014","rating":8.5,"overview":"Dünya''nın kuraklık ve kıtlıkla yok oluşun eşiğine geldiği bir gelecekte, insanlığın hayatta kalabilmesi için yeni bir yuva bulması şarttır. Keşfedilen gizemli bir solucan deliği, bir grup astronot ve bilim insanına insanlık tarihinin en önemli görevini üstlenme fırsatı verir. Eski bir NASA pilotu olan Cooper, ailesini geride bırakarak yıldızlararası bir yolculuğa çıkar ve bilinmeyen galaksilerde insanlığın kurtuluşunu arar.","posterUrl":"https://image.tmdb.org/t/p/w500/xbiycuc84TrieEWwkkuH2hoEa9S.jpg","genreIds":[12,18,878],"genres":["Macera","Dram","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (108, 'GUVQ2A', 1423191, 15, '{"id":1423191,"title":"Resident Evil","releaseYear":"2026","rating":7.5,"overview":"Uzak bir hastaneye paket götürmekle görevlendirilen talihsiz bir kurye, vardığında kendini aniden bir salgının tam ortasında bulur. Hayatta kalabilmek için mutasyona uğramış yaratık sürülerine karşı amansız bir mücadele vermek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/yXs3qdcTxteZnZZH78xvm7Q6iK2.jpg","genreIds":[27,878,12],"genres":["Korku","Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (109, 'GUVQ2A', 872585, 16, '{"id":872585,"title":"Oppenheimer","releaseYear":"2023","rating":8,"overview":"İkinci Dünya Savaşı sırasında atom bombasının geliştirilmesine liderlik eden Amerikalı fizikçi J. Robert Oppenheimer''ın hikayesi. Manhattan Projesi''nin başına geçen Oppenheimer, insanlık tarihini değiştirecek bu ölümcül icadı hayata geçirirken, yarattığı gücün doğuracağı vicdani ve siyasi sonuçlarla da yüzleşmek zorunda kalır.","posterUrl":"https://image.tmdb.org/t/p/w500/mmZi0tyPFfbcCqEsJIPxVldCPOL.jpg","genreIds":[18,36,10752],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (110, 'GUVQ2A', 1255833, 17, '{"id":1255833,"title":"Balina Düşüşü","releaseYear":"2026","rating":7.2,"overview":"Mitt Gardiner dalış sporları için kaptanlık yapmaktadır. Kansere yakalandığını öğrenince hastalığa yenik düşmeden kendi istediği şekilde ölmeye karar verir ve arkasında ailesi için bir mektup bıraktıktan sonra gemisiyle okyanusa açılır. Vücuduna dalış ağırlıkları bağladıktan sonra kendisini suya bırakır ve o günden beri cansız bedeni bulunamaz.  Babasının ölümünden bir yıl sonra Mitt''in en küçük oğlu Jay üniversiteyi bitirip eve geri döner. Babasının ölümünü kabullenemeyen Jay babasının cenazesini bulup gömmek için okyanusa açılıp dalış yapar. Dalış sırasında Jay dev bir ispermeçet balinası tarafından yutulur. Oksijeni tükenmeden Jay balinadan kurtulmanın ve hayatta kalmanın bir yolunu bulmalıdır.","posterUrl":"https://image.tmdb.org/t/p/w500/uIkjsuUOMnliwh0l7OorEbzCvdz.jpg","genreIds":[53],"genres":["Gerilim"]}');
INSERT INTO public.room_movies VALUES (111, 'GUVQ2A', 27205, 18, '{"id":27205,"title":"Başlangıç","releaseYear":"2010","rating":8.4,"overview":"Hedeflerinin bilinçaltına sızarak kurumsal casusluk yapan yetenekli bir hırsız olan Cobb''a, imkansız olduğu düşünülen bir görev karşılığında eski hayatını geri kazanma şansı sunulur: Başka birinin fikrini hedefin bilinçaltına yerleştirme işlemi olan \"başlangıç.\"","posterUrl":"https://image.tmdb.org/t/p/w500/xn0Kcg4e6p0mLxVS3nAWhNmW2Ni.jpg","genreIds":[28,878,80],"genres":["Aksiyon","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (112, 'GUVQ2A', 1263337, 19, '{"id":1263337,"title":"Vahşinin Kalbi","releaseYear":"2026","rating":7.9,"overview":"Özel Kuvvetler subayı James Belmont, içinde bulunduğu uçağın Alaska''nın zorlu coğrafyasına düşmesi sonucu hayatta kalmayı başarır. Yanında sadece eğitimli savaş köpeği Odin bulunan Belmont; dondurucu soğuklar, vahşi doğa şartları ve sınırlı kaynaklarla karşı karşıya kalır. Medeniyetten tamamen uzakta mahsur kalan ikili, bir yandan bölgenin çetin iklim koşullarına ve yırtıcılara karşı direnirken diğer yandan da aralarındaki bağı ve askeri hayatta kalma becerilerini kullanarak kurtulmanın bir yolunu arar.","posterUrl":"https://image.tmdb.org/t/p/w500/iA37n5BKKNaEKUpqfmvI352fKJn.jpg","genreIds":[12,53],"genres":["Macera","Gerilim"]}');
INSERT INTO public.room_movies VALUES (124, 'TC4S4H', 1286656, 11, '{"id":1286656,"title":"Ben, Rocky","releaseYear":"2026","rating":8.1,"overview":"Oyunculuk sektöründe var olma mücadelesi veren ve fiziksel özellikleri nedeniyle başrol için uygun görülmeyen Sylvester Stallone, kendi kariyerini şekillendirmek amacıyla kısa sürede bir senaryo yazar. Yapımcılar senaryoyu beğenmesine rağmen başrolde farklı tanınmış oyuncuları oynatmak ister ve projeyi devretmesi için Stallone''a yüksek para teklifleri sunar. Stallone, bu teklifleri reddederek kendi yazdığı karakteri canlandırmakta ısrar eder ve aktörlük kariyerini başlatma yönünde adım atar.","posterUrl":"https://image.tmdb.org/t/p/w500/xE5tY3lppZUyG7WKKThsuYHuAHr.jpg","genreIds":[18,36],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (113, 'TC4S4H', 1003596, 0, '{"id":1003596,"title":"Avengers: Doomsday","releaseYear":"2026","rating":6.7,"overview":"Çoklu evrenler arasındaki sınırların giderek zayıflaması ve farklı gerçekliklerin çarpışma tehlikesiyle karşı karşıya kalması, tüm varoluşu tehdit eden büyük bir krize yol açar. Bu kez Avengers ekibi, yalnızca kendi dünyalarını değil, birbirinden farklı evrenleri de yok oluşun eşiğine sürükleyebilecek son derece güçlü bir düşmanla yüzleşmek zorundadır. Doctor Doom''un ortaya çıkmasıyla birlikte kahramanların karşı karşıya olduğu tehlike daha da büyür. Evrenler arasındaki çatışmaların giderek şiddetlendiği bu mücadelede Avengers, Wakandalılar, Fantastik Dörtlü, Yeni Avengers ve orijinal X-Men ekibi şimdiye kadar karşılaştıkları hiçbir şeye benzemeyen bu varoluşsal tehtit karşısında Doctor Doom''un oluşturduğu bu tehdidi durdurmak ve çoklu evrenin geleceğini korumak için Dr. Doom''a karşı birleşirler.","posterUrl":"https://image.tmdb.org/t/p/w500/6G1pDOTBl1xN9YbYiZ3mlOZrGWQ.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (114, 'TC4S4H', 1170608, 1, '{"id":1170608,"title":"Dune: Çöl Gezegeni – Bölüm Üç","releaseYear":"2026","rating":7.3,"overview":"Artık acımasız bir İmparator olan Paul; eski müttefikler geri dönerken, dehşet verici yeni tehditler belirirken ve ihanet her gölgede pusuya yatarken saltanatının getirdiği sonuçlarla yüzleşmek zorundadır. İmparatorluğun çöküşüne dair görülerle ve uzun süredir ayrı düştüğü aşkının yeniden belirmesiyle sarsılırken, merkezinde Chani''nin yer aldığı, yavaş yavaş çözülen devasa bir komplonun içine çekilir. İsyan kazanları kaynarken ve düşmanlar çemberi daraltırken, gücün gerçek bedeliyle ve en çok sevdiklerinin kaderiyle hesaplaşmalıdır.","posterUrl":"https://image.tmdb.org/t/p/w500/sfAtwC0GSdcwVnstu62Mv3n0lbh.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (115, 'TC4S4H', 969681, 2, '{"id":969681,"title":"Örümcek-Adam: Yepyeni Bir Gün","releaseYear":"2026","rating":8.4,"overview":"Artık onu hatırlamayan bir dünyada tam zamanlı olarak Örümcek Adamlık yapmak ve eski arkadaşlarının hayatlarına o olmadan devam ettiklerini görmenin yarattığı baskı, Peter Parker''da kontrol edemeyeceği bir değişimi tetikler. Ancak bu değişim; şehre ve sevdiklerine yönelik olan yeni bir tehdidi, yani kimsenin göremediği güçlü bir düşmanı durdurabilecek tek şey de olabilir.","posterUrl":"https://image.tmdb.org/t/p/w500/9r8kzuHQ4m9vvoyJO3fVH5nj8yC.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (116, 'TC4S4H', 1623160, 3, '{"id":1623160,"title":"Başkaları Adına","releaseYear":"2026","rating":7.9,"overview":"Bir adam itirafte bulunmak için karakola gelir. Ancak kısa süre sonra, imkânsız görünen bir cinayetle bağlantılı akılalmaz bir oyunu başlatacak büyük bir planı açığa çıkarır.","posterUrl":"https://image.tmdb.org/t/p/w500/4g77pG5VsQzcWW660Q9ayFwUNCf.jpg","genreIds":[9648,53,80],"genres":["Gerilim"]}');
INSERT INTO public.room_movies VALUES (117, 'TC4S4H', 1515392, 4, '{"id":1515392,"title":"Hayatımın En Kötü Günü","releaseYear":"2026","rating":6.1,"overview":"Cameron Diaz''ın başrolde olduğu bu komedide kızına verdiği küçük bir sözü tutmak için mücadele eden bekâr anne Joy, hayatının en kötü ve en çılgın günlerinden birini geçiriyor.","posterUrl":"https://image.tmdb.org/t/p/w500/1dZ6tVBmhobjGL9DcDQvnbN0Nyq.jpg","genreIds":[35],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (118, 'TC4S4H', 1300968, 5, '{"id":1300968,"title":"Açlık Oyunları: Hasatta Gündoğumu","releaseYear":"2026","rating":7.6,"overview":"Açlık Oyunları olaylarından 24 yıl öncesine, 50. Açlık Oyunları ya da diğer adıyla İkinci Çeyrek Kıyamet''in kura çekimi için Panem dünyasına geri dönün.","posterUrl":"https://image.tmdb.org/t/p/w500/6C1nypUUUUUdX4XTCG2LdZXXo4Y.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (119, 'TC4S4H', 1368337, 6, '{"id":1368337,"title":"Odyssey","releaseYear":"2026","rating":8,"overview":"Homeros''un yaklaşık 2700 yıl önce yazdığı Odysseia destanından uyarlanan Christopher Nolan imzalı film Truva Savaşı kazanıldıktan sonra evlerine dönmek üzere yolculuğa çıkan İthaka''nın efsanevi kralı Odysseus ve askerlerinin yaşadıkları maceraları konu alıyor.","posterUrl":"https://image.tmdb.org/t/p/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.jpg","genreIds":[12,28,14],"genres":["Macera","Aksiyon"]}');
INSERT INTO public.room_movies VALUES (120, 'TC4S4H', 1400940, 7, '{"id":1400940,"title":"Clayface","releaseYear":"2026","rating":7.7,"overview":"Matt Hagen’ın Gotham sokaklarından Hollywood’un başrollerine uzanan hızlı yükselişi, yerel bir suç baronunun hamlesiyle korkunç şekilde tanınmaz hale gelmesi sonucu yarıda kesilir. Ekibi tarafından yüzüstü bırakılan ve tutunacak hiçbir şeyi kalmayan Matt, kendisini mucizevi bir şekilde eski haline getireceğine inandığı son teknoloji bir tedavinin peşine düşer. Ancak bu tedavi beklenmedik bir şekilde gerçeklikle olan bağını koparmaya başlar ve onu, önüne çıkan her şeyi yutan yıkıcı bir intikam sarmalına sürükler.","posterUrl":"https://image.tmdb.org/t/p/w500/1Xkpx33q2wZ9DEfdJbz1l1id00A.jpg","genreIds":[27,53,878],"genres":["Korku","Gerilim","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (121, 'TC4S4H', 693134, 8, '{"id":693134,"title":"Dune: Çöl Gezegeni – Bölüm İki","releaseYear":"2024","rating":8.1,"overview":"Paul, Harkonnen ailesinin saldırısından kurtulduktan sonra Fremenler ile birlikte yaşamaya başlar. Fremenler''in yardımı ile, Arrakis''in kontrolüne yeniden sahip olmak ve evrenin kaderini değiştirmek için mücadele eder. Fremenler, Paul''un liderliğinde Arrakis gezegenini özgürleştireceklerine ve galakside eşitlik ile adaleti sağlayacaklarına inanırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/tihf8Trht9zP3scmUQfvGlAY9FU.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (122, 'TC4S4H', 771, 9, '{"id":771,"title":"Evde Tek Başına","releaseYear":"1990","rating":7.5,"overview":"Sekiz yaşındaki Kevin McCallister evin reisi olur, hem de bir gecede! Ailesi noel tatiline gidince yanlışlıkla evde unutulan Kevin, evi yılbaşı için süslemekle meşguldür. Fakat Kevin evinin duvarlarını renkli şeritler ve püsküllü oyuncaklarla süslemez. İki hırsız Kevin''ın ailesinin yokluğundan yararlanarak eve girmeye çalışır. Kevin ise onları karşılamak için bubi tuzaklarından oluşan bir donanım hazırlamıştır.","posterUrl":"https://image.tmdb.org/t/p/w500/eW5LQO6pyd3WyFUvyeL5WAffZmL.jpg","genreIds":[35,10751],"genres":["Komedi"]}');
INSERT INTO public.room_movies VALUES (123, 'TC4S4H', 438631, 10, '{"id":438631,"title":"Dune: Çöl Gezegeni","releaseYear":"2021","rating":7.8,"overview":"Paul Atreides, kavrayışının ötesinde büyük bir kaderle dünyaya gelmiş zeki ve yetenekli bir gençtir. Paul, ailesinin ve halkının geleceğini güvence altına almak için evrendeki en tehlikeli gezegene gitmek zorunda kalır. İnsanlığın en büyük potansiyelini açığa çıkarma gücüne sahip, var olan en değerli maddenin tek kaynağı olan gezegenin üzerinde kötü niyetli güçler çatışmaya tutuşurken, yalnızca korkularını yenebilenler hayatta kalabilecektir.","posterUrl":"https://image.tmdb.org/t/p/w500/roeYIqWHyVHcjWDk6SOaepNEk0y.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (126, 'TC4S4H', 299536, 13, '{"id":299536,"title":"Avengers: Sonsuzluk Savaşı","releaseYear":"2018","rating":8.2,"overview":"Kaptan Amerika ve Iron Man''in arasında yaşanan olayların ardından bölünen kahramanlarımız, birbirlerinden uzaklara savrulurlar. Hepsi kendi yandaşlarıyla dünyayı korumaya çalışmaktadır. Ancak dünyanın kaderi bir kez daha tehlikeye girer. Sınırsız bir güç kaynağı olan sonsuzluk taşlarının peşine düşen Thanos, dünyanın gördüğü en büyük tehdittir. İnsanlığın kaderi bir kez daha, insanlık için savaşmaya ant içmiş kahramanlarımız elindedir. Hiçbir süper kahramanın tek başına yenemeyeceği büyüklükteki bu tehdit için ekipler birleşmeli ve tehdide tüm güçleriyle karşı koymalıdır...","posterUrl":"https://image.tmdb.org/t/p/w500/7FQTJyrvhUp9oYDhHgujWRlxUES.jpg","genreIds":[12,28,878],"genres":["Macera","Aksiyon","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (127, 'TC4S4H', 157336, 14, '{"id":157336,"title":"Yıldızlararası","releaseYear":"2014","rating":8.5,"overview":"Dünya''nın kuraklık ve kıtlıkla yok oluşun eşiğine geldiği bir gelecekte, insanlığın hayatta kalabilmesi için yeni bir yuva bulması şarttır. Keşfedilen gizemli bir solucan deliği, bir grup astronot ve bilim insanına insanlık tarihinin en önemli görevini üstlenme fırsatı verir. Eski bir NASA pilotu olan Cooper, ailesini geride bırakarak yıldızlararası bir yolculuğa çıkar ve bilinmeyen galaksilerde insanlığın kurtuluşunu arar.","posterUrl":"https://image.tmdb.org/t/p/w500/xbiycuc84TrieEWwkkuH2hoEa9S.jpg","genreIds":[12,18,878],"genres":["Macera","Dram","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (128, 'TC4S4H', 791523, 15, '{"id":791523,"title":"Vahşi Orman","releaseYear":"2026","rating":8.3,"overview":"Prue McKeel isimli bir çocuk, küçük erkek kardeşi bir karga sürüsü tarafından kaçırıldıktan sonra Oregon''un hemen ötesindeki gizli ve büyülü vahşi ormanda umutsuz bir arama çalışmasına girişir. Talihsiz ama sadık sınıf arkadaşı Curtis''in de katılımıyla Prue; konuşan hayvanların, haydutların, keder ve hırsla hareket eden güçlü figürlerin dünyasında yol alır. İkili, ormanın dengesini tehdit eden bir çatışmaya sürüklenirken güç ve inancı keşfetmek zorundadırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/lRzszeQzp1sLEsVMdvHFKsdorcI.jpg","genreIds":[16,14,12],"genres":["Animasyon","Macera"]}');
INSERT INTO public.room_movies VALUES (129, 'TC4S4H', 27205, 16, '{"id":27205,"title":"Başlangıç","releaseYear":"2010","rating":8.4,"overview":"Hedeflerinin bilinçaltına sızarak kurumsal casusluk yapan yetenekli bir hırsız olan Cobb''a, imkansız olduğu düşünülen bir görev karşılığında eski hayatını geri kazanma şansı sunulur: Başka birinin fikrini hedefin bilinçaltına yerleştirme işlemi olan \"başlangıç.\"","posterUrl":"https://image.tmdb.org/t/p/w500/xn0Kcg4e6p0mLxVS3nAWhNmW2Ni.jpg","genreIds":[28,878,80],"genres":["Aksiyon","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (130, 'TC4S4H', 872585, 17, '{"id":872585,"title":"Oppenheimer","releaseYear":"2023","rating":8,"overview":"İkinci Dünya Savaşı sırasında atom bombasının geliştirilmesine liderlik eden Amerikalı fizikçi J. Robert Oppenheimer''ın hikayesi. Manhattan Projesi''nin başına geçen Oppenheimer, insanlık tarihini değiştirecek bu ölümcül icadı hayata geçirirken, yarattığı gücün doğuracağı vicdani ve siyasi sonuçlarla da yüzleşmek zorunda kalır.","posterUrl":"https://image.tmdb.org/t/p/w500/mmZi0tyPFfbcCqEsJIPxVldCPOL.jpg","genreIds":[18,36,10752],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (131, 'TC4S4H', 1423191, 18, '{"id":1423191,"title":"Resident Evil","releaseYear":"2026","rating":7.5,"overview":"Uzak bir hastaneye paket götürmekle görevlendirilen talihsiz bir kurye, vardığında kendini aniden bir salgının tam ortasında bulur. Hayatta kalabilmek için mutasyona uğramış yaratık sürülerine karşı amansız bir mücadele vermek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/yXs3qdcTxteZnZZH78xvm7Q6iK2.jpg","genreIds":[27,878,12],"genres":["Korku","Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (132, 'TC4S4H', 24428, 19, '{"id":24428,"title":"Yenilmezler","releaseYear":"2012","rating":8.1,"overview":"Nick Fury, S.H.I.E.L.D. ajansının yöneticisi olarak, dünya üzerinde büyük bir tehlike olduğunu fark eder: Loki, Asgard''ın prensi ve kötü niyetli bir varlık, dünyayı ele geçirmek için bir plan yapmaktadır. Loki, uzaydan gelen Chitauri ordusunu kullanarak insanlığı tehdit etmektedir. Fury, bu durumu engellemek için \"Yenilmezler\" adlı bir ekip kurmaya karar verir. Bu ekipte, Iron Man (Tony Stark), Captain America (Steve Rogers), Thor, Hulk (Bruce Banner), Black Widow (Natasha Romanoff) ve Hawkeye (Clint Barton) yer alır. Her biri farklı yeteneklere ve geçmişe sahip olan bu kahramanlar, başlangıçta birbirleriyle çatışmalar yaşasalar da, zamanla bir takım olmayı öğrenirler.","posterUrl":"https://image.tmdb.org/t/p/w500/1sCJVLAqKGgKIZpKGXURjpKBwgu.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (133, '9WG5SA', 1003596, 0, '{"id":1003596,"title":"Avengers: Doomsday","releaseYear":"2026","rating":6.7,"overview":"Çoklu evrenler arasındaki sınırların giderek zayıflaması ve farklı gerçekliklerin çarpışma tehlikesiyle karşı karşıya kalması, tüm varoluşu tehdit eden büyük bir krize yol açar. Bu kez Avengers ekibi, yalnızca kendi dünyalarını değil, birbirinden farklı evrenleri de yok oluşun eşiğine sürükleyebilecek son derece güçlü bir düşmanla yüzleşmek zorundadır. Doctor Doom''un ortaya çıkmasıyla birlikte kahramanların karşı karşıya olduğu tehlike daha da büyür. Evrenler arasındaki çatışmaların giderek şiddetlendiği bu mücadelede Avengers, Wakandalılar, Fantastik Dörtlü, Yeni Avengers ve orijinal X-Men ekibi şimdiye kadar karşılaştıkları hiçbir şeye benzemeyen bu varoluşsal tehtit karşısında Doctor Doom''un oluşturduğu bu tehdidi durdurmak ve çoklu evrenin geleceğini korumak için Dr. Doom''a karşı birleşirler.","posterUrl":"https://image.tmdb.org/t/p/w500/6G1pDOTBl1xN9YbYiZ3mlOZrGWQ.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (134, '9WG5SA', 1170608, 1, '{"id":1170608,"title":"Dune: Çöl Gezegeni – Bölüm Üç","releaseYear":"2026","rating":7.3,"overview":"Artık acımasız bir İmparator olan Paul; eski müttefikler geri dönerken, dehşet verici yeni tehditler belirirken ve ihanet her gölgede pusuya yatarken saltanatının getirdiği sonuçlarla yüzleşmek zorundadır. İmparatorluğun çöküşüne dair görülerle ve uzun süredir ayrı düştüğü aşkının yeniden belirmesiyle sarsılırken, merkezinde Chani''nin yer aldığı, yavaş yavaş çözülen devasa bir komplonun içine çekilir. İsyan kazanları kaynarken ve düşmanlar çemberi daraltırken, gücün gerçek bedeliyle ve en çok sevdiklerinin kaderiyle hesaplaşmalıdır.","posterUrl":"https://image.tmdb.org/t/p/w500/sfAtwC0GSdcwVnstu62Mv3n0lbh.jpg","genreIds":[878,12],"genres":["Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (135, '9WG5SA', 969681, 2, '{"id":969681,"title":"Örümcek-Adam: Yepyeni Bir Gün","releaseYear":"2026","rating":8.4,"overview":"Artık onu hatırlamayan bir dünyada tam zamanlı olarak Örümcek Adamlık yapmak ve eski arkadaşlarının hayatlarına o olmadan devam ettiklerini görmenin yarattığı baskı, Peter Parker''da kontrol edemeyeceği bir değişimi tetikler. Ancak bu değişim; şehre ve sevdiklerine yönelik olan yeni bir tehdidi, yani kimsenin göremediği güçlü bir düşmanı durdurabilecek tek şey de olabilir.","posterUrl":"https://image.tmdb.org/t/p/w500/9r8kzuHQ4m9vvoyJO3fVH5nj8yC.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');
INSERT INTO public.room_movies VALUES (148, '9WG5SA', 791523, 15, '{"id":791523,"title":"Vahşi Orman","releaseYear":"2026","rating":8.3,"overview":"Prue McKeel isimli bir çocuk, küçük erkek kardeşi bir karga sürüsü tarafından kaçırıldıktan sonra Oregon''un hemen ötesindeki gizli ve büyülü vahşi ormanda umutsuz bir arama çalışmasına girişir. Talihsiz ama sadık sınıf arkadaşı Curtis''in de katılımıyla Prue; konuşan hayvanların, haydutların, keder ve hırsla hareket eden güçlü figürlerin dünyasında yol alır. İkili, ormanın dengesini tehdit eden bir çatışmaya sürüklenirken güç ve inancı keşfetmek zorundadırlar.","posterUrl":"https://image.tmdb.org/t/p/w500/lRzszeQzp1sLEsVMdvHFKsdorcI.jpg","genreIds":[16,14,12],"genres":["Animasyon","Macera"]}');
INSERT INTO public.room_movies VALUES (149, '9WG5SA', 27205, 16, '{"id":27205,"title":"Başlangıç","releaseYear":"2010","rating":8.4,"overview":"Hedeflerinin bilinçaltına sızarak kurumsal casusluk yapan yetenekli bir hırsız olan Cobb''a, imkansız olduğu düşünülen bir görev karşılığında eski hayatını geri kazanma şansı sunulur: Başka birinin fikrini hedefin bilinçaltına yerleştirme işlemi olan \"başlangıç.\"","posterUrl":"https://image.tmdb.org/t/p/w500/xn0Kcg4e6p0mLxVS3nAWhNmW2Ni.jpg","genreIds":[28,878,80],"genres":["Aksiyon","Bilim Kurgu"]}');
INSERT INTO public.room_movies VALUES (150, '9WG5SA', 872585, 17, '{"id":872585,"title":"Oppenheimer","releaseYear":"2023","rating":8,"overview":"İkinci Dünya Savaşı sırasında atom bombasının geliştirilmesine liderlik eden Amerikalı fizikçi J. Robert Oppenheimer''ın hikayesi. Manhattan Projesi''nin başına geçen Oppenheimer, insanlık tarihini değiştirecek bu ölümcül icadı hayata geçirirken, yarattığı gücün doğuracağı vicdani ve siyasi sonuçlarla da yüzleşmek zorunda kalır.","posterUrl":"https://image.tmdb.org/t/p/w500/mmZi0tyPFfbcCqEsJIPxVldCPOL.jpg","genreIds":[18,36,10752],"genres":["Dram"]}');
INSERT INTO public.room_movies VALUES (151, '9WG5SA', 1423191, 18, '{"id":1423191,"title":"Resident Evil","releaseYear":"2026","rating":7.5,"overview":"Uzak bir hastaneye paket götürmekle görevlendirilen talihsiz bir kurye, vardığında kendini aniden bir salgının tam ortasında bulur. Hayatta kalabilmek için mutasyona uğramış yaratık sürülerine karşı amansız bir mücadele vermek zorundadır.","posterUrl":"https://image.tmdb.org/t/p/w500/yXs3qdcTxteZnZZH78xvm7Q6iK2.jpg","genreIds":[27,878,12],"genres":["Korku","Bilim Kurgu","Macera"]}');
INSERT INTO public.room_movies VALUES (152, '9WG5SA', 24428, 19, '{"id":24428,"title":"Yenilmezler","releaseYear":"2012","rating":8.1,"overview":"Nick Fury, S.H.I.E.L.D. ajansının yöneticisi olarak, dünya üzerinde büyük bir tehlike olduğunu fark eder: Loki, Asgard''ın prensi ve kötü niyetli bir varlık, dünyayı ele geçirmek için bir plan yapmaktadır. Loki, uzaydan gelen Chitauri ordusunu kullanarak insanlığı tehdit etmektedir. Fury, bu durumu engellemek için \"Yenilmezler\" adlı bir ekip kurmaya karar verir. Bu ekipte, Iron Man (Tony Stark), Captain America (Steve Rogers), Thor, Hulk (Bruce Banner), Black Widow (Natasha Romanoff) ve Hawkeye (Clint Barton) yer alır. Her biri farklı yeteneklere ve geçmişe sahip olan bu kahramanlar, başlangıçta birbirleriyle çatışmalar yaşasalar da, zamanla bir takım olmayı öğrenirler.","posterUrl":"https://image.tmdb.org/t/p/w500/1sCJVLAqKGgKIZpKGXURjpKBwgu.jpg","genreIds":[878,28,12],"genres":["Bilim Kurgu","Aksiyon","Macera"]}');


--
-- TOC entry 5082 (class 0 OID 16390)
-- Dependencies: 219
-- Data for Name: rooms; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.rooms VALUES ('C5N9UB', 'all', 'Tümü', '3995ea3d-c3b3-4378-adab-f682b2da469a', 'swiping', true, 'TMDB sunucusuna ulaşılamadı. Demo film listesiyle devam ediliyor.', '2026-12-10 23:44:59.261019');
INSERT INTO public.rooms VALUES ('JP8MDU', 'all', 'Tümü', '7d39cf22-c978-425a-aed4-7dd64e0a18ab', 'swiping', false, NULL, '2026-12-12 22:28:57.575447');
INSERT INTO public.rooms VALUES ('PNA65S', 'all', 'Tümü', '176ccd4e-d424-4e27-a901-6cdd7c35bed2', 'swiping', false, NULL, '2026-12-12 23:50:27.479806');
INSERT INTO public.rooms VALUES ('GUVQ2A', 'all', 'Tümü', '484b5832-9b0a-41ec-be9c-0c6efc8e1399', 'swiping', false, NULL, '2026-12-14 02:37:00.921755');
INSERT INTO public.rooms VALUES ('TC4S4H', 'all', 'Tümü', '96685013-a5e7-43e2-aa68-24fa3dccc70e', 'swiping', false, NULL, '2026-12-20 00:37:23.678127');
INSERT INTO public.rooms VALUES ('9WG5SA', 'all', 'Tümü', 'b489d725-beff-4e62-ada0-784095dc3b1d', 'swiping', false, NULL, '2026-12-20 00:42:43.288497');


--
-- TOC entry 5088 (class 0 OID 16455)
-- Dependencies: 225
-- Data for Name: swipes; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.swipes VALUES (3, 'C5N9UB', '3995ea3d-c3b3-4378-adab-f682b2da469a', 27205, 'like', '2026-12-10 23:46:00.154189');
INSERT INTO public.swipes VALUES (4, 'C5N9UB', 'ccac0c5b-26dd-496e-b1a6-27eb796d9139', 27205, 'like', '2026-12-10 23:46:06.649509');
INSERT INTO public.swipes VALUES (5, 'JP8MDU', '7d39cf22-c978-425a-aed4-7dd64e0a18ab', 1368337, 'like', '2026-12-12 22:29:17.245465');
INSERT INTO public.swipes VALUES (6, 'JP8MDU', '41f019e1-f2cf-4a7e-8ada-4fd85b011cef', 1368337, 'like', '2026-12-12 22:29:18.908759');
INSERT INTO public.swipes VALUES (7, 'PNA65S', '176ccd4e-d424-4e27-a901-6cdd7c35bed2', 1368337, 'like', '2026-12-12 23:51:28.315338');
INSERT INTO public.swipes VALUES (8, 'PNA65S', 'ea341f5f-15eb-49dd-b107-3e7441e46cf7', 1368337, 'like', '2026-12-12 23:51:33.053015');
INSERT INTO public.swipes VALUES (9, 'GUVQ2A', '484b5832-9b0a-41ec-be9c-0c6efc8e1399', 1400940, 'like', '2026-12-14 02:37:26.999814');
INSERT INTO public.swipes VALUES (10, 'GUVQ2A', '04de0c59-8edf-4a17-a0ac-b31d17890f48', 1400940, 'like', '2026-12-14 02:37:28.835729');


--
-- TOC entry 5084 (class 0 OID 16409)
-- Dependencies: 221
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.users VALUES (4, 'C5N9UB', '3995ea3d-c3b3-4378-adab-f682b2da469a', 'jshabdgoj', NULL, true, false, '2026-12-10 23:45:36.006697');
INSERT INTO public.users VALUES (15, '9WG5SA', 'b489d725-beff-4e62-ada0-784095dc3b1d', 'Yavuz', NULL, true, false, '2026-12-20 00:42:48.884141');


--
-- TOC entry 5104 (class 0 OID 0)
-- Dependencies: 226
-- Name: matches_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.matches_id_seq', 5, true);


--
-- TOC entry 5105 (class 0 OID 0)
-- Dependencies: 228
-- Name: members_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.members_id_seq', 63, true);


--
-- TOC entry 5106 (class 0 OID 0)
-- Dependencies: 222
-- Name: room_movies_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.room_movies_id_seq', 152, true);


--
-- TOC entry 5107 (class 0 OID 0)
-- Dependencies: 224
-- Name: swipes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.swipes_id_seq', 10, true);


--
-- TOC entry 5108 (class 0 OID 0)
-- Dependencies: 220
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 15, true);


--
-- TOC entry 4929 (class 2606 OID 16534)
-- Name: auth_sessions auth_sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auth_sessions
    ADD CONSTRAINT auth_sessions_pkey PRIMARY KEY (token);


--
-- TOC entry 4921 (class 2606 OID 16490)
-- Name: matches matches_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.matches
    ADD CONSTRAINT matches_pkey PRIMARY KEY (id);


--
-- TOC entry 4923 (class 2606 OID 16492)
-- Name: matches matches_room_code_movie_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.matches
    ADD CONSTRAINT matches_room_code_movie_id_key UNIQUE (room_code, movie_id);


--
-- TOC entry 4925 (class 2606 OID 16519)
-- Name: members members_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.members
    ADD CONSTRAINT members_pkey PRIMARY KEY (id);


--
-- TOC entry 4927 (class 2606 OID 16521)
-- Name: members members_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.members
    ADD CONSTRAINT members_username_key UNIQUE (username);


--
-- TOC entry 4913 (class 2606 OID 16446)
-- Name: room_movies room_movies_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.room_movies
    ADD CONSTRAINT room_movies_pkey PRIMARY KEY (id);


--
-- TOC entry 4915 (class 2606 OID 16448)
-- Name: room_movies room_movies_room_code_movie_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.room_movies
    ADD CONSTRAINT room_movies_room_code_movie_id_key UNIQUE (room_code, movie_id);


--
-- TOC entry 4907 (class 2606 OID 16407)
-- Name: rooms rooms_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.rooms
    ADD CONSTRAINT rooms_pkey PRIMARY KEY (code);


--
-- TOC entry 4917 (class 2606 OID 16469)
-- Name: swipes swipes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swipes
    ADD CONSTRAINT swipes_pkey PRIMARY KEY (id);


--
-- TOC entry 4919 (class 2606 OID 16471)
-- Name: swipes swipes_room_code_client_id_movie_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swipes
    ADD CONSTRAINT swipes_room_code_client_id_movie_id_key UNIQUE (room_code, client_id, movie_id);


--
-- TOC entry 4909 (class 2606 OID 16425)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 4911 (class 2606 OID 16427)
-- Name: users users_room_code_client_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_room_code_client_id_key UNIQUE (room_code, client_id);


--
-- TOC entry 4934 (class 2606 OID 16535)
-- Name: auth_sessions auth_sessions_member_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auth_sessions
    ADD CONSTRAINT auth_sessions_member_id_fkey FOREIGN KEY (member_id) REFERENCES public.members(id) ON DELETE CASCADE;


--
-- TOC entry 4933 (class 2606 OID 16493)
-- Name: matches matches_room_code_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.matches
    ADD CONSTRAINT matches_room_code_fkey FOREIGN KEY (room_code) REFERENCES public.rooms(code) ON DELETE CASCADE;


--
-- TOC entry 4931 (class 2606 OID 16449)
-- Name: room_movies room_movies_room_code_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.room_movies
    ADD CONSTRAINT room_movies_room_code_fkey FOREIGN KEY (room_code) REFERENCES public.rooms(code) ON DELETE CASCADE;


--
-- TOC entry 4932 (class 2606 OID 16472)
-- Name: swipes swipes_room_code_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.swipes
    ADD CONSTRAINT swipes_room_code_fkey FOREIGN KEY (room_code) REFERENCES public.rooms(code) ON DELETE CASCADE;


--
-- TOC entry 4930 (class 2606 OID 16428)
-- Name: users users_room_code_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_room_code_fkey FOREIGN KEY (room_code) REFERENCES public.rooms(code) ON DELETE CASCADE;


-- Completed on 2026-12-20 01:14:53

--
-- PostgreSQL database dump complete
--

\unrestrict WwnGjPzhMhieJ2FoqEIzr2Od4dDpk2kNPEsxRWuVWMzkmuMLT8233AqajahjGk3

