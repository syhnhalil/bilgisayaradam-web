/**
 * Melodify — Şarkılarla Seviye Bazlı İngilizce Öğrenimi
 * Uygulama ekranları, CEFR seviye sistemi (A1–C2), özellik kartları ve
 * `syhnhalil/melodify-catalog` JSON katalog önizleme verisi.
 */

export interface MelodifyScreen {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  src: string;
  alt: string;
  accent: string;
}

export const melodifyScreens: MelodifyScreen[] = [
  {
    id: "acilis",
    tabLabel: "Açılış",
    badge: "01 · KARŞILAMA EKRANI",
    title: "Melodify: Şarkılarla Seviye Bazlı İngilizce Öğrenimi",
    description:
      "Göz yormayan koyu arayüz, hızlı başlangıç ve müzikle dil öğrenimini birleştiren sade deneyim. Uygulama açılışında bulut katalog senkronizasyonu otomatik kontrol edilir.",
    highlights: [
      "OLED dostu koyu tema ve akıcı geçişler",
      "Bulut katalogdan anlık şarkı paketi kontrolü",
      "Dikkat dağıtmayan odaklanmış öğrenme arayüzü",
    ],
    src: "/images/melodify-1-splash.jpg",
    alt: "Melodify açılış ekranı — Şarkılarla Seviye Bazlı İngilizce Öğrenimi",
    accent: "#2DD4BF",
  },
  {
    id: "seviyeler",
    tabLabel: "Seviyeler",
    badge: "02 · CEFR SEVİYE SİSTEMİ (A1 → C2)",
    title: "A1 Başlangıçtan C2 Ustalığa Kademeli Öğrenim",
    description:
      "Her seviye; şarkının temposuna, telaffuz netliğine, ses kaynaşmalarına (connected speech) ve deyim yoğunluğuna göre özenle sınıflandırılır.",
    highlights: [
      "A1–A2: Yavaş tempo, net artikülasyon ve temel kaynaşmalar",
      "B1–B2: Doğal akış, bağlaçlı yapılar ve hızlı ses düşmeleri",
      "C1–C2: Günlük deyimler, rap/alternatif akış ve ana dili hızı",
    ],
    src: "/images/melodify-2-levels.jpg",
    alt: "Melodify A1'den C2'ye İngilizce seviye seçim ekranı",
    accent: "#00E5FF",
  },
  {
    id: "sarkilar",
    tabLabel: "Şarkılar",
    badge: "03 · SEVİYEYE ÖZEL ŞARKI KÜTÜPHANESİ",
    title: "Seviyenize Uygun Küratörlü Dünya Hitleri",
    description:
      "John Legend, Passenger, Bruno Mars, Coldplay ve Adele gibi sanatçıların sevilen şarkıları süre, müzik türü ve hazırlık durumu rozetleriyle listelenir.",
    highlights: [
      "İlk 3 şarkı ücretsiz, ek paketler tek dokunuşla indirilebilir",
      "Şarkı süresi, müzik türü (Soul Ballad, Pop, Soft Rock) bilgisi",
      "Cihaza indirilen paketler için 'Hazır' durum göstergesi",
    ],
    src: "/images/melodify-3-songs.jpg",
    alt: "Melodify A1 Başlangıç Şarkıları listesi ekranı",
    accent: "#34D399",
  },
  {
    id: "calar",
    tabLabel: "Çalar & Altyazı",
    badge: "04 · YOUTUBE & SENKRONİZE ALTYAZI",
    title: "YouTube Entegreli Çalar, Türkçe Altyazı ve Hız Kontrolü",
    description:
      "Şarkıyı resmi YouTube videosu eşliğinde dinlerken İngilizce dizeleri ve satır altı Türkçe çevirilerini anlık takip edin; zor bölümleri yavaşlatarak yakalayın.",
    highlights: [
      "Tek dokunuşla açılıp kapanabilen senkronize Türkçe Altyazı",
      "0.75x yavaşlatma, 1x normal ve 1.25x hızlandırma modları",
      "5 sn geri/ileri sarma, Şarkıyı Tekrarla ve ses seviyesi ayarı",
    ],
    src: "/images/melodify-4-player.jpg",
    alt: "Melodify YouTube entegreli müzik çalar, senkronize Türkçe altyazı ve 0.75x-1.25x hız kontrolü ekranı",
    accent: "#10B981",
  },
  {
    id: "kelime-karti",
    tabLabel: "Kelime Kartı",
    badge: "05 · DOKUN & ÖĞREN SÖZLÜK",
    title: "Şarkı Sözündeki Kelimeye Dokunarak Anlık Anlam & Telaffuz",
    description:
      "Dinleme sırasında bilmediğiniz bir kelimeye dokunduğunuzda şarkı duraklatılır; kelimenin o dizedeki Türkçe anlamı ve okunuş ipucu ekrana gelir.",
    highlights: [
      "Sözlük ezberi değil, şarkı dizesindeki gerçek bağlamsal anlam",
      "Türkçe okunuş ipucu ve 'Dinle' butonuyla doğal İngilizce telaffuz",
      "'Şarkıya Devam Et' ile kaldığınız saniyeden kesintisiz devam",
    ],
    src: "/images/melodify-5-wordcard.jpg",
    alt: "Melodify Kelime Kartı — şarkı sözündeki kelimeye dokunarak Türkçe anlam ve sesli telaffuz ekranı",
    accent: "#00E5FF",
  },
  {
    id: "mini-test",
    tabLabel: "Mini Test",
    badge: "06 · PEKİŞTİRME & ÖLÇÜM",
    title: "Her Şarkıya Özel İnteraktif Mini Kelime Testi",
    description:
      "Şarkıyı tamamladıktan sonra içinde geçen önemli kelimeleri ve deyimleri (phrasal verbs) IPA fonetik yazılışı ve sesli dinleme desteğiyle test edin.",
    highlights: [
      "Şarkıdaki gerçek dizelerden üretilen bağlamsal sorular",
      "IPA fonetik gösterim (/ˈset.əl daʊn/) ve sesli telaffuz butonu",
      "Anlık puan takibi ile kalıcı kelime hafızası",
    ],
    src: "/images/melodify-6-quiz.jpg",
    alt: "Melodify Mini Kelime Testi — şarkıya özel çoktan seçmeli kelime ve deyim testi ekranı",
    accent: "#7C3AED",
  },
];

