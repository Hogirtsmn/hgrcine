// TMDB API anahtarı bulunmadığında veya API erişilemediğinde kullanılan Türkçe yedek film listesi
const FALLBACK_MOVIES = [
  {
    id: 27205,
    title: 'Başlangıç (Inception)',
    releaseYear: '2010',
    rating: 8.4,
    overview:
      'Dom Cobb, rüyaların en savunmasız anında bilinçaltının derinliklerinden değerli sırları çalabilen yetenekli bir hırsızdır. Bu kez bir fikri çalmak değil, bir zihne yerleştirmek zorundadır.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    genreIds: [28, 878, 12],
    genres: ['Aksiyon', 'Bilim Kurgu', 'Macera'],
  },
  {
    id: 157336,
    title: 'Yıldızlararası (Interstellar)',
    releaseYear: '2014',
    rating: 8.4,
    overview:
      'Dünya üzerindeki yaşam sona yaklaşırken bir grup kaşif, insanlık için yeni bir yuva bulmak üzere solucan deliğinden geçerek galaksiler arası tehlikeli bir yolculuğa çıkar.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    genreIds: [12, 18, 878],
    genres: ['Macera', 'Dram', 'Bilim Kurgu'],
  },
  {
    id: 496243,
    title: 'Parazit (Parasite)',
    releaseYear: '2019',
    rating: 8.5,
    overview:
      'Yoksul Kim ailesi, zengin Park ailesinin lüks malikanesine birer birer sızar. Ancak beklenmedik bir sır, iki aile arasındaki dengeyi altüst edecektir.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    genreIds: [35, 53, 18],
    genres: ['Komedi', 'Gerilim', 'Dram'],
  },
  {
    id: 155,
    title: 'Kara Şövalye (The Dark Knight)',
    releaseYear: '2008',
    rating: 8.5,
    overview:
      'Batman, Teğmen Gordon ve Savcı Harvey Dent, Gotham şehrini suçtan temizlemeye çalışırken kaosun efendisi Joker tüm şehri karanlığa sürükler.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    genreIds: [28, 18, 53],
    genres: ['Aksiyon', 'Dram', 'Gerilim'],
  },
  {
    id: 120467,
    title: 'Büyük Budapeşte Oteli',
    releaseYear: '2014',
    rating: 8.0,
    overview:
      'İki savaş arası dönemde ünlü bir Avrupa otelinin efsanevi konsiyerji Gustave H. ve genç lobi görevlisi Zero, çalınan paha biçilmez bir tablonun peşinde absürt bir maceraya atılır.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    genreIds: [35, 18],
    genres: ['Komedi', 'Dram'],
  },
  {
    id: 324857,
    title: 'Örümcek-Adam: Örümcek Evreninde',
    releaseYear: '2018',
    rating: 8.4,
    overview:
      'Genç Miles Morales, paralel evrenlerden gelen diğer Örümcek-Kahramanlarla güçlerini birleştirerek tüm gerçekliği tehdit eden Kingpin planını durdurmak zorundadır.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
    genreIds: [16, 28, 12, 878],
    genres: ['Animasyon', 'Aksiyon', 'Macera', 'Bilim Kurgu'],
  },
  {
    id: 419430,
    title: 'Kapan (Get Out)',
    releaseYear: '2017',
    rating: 7.6,
    overview:
      'Chris, kız arkadaşının ailesiyle hafta sonu tanışmak için şehir dışındaki malikaneye gider. Başta sıcak görünen bu ziyaret hızla tüyler ürpertici bir kâbusa dönüşür.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg',
    genreIds: [27, 53],
    genres: ['Korku', 'Gerilim'],
  },
  {
    id: 129,
    title: 'Ruhların Kaçışı (Spirited Away)',
    releaseYear: '2001',
    rating: 8.5,
    overview:
      'On yaşındaki Chihiro, ailesiyle taşındığı yeni kasabada gizemli bir ruhlar dünyasına adım atar. Anne ve babasını kurtarmak için büyülü bir hamamda çalışmaya başlar.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    genreIds: [16, 12],
    genres: ['Animasyon', 'Macera'],
  },
  {
    id: 313369,
    title: 'Aşıklar Şehri (La La Land)',
    releaseYear: '2016',
    rating: 7.9,
    overview:
      'Los Angeles sokaklarında hayallerinin peşinden koşan caz piyanisti Sebastian ve oyuncu adayı Mia, aşk ile kariyer tutkuları arasında unutulmaz bir yolculuğa çıkar.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    genreIds: [35, 18, 10749],
    genres: ['Komedi', 'Dram', 'Romantik'],
  },
  {
    id: 438631,
    title: 'Dune: Çöl Gezegeni',
    releaseYear: '2021',
    rating: 7.8,
    overview:
      'Genç Paul Atreides, ailesinin ve halkının geleceğini korumak için evrendeki en tehlikeli ama en değerli gezegen olan Arrakis’e doğru kaderini değiştirecek bir yolculuğa çıkar.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    genreIds: [878, 12, 28],
    genres: ['Bilim Kurgu', 'Macera', 'Aksiyon'],
  },
  {
    id: 493922,
    title: 'Ayin (Hereditary)',
    releaseYear: '2018',
    rating: 7.3,
    overview:
      'Büyükannelerinin ölümünün ardından Graham ailesi, soylarına dair karanlık ve kaçınılmaz sırları keşfetmeye başlar.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/p9fmuz2Oj3HtEJEqbIwkFGUhVUu.jpg',
    genreIds: [27, 18, 53],
    genres: ['Korku', 'Dram', 'Gerilim'],
  },
  {
    id: 546554,
    title: 'Bıçaklar Çekildi (Knives Out)',
    releaseYear: '2019',
    rating: 7.8,
    overview:
      'Ünlü polisiye yazarı Harlan Thrombey, 85. doğum günü partisinde gizemli biçimde ölünce dedektif Benoit Blanc, sırlarla dolu ailenin her ferdini sorguya çeker.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg',
    genreIds: [35, 53],
    genres: ['Komedi', 'Gerilim'],
  },
];

module.exports = { FALLBACK_MOVIES };
