import type { BlogPost } from "./types";

export const siberGuvenlik: BlogPost = {
  slug: "siber-guvenlik-gelistiriciler-icin-sifir-guven",
  title: "Geliştiriciler İçin Siber Güvenlik: Sıfır Güven (Zero Trust) Yaklaşımıyla Güvenli Yazılım",
  excerpt:
    "Güvenlik duvarının içindeki her şeye güvenmek artık geçerli bir strateji değil. Kimlik doğrulama, gizli anahtar yönetimi, tedarik zinciri saldırıları ve OWASP risklerine karşı geliştiricilerin bugün uygulayabileceği somut adımlar.",
  description:
    "Sıfır güven (Zero Trust) mimarisi, OWASP Top 10, güvenli kimlik doğrulama, parola güvenliği, gizli anahtar yönetimi ve yazılım tedarik zinciri güvenliği üzerine geliştirici rehberi.",
  category: "Siber Güvenlik",
  tags: ["Güvenlik", "Zero Trust", "OWASP", "DevSecOps"],
  date: "2026-10-12",
  author: "Bilgisayar Adam Editör Ekibi",
  accent: "violet",
  content: [
    {
      type: "p",
      text: "Uzun yıllar boyunca kurumsal güvenlik, bir kale metaforu üzerine kuruluydu: yüksek duvarlar, tek bir giriş kapısı ve içerideki herkese duyulan koşulsuz güven. Bulut bilişim, uzaktan çalışma ve mikroservis mimarileri bu kaleyi fiilen ortadan kaldırdı. Artık uygulamalarımız onlarca farklı bulut hizmetine dağılmış durumda, çalışanlarımız ev ağlarından bağlanıyor ve kodumuzun büyük bölümü hiç tanımadığımız açık kaynak geliştiricilerin yazdığı paketlerden oluşuyor. Bu yeni gerçeklikte güvenlik yaklaşımının da değişmesi kaçınılmazdı. Sıfır güven (Zero Trust) modeli tam olarak bu ihtiyaçtan doğdu. Bu yazıda kavramı geliştirici gözüyle ele alıp günlük kodlama pratiğine nasıl yansıtılacağını inceleyeceğiz.",
    },
    { type: "h2", id: "sifir-guven-nedir", text: "Sıfır Güven Nedir?" },
    {
      type: "p",
      text: "Sıfır güven, \"asla güvenme, her zaman doğrula\" ilkesine dayanan bir güvenlik modelidir. Bir isteğin şirket ağından gelmesi, o isteğin güvenilir olduğu anlamına gelmez. Her erişim talebi; kimliği, cihazın durumu, konumu ve talep edilen kaynağın hassasiyeti gibi bağlamsal sinyallere göre ayrı ayrı değerlendirilir. Model üç temel ilke üzerinde yükselir:",
    },
    {
      type: "ul",
      items: [
        "Açıkça doğrula: Her istek, mevcut tüm veri noktaları kullanılarak kimlik doğrulamasından ve yetkilendirmeden geçirilir.",
        "En az yetkiyi kullan: Kullanıcılara ve servislere yalnızca ihtiyaç duydukları kadar, ihtiyaç duydukları süre boyunca erişim verilir.",
        "İhlali varsay: Sistem, saldırganın zaten içeride olduğu varsayımıyla tasarlanır. Hasarın yayılmasını sınırlamak için ağ ve yetkiler parçalara ayrılır.",
      ],
    },
    { type: "h2", id: "kimlik-dogrulama", text: "Kimlik Doğrulama: İlk Savunma Hattı" },
    {
      type: "p",
      text: "Veri ihlallerinin önemli bir kısmı çalınmış veya zayıf kimlik bilgileriyle başlar. Bu nedenle kimlik doğrulama, sıfır güven mimarisinin temel taşıdır. Geliştirici olarak yapabileceğiniz en önemli şey, kimlik doğrulamayı sıfırdan yazmamaktır. Olgunlaşmış kimlik sağlayıcıları ve standart protokoller (OAuth 2.1, OpenID Connect) yıllarca test edilmiş, bilinen saldırılara karşı güçlendirilmiş çözümler sunar.",
    },
    { type: "h3", id: "parola-guvenligi", text: "Parola Güvenliği ve Entropi" },
    {
      type: "p",
      text: "Parolalar hâlâ en yaygın kimlik doğrulama yöntemi olduğu için iki tarafta da doğru uygulanmalıdır. Kullanıcı tarafında parolanın gücü uzunluğundan ve rastgeleliğinden gelir; bu ölçüt entropi olarak adlandırılır ve bit cinsinden ifade edilir. Örneğin büyük harf, küçük harf, rakam ve sembollerden oluşan 94 karakterlik bir kümeden rastgele seçilen 16 karakterlik bir parola yaklaşık 105 bit entropiye sahiptir. Bu, günümüz donanımıyla kaba kuvvet saldırısına karşı pratikte kırılamaz bir seviyedir. Sitemizdeki Şifre Oluşturucu aracı bu hesaplamayı anlık olarak yapar.",
    },
    {
      type: "p",
      text: "Sunucu tarafında ise parolalar asla düz metin olarak veya MD5, SHA-1 gibi hızlı özet fonksiyonlarıyla saklanmamalıdır. Argon2id veya bcrypt gibi bilinçli olarak yavaş tasarlanmış, tuzlama (salt) içeren algoritmalar kullanılmalıdır.",
    },
    {
      type: "code",
      lang: "typescript",
      code: `import { hash, verify } from "@node-rs/argon2";

// Kayıt sırasında: Argon2id, bellek-yoğun ve GPU saldırılarına dayanıklı
export async function parolaOzetle(parola: string) {
  return hash(parola, {
    memoryCost: 19456, // 19 MiB
    timeCost: 2,
    parallelism: 1,
  });
}

// Giriş sırasında: sabit zamanlı karşılaştırma kütüphane tarafından yapılır
export async function parolaDogrula(ozet: string, parola: string) {
  return verify(ozet, parola);
}`,
    },
    { type: "h3", id: "cok-faktorlu", text: "Çok Faktörlü ve Parolasız Kimlik Doğrulama" },
    {
      type: "p",
      text: "SMS ile gönderilen tek kullanımlık kodlar, SIM değiştirme saldırılarına karşı savunmasızdır. Uygulama tabanlı doğrulayıcılar daha güvenlidir, ancak en güçlü seçenek WebAuthn standardına dayanan geçiş anahtarlarıdır (passkey). Geçiş anahtarları açık anahtarlı kriptografi kullanır, alan adına bağlıdır ve bu nedenle oltalama (phishing) saldırılarına karşı doğal bir bağışıklığa sahiptir. Yeni projelerde geçiş anahtarı desteğini baştan planlamak, kullanıcılarınıza hem daha güvenli hem de daha akıcı bir deneyim sunar.",
    },
    { type: "h2", id: "owasp", text: "OWASP Top 10: Hâlâ Geçerli Tehlikeler" },
    {
      type: "p",
      text: "OWASP'ın düzenli olarak güncellediği web uygulaması risk listesi, geliştiricilerin en sık yaptığı hataların bir haritasıdır. Listenin zirvesinde uzun süredir bozuk erişim kontrolü yer alıyor. Bir kullanıcının URL'deki kimlik numarasını değiştirerek başka bir kullanıcının faturasını görebilmesi, bu kategorinin klasik bir örneğidir.",
    },
    {
      type: "ol",
      items: [
        "Bozuk erişim kontrolü: Yetkilendirmeyi her zaman sunucuda, her istekte ve kaynak düzeyinde yapın. İstemcide gizlenen bir buton güvenlik önlemi değildir.",
        "Enjeksiyon: SQL, NoSQL ve komut enjeksiyonlarına karşı parametreli sorgular ve ORM'ler kullanın. Kullanıcı girdisini asla doğrudan sorguya birleştirmeyin.",
        "Güvenlik yanlış yapılandırması: Varsayılan parolaları değiştirin, gereksiz servisleri kapatın, hata mesajlarında yığın izi göstermeyin.",
        "Kriptografik hatalar: Hassas verileri aktarımda TLS ile, depolamada güçlü şifreleme ile koruyun. Kendi şifreleme algoritmanızı asla icat etmeyin.",
        "Sunucu taraflı istek sahteciliği (SSRF): Kullanıcının verdiği URL'lere sunucudan istek atıyorsanız, hedef adresleri bir izin listesiyle sınırlandırın.",
      ],
    },
    { type: "h2", id: "gizli-anahtarlar", text: "Gizli Anahtar Yönetimi" },
    {
      type: "p",
      text: "Kod depolarına yanlışlıkla eklenen API anahtarları, veritabanı parolaları ve bulut erişim belirteçleri, saldırganların en kolay av sahalarından biridir. Herkese açık depoları tarayan otomatik botlar, sızdırılan bir anahtarı genellikle dakikalar içinde bulur ve kötüye kullanır. Gizli bilgiler asla kaynak koduna gömülmemeli, ortam değişkenleri veya özel gizli anahtar yönetim servisleri aracılığıyla çalışma zamanında sağlanmalıdır.",
    },
    {
      type: "callout",
      title: "Önemli",
      text: "Bir anahtar bir kez depoya gönderildiyse, sonradan silinmesi yeterli değildir; geçmiş kayıtlarda yaşamaya devam eder. Sızan her anahtarı derhal iptal edip yenisiyle değiştirin.",
    },
    {
      type: "p",
      text: "Next.js gibi çerçevelerde istemci tarafına gönderilen ortam değişkenlerine özellikle dikkat edilmelidir. NEXT_PUBLIC_ önekiyle tanımlanan her değişken tarayıcıya gönderilen JavaScript paketine gömülür ve herkes tarafından okunabilir. Gizli anahtarlar yalnızca sunucu bileşenlerinde, rota işleyicilerinde veya sunucu eylemlerinde kullanılmalıdır.",
    },
    { type: "h2", id: "tedarik-zinciri", text: "Yazılım Tedarik Zinciri Güvenliği" },
    {
      type: "p",
      text: "Ortalama bir JavaScript projesi yüzlerce, hatta binlerce dolaylı bağımlılık içerir. Bu paketlerden herhangi birinin ele geçirilmesi, sizin uygulamanızın da ele geçirilmesi anlamına gelir. Son yıllarda popüler paketlere kötü amaçlı kod enjekte edilmesi, yazım hatasına dayalı sahte paketler (typosquatting) ve bakımcı hesaplarının çalınması gibi saldırılar ciddi biçimde arttı.",
    },
    {
      type: "ul",
      items: [
        "Kilit dosyalarını (package-lock.json, pnpm-lock.yaml) her zaman depoya ekleyin ve CI ortamında kesin sürümlerle kurulum yapın.",
        "Bağımlılık güvenlik açıklarını otomatik tarayan araçları CI hattınıza entegre edin ve kritik bulgularda derlemeyi durdurun.",
        "Yeni bir paket eklemeden önce indirme sayısını, bakım durumunu ve bakımcı sayısını değerlendirin. Birkaç satırlık bir işlev için bağımlılık eklemekten kaçının.",
        "Kurulum betiklerinin (postinstall) otomatik çalışmasını kısıtlayın ve yazılım malzeme listesi (SBOM) üretin.",
      ],
    },
    { type: "h2", id: "guvenli-gelistirme-kulturu", text: "Güvenliği Kültüre Dönüştürmek" },
    {
      type: "p",
      text: "Güvenlik, geliştirme sürecinin sonunda eklenen bir kontrol listesi değil, her aşamaya yayılmış bir alışkanlık olmalıdır. Tasarım aşamasında tehdit modellemesi yapmak, kod incelemelerinde güvenlik maddelerini standart hale getirmek, statik analiz araçlarını geliştirme ortamına entegre etmek ve üretimde anormal davranışları izleyen günlük kayıtları tutmak bu kültürün temel unsurlarıdır. \"Sola kaydırma\" (shift left) olarak adlandırılan bu yaklaşım, güvenlik açıklarını en ucuz düzeltilebilecekleri anda, yani kod yazılırken yakalamayı hedefler.",
    },
    { type: "h2", id: "sonuc", text: "Sonuç" },
    {
      type: "p",
      text: "Sıfır güven bir ürün değil, bir düşünce biçimidir. Hiçbir isteğe, hiçbir ağa ve hiçbir bağımlılığa körü körüne güvenmemek; her erişimi doğrulamak, yetkileri en aza indirmek ve olası bir ihlalin etkisini sınırlamak üzerine kuruludur. Geliştiriciler olarak bu ilkeleri yazdığımız her satıra yansıttığımızda, yalnızca kendi uygulamalarımızı değil, kullanıcılarımızın verilerini ve güvenini de korumuş oluruz.",
    },
  ],
};