export const melodifyLevels = [
  {
    code: "A1",
    name: "Başlangıç",
    tempo: "Yavaş tempo · Net artikülasyon",
    detail: "Düşük hız, net seçilen temel sözcükler",
    color: "#10B981",
  },
  {
    code: "A2",
    name: "Temel",
    tempo: "Rahat ritim · İlk kaynaşmalar",
    detail: "Günlük kalıplar ve temel ses birleşmeleri",
    color: "#38BDF8",
  },
  {
    code: "B1",
    name: "Orta",
    tempo: "Doğal akış · Bağlaçlı yapılar",
    detail: "Doğal konuşma hızı ve ses indirgemeleri",
    color: "#A855F7",
  },
  {
    code: "B2",
    name: "Orta-Üst",
    tempo: "Hızlı ritim · İleri telaffuz",
    detail: "Hızlı ses düşmeleri ve zengin deyimler",
    color: "#F43F5E",
  },
  {
    code: "C1",
    name: "İleri",
    tempo: "Hızlı ritim · Günlük deyimler",
    detail: "Hızlı pop/R&B akışı ve mecazlı anlatım",
    color: "#6366F1",
  },
  {
    code: "C2",
    name: "Ustalık",
    tempo: "Rap/Alternatif akış · Yoğun yutma",
    detail: "Tam ana dili hızı ve ileri argo/kültürel ifadeler",
    color: "#14B8A6",
  },
] as const;

export const melodifyFeatures = [
  {
    title: "A1'den C2'ye Seviye Sistemi",
    description:
      "Yavaş tempolu, net artikülasyonlu A1 şarkılarından yoğun ses yutmalı C2 parçalarına kadar seviyenize tam uygun öğrenme rotası.",
    icon: "layers",
  },
  {
    title: "YouTube Entegreli Senkronize Türkçe Altyazı",
    description:
      "Resmi YouTube oynatıcısıyla eşzamanlı akan İngilizce şarkı sözleri ve istediğiniz an açıp kapatabileceğiniz Türkçe çeviriler.",
    icon: "subtitles",
  },
  {
    title: "Oynatma Hızı (0.75x – 1.25x) & Döngü",
    description:
      "Yutulan kelimeleri yakalamak için şarkıyı 0.75x hızına düşürün, 5 saniye geri sarın veya akıcılık pratiği için 1.25x ile dinleyin.",
    icon: "gauge",
  },
  {
    title: "Dokunmatik Kelime Kartı & Telaffuz",
    description:
      "Şarkı sözündeki herhangi bir kelimeye dokunarak dizedeki Türkçe karşılığını, okunuş ipucunu ve sesli İngilizce telaffuzunu anında öğrenin.",
    icon: "book",
  },
  {
    title: "Her Şarkıya Özel Mini Kelime Testi",
    description:
      "Dinlediğiniz şarkıdaki anahtar kelimeleri ve deyimleri fonetik okunuşlu, sesli ve çoktan seçmeli mini testlerle kalıcı hale getirin.",
    icon: "quiz",
  },
  {
    title: "Açık Bulut Katalog (melodify-catalog)",
    description:
      "Yeni şarkılar, zaman damgalı altyazılar ve kelime testleri uygulama güncellemesi gerektirmeden GitHub tabanlı katalogdan senkronize edilir.",
    icon: "github",
  },
] as const;

export const melodifyStats = [
  { value: "A1 → C2", label: "6 CEFR seviyesi" },
  { value: "0.75x–1.25x", label: "Esnek hız kontrolü" },
  { value: "Anlık", label: "Kelime kartı & telaffuz" },
  { value: "Mini Test", label: "Her şarkıya özel" },
] as const;

export const melodifyCatalogSample = {
  version: "2.4.0",
  repository: "syhnhalil/melodify-catalog",
  levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
  sampleSong: {
    id: "adele-someone-like-you",
    level: "B2",
    title: "Someone Like You",
    artist: "Adele",
    duration: "4:45",
    youtubeId: "hLQl3WQQoQ0",
    playbackRates: [0.75, 1, 1.25],
    lyricsSample: [
      {
        time: "00:14",
        en: "I heard that you're settled down",
        tr: "Duydum ki artık düzenini kurmuşsun",
      },
      {
        time: "00:22",
        en: "That you found a girl and you're married now",
        tr: "Bir kız bulmuşsun ve artık evliymişsin",
      },
    ],
    wordCardSample: {
      word: "found",
      pronunciationHint: "found",
      contextLine: "That you found a girl and you're married now",
      meaningTr: "\"Bir kız bulmuşsun ve artık evliymişsin\" dizesindeki sözcük",
    },
    miniQuizSample: {
      expression: "settled down",
      ipa: "/ˈset.əl daʊn/",
      hint: "setıl daun",
      correctAnswerTr: "düzen kurmak, durulmak, evlenip yerleşmek",
    },
  },
} as const;
