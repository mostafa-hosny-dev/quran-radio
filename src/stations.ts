export type Station = {
    key: string; name: string; place: string; country: string;
    kind: 'station' | 'tilawa'; url: string; art: string;
};

export const stations: Station[] = [
    { key: "cairo", name: "إذاعة القرآن الكريم", place: "القاهرة", country: "مصر", kind: "station", url: "https://n12.radiojar.com/8s5u5tpdtwzuv", art: "covers/cairo.webp" },
    { key: "mecca", name: "إذاعة القرآن الكريم", place: "مكة المكرمة", country: "السعودية", kind: "station", url: "https://n05.radiojar.com/4wqre23fytzuv", art: "covers/mecca.webp" },
    { key: "tarteel", name: "إذاعة ترتيل", place: "السعودية", country: "السعودية", kind: "station", url: "https://live.trtel.vip/live", art: "covers/tarteel.webp" },
    { key: "sharjah", name: "إذاعة القرآن الكريم", place: "الشارقة", country: "الإمارات", kind: "station", url: "https://l3.itworkscdn.net/smcquranlive/quranradiolive/icecast.audio", art: "covers/sharjah.webp" },
    { key: "algeria", name: "إذاعة القرآن الكريم", place: "الجزائر", country: "الجزائر", kind: "station", url: "https://webradio1.tda.dz:8001/Coran_64K.mp3", art: "covers/algeria.webp" },
    { key: "zitouna", name: "إذاعة الزيتونة", place: "تونس", country: "تونس", kind: "station", url: "https://radio.radiotunisienne.tn/radiozaitouna", art: "covers/zitouna.webp" },
    { key: "lebanon", name: "إذاعة القرآن الكريم", place: "لبنان", country: "لبنان", kind: "station", url: "https://audio.osina.cloud:7987/stream", art: "covers/lebanon.webp" },
    { key: "irtiqaa", name: "إذاعة ارتقاء", place: "لبنان", country: "لبنان", kind: "station", url: "https://streaming.radio.co/s596b42805/listen", art: "covers/irtiqaa.webp" },
    { key: "kuwait", name: "إذاعة القرآن الكريم", place: "الكويت", country: "الكويت", kind: "station", url: "https://radio.mp3islam.com/listen/quran_radio/radio.mp3", art: "covers/kuwait.webp" },
    { key: "tripoli", name: "إذاعة المنير", place: "طرابلس", country: "ليبيا", kind: "station", url: "https://live.munir.ly/proxy/almunirtip/stream", art: "covers/tripoli.webp" },
    { key: "benghazi", name: "إذاعة المنير", place: "بنغازي", country: "ليبيا", kind: "station", url: "https://live.munir.ly/proxy/almunir/stream", art: "covers/benghazi.webp" },
    { key: "sanaa", name: "إذاعة القرآن الكريم", place: "صنعاء", country: "اليمن", kind: "station", url: "https://halo.streamerr.co/listen/quran_kareem/radio.mp3", art: "covers/sanaa.webp" },
    { key: "sudan", name: "إذاعة القرآن", place: "السودان", country: "السودان", kind: "station", url: "https://tijaniyyah.asuscomm.com:8000/stream/2/", art: "covers/sudan.webp" },
    { key: "rabee", name: "ربيع القلوب", place: "الأردن", country: "الأردن", kind: "station", url: "https://radio-ssl.com:8006/stream", art: "covers/rabee.webp" },

    { key: "sunnah", name: "السنة النبوية", place: "المدينة المنورة", country: "السعودية", kind: "station", url: "https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8", art: "covers/sunnah.png" },
    { key: "ramallah", name: "إذاعة القرآن الكريم", place: "رام الله", country: "فلسطين", kind: "station", url: "https://streamer.mada.ps:8204/quranfm", art: "covers/ramallah.png" },
    { key: "bahrain", name: "إذاعة القرآن الكريم", place: "البحرين", country: "البحرين", kind: "station", url: "https://5c7b683162943.streamlock.net/live/ngrp:radio-106-1_all/playlist.m3u8", art: "covers/bahrain.png" },
    { key: "qatar", name: "إذاعة القرآن الكريم", place: "قطر", country: "قطر", kind: "station", url: "https://live.kwikmotion.com/qmcquranradiolive/quranradio/playlist.m3u8", art: "covers/qatar.webp" },
    { key: "jordanquran", name: "إذاعة القرآن الكريم", place: "الأردن", country: "الأردن", kind: "station", url: "https://jrtv-live.ercdn.net/jrradio/quranradio.m3u8", art: "covers/jordan.webp" },
    { key: "omanquran", name: "إذاعة القرآن الكريم", place: "عُمان", country: "عُمان", kind: "station", url: "https://partwota.cdn.mgmlcdn.com/quranrdoorg/quranrdo.stream_aac/chunklist.m3u8", art: "covers/oman.webp" },
    { key: "ayat", name: "إذاعة آيات القرآن", place: "لبنان", country: "لبنان", kind: "station", url: "https://stream.zeno.fm/1fatuk10fkhvv", art: "covers/ayat.webp" },
    { key: "adwaa", name: "إذاعة أضواء القرآن", place: "المغرب", country: "المغرب", kind: "station", url: "https://stream.zeno.fm/5bxh2nh0x1zuv", art: "covers/adwaa.webp" },
    { key: "nablus", name: "إذاعة القرآن الكريم", place: "نابلس", country: "فلسطين", kind: "station", url: "https://streaming.zaytonatube.com:8081/holyquran/holyquran/index.m3u8", art: "covers/nablus.webp" },
    { key: "hussary", name: "المصحف المرتل", place: "الحصري", country: "", kind: "tilawa", url: "https://qurango.net/radio/mahmoud_khalil_alhussary", art: "covers/hussary.webp" },
    { key: "abdulbasit", name: "عبد الباسط عبد الصمد", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/abdulbasit/radio.mp3", art: "covers/abdulbasit.webp" },
    { key: "minshawi", name: "محمد صديق المنشاوي", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/minshawi/radio.mp3", art: "covers/minshawi.webp" },
    { key: "sudais", name: "عبد الرحمن السديس", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/sudais/radio.mp3", art: "covers/sudais.webp" },
    { key: "shuraim", name: "سعود الشريم", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/alshuraim/radio.mp3", art: "covers/shuraim.webp" },
    { key: "alafasy", name: "مشاري العفاسي", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/mishary/radio.mp3", art: "covers/alafasy.webp" },
    { key: "maher", name: "ماهر المعيقلي", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/maher/radio.mp3", art: "covers/maher.webp" },
    { key: "yasser", name: "ياسر الدوسري", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/yaser/radio.mp3", art: "covers/yasser.webp" },
    { key: "huthaifi", name: "علي الحذيفي", place: "تلاوات", country: "", kind: "tilawa", url: "https://radio.mp3islam.com/listen/alhuthaifi/radio.mp3", art: "covers/huthaifi.webp" },
];
