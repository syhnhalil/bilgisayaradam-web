import type { BlogPost } from "./types";

export const webPerformansi: BlogPost = {
  slug: "modern-web-performansi-core-web-vitals",
  title: "Modern Web Performansı: Core Web Vitals ile 100 Puana Giden Yol",
  excerpt:
    "LCP, INP ve CLS yalnızca birer metrik değil; kullanıcı deneyiminin ve arama sıralamasının doğrudan belirleyicileri. Next.js, görsel optimizasyonu, font stratejileri ve JavaScript diyetiyle gerçek dünyada hız kazanmanın yollarını anlatıyoruz.",
  description:
    "Core Web Vitals (LCP, INP, CLS) nedir ve nasıl iyileştirilir? Görsel optimizasyonu, font yükleme, JavaScript bölme, önbellekleme ve Next.js ile web performansı rehberi.",
  category: "Web Geliştirme",
  tags: ["Performans", "Next.js", "SEO", "Core Web Vitals"],
  date: "2026-11-14",
  author: "Bilgisayar Adam Editör Ekibi",
  accent: "cyan",
  content: [
    {
      type: "p",
      text: "Bir web sitesinin hızı artık bir lüks değil, hayatta kalma meselesi. Yapılan araştırmalar, sayfa yükleme süresi bir saniyeden üç saniyeye çıktığında hemen çıkma olasılığının yüzde otuzun üzerinde arttığını gösteriyor. Üstelik Google, sayfa deneyimini sıralama sinyallerinden biri olarak kullanıyor. Yani yavaş bir site hem kullanıcı kaybediyor hem de arama sonuçlarında geriye düşüyor. Bu yazıda modern web performansının temel taşlarını, Core Web Vitals metriklerini ve bu metrikleri gerçek projelerde iyileştirmek için uygulayabileceğiniz somut teknikleri ele alacağız.",
    },
    { type: "h2", id: "core-web-vitals", text: "Core Web Vitals: Üç Kritik Metrik" },
    {
      type: "p",
      text: "Google'ın Core Web Vitals girişimi, kullanıcı deneyimini ölçülebilir üç sinyale indirger. Bu metrikler laboratuvar ortamından değil, Chrome kullanıcılarından toplanan gerçek saha verilerinden hesaplanır. Bu nedenle kendi bilgisayarınızda aldığınız yüksek Lighthouse puanı, gerçek kullanıcıların yaşadığı deneyimi her zaman yansıtmayabilir.",
    },
    {
      type: "ul",
      items: [
        "LCP (Largest Contentful Paint): Görünür alandaki en büyük içerik öğesinin ekrana çizilme süresi. İyi değer 2,5 saniyenin altıdır.",
        "INP (Interaction to Next Paint): Kullanıcı etkileşimlerine sayfanın ne kadar hızlı görsel yanıt verdiği. İyi değer 200 milisaniyenin altıdır.",
        "CLS (Cumulative Layout Shift): Sayfa yüklenirken öğelerin beklenmedik şekilde kayma miktarı. İyi değer 0,1'in altıdır.",
      ],
    },
    { type: "h2", id: "lcp", text: "LCP'yi İyileştirmek: İlk İzlenim Her Şeydir" },
    {
      type: "p",
      text: "Çoğu sayfada LCP öğesi bir kahraman görseli, büyük bir başlık ya da bir video kapağıdır. LCP süresi dört alt parçaya ayrılır: sunucu yanıt süresi (TTFB), kaynağın keşfedilme gecikmesi, kaynağın indirilme süresi ve çizim gecikmesi. Hangi parçanın darboğaz olduğunu bilmeden yapılan optimizasyonlar genellikle boşa gider.",
    },
    { type: "h3", id: "gorsel-optimizasyonu", text: "Görsel Optimizasyonu" },
    {
      type: "p",
      text: "Web sayfalarının toplam ağırlığının büyük kısmını görseller oluşturur. AVIF ve WebP gibi modern formatlar, aynı görsel kalitede JPEG'e göre yüzde otuz ile elli arasında daha küçük dosyalar üretir. Bunun yanında görselin ekranda gösterileceği boyuttan daha büyük indirilmemesi, yani duyarlı görsellerin srcset ile sunulması kritik önemdedir. Next.js'in Image bileşeni bu işlemlerin çoğunu otomatik olarak yapar.",
    },
    {
      type: "code",
      lang: "tsx",
      code: `import Image from "next/image";

export function Hero() {
  return (
    <Image
      src="/hero.jpg"
      alt="Ürün tanıtım görseli"
      width={1600}
      height={900}
      priority          // LCP görseli: tembel yükleme yok, ön yükleme var
      sizes="100vw"     // tarayıcıya doğru boyutu seçmesi için ipucu
      placeholder="blur"
    />
  );
}`,
    },
    {
      type: "p",
      text: "Burada priority özelliği hayati önemdedir. LCP görseli asla tembel yüklenmemelidir; aksine tarayıcıya mümkün olan en erken anda indirilmesi gerektiği bildirilmelidir. Sayfanın altında kalan görseller ise tembel yüklenerek ilk yükleme bant genişliğini korumalıdır.",
    },
    { type: "h3", id: "font-stratejisi", text: "Font Stratejisi" },
    {
      type: "p",
      text: "Özel web fontları hem LCP'yi hem de CLS'yi etkileyebilir. Font indirilene kadar metin görünmezse LCP gecikir; yedek fonttan özel fonta geçişte metin boyutu değişirse düzen kayar. Çözüm, fontları kendi sunucunuzdan barındırmak, yalnızca kullandığınız karakter alt kümelerini yüklemek ve yedek fontun metriklerini özel fonta göre ayarlamaktır. next/font modülü bu üç işlemi derleme zamanında otomatik olarak gerçekleştirir ve harici font sunucularına yapılan istekleri tamamen ortadan kaldırır.",
    },
    { type: "h2", id: "inp", text: "INP: Etkileşim Hızının Yeni Ölçütü" },
    {
      type: "p",
      text: "INP, 2024 yılında FID metriğinin yerini aldı ve çok daha zorlayıcı bir ölçüt getirdi. FID yalnızca ilk etkileşimin gecikmesini ölçerken INP, sayfa ömrü boyunca gerçekleşen tüm tıklama, dokunma ve klavye etkileşimlerini değerlendirir. Kötü INP'nin temel nedeni ana iş parçacığını uzun süre meşgul eden JavaScript görevleridir.",
    },
    {
      type: "ol",
      items: [
        "Uzun görevleri bölün: 50 milisaniyeden uzun süren işleri parçalara ayırın ve aralarda tarayıcıya nefes aldırın. scheduler.yield() bu iş için tasarlanmış modern bir API'dir.",
        "Gereksiz yeniden çizimleri önleyin: React uygulamalarında durum güncellemelerini olabildiğince yerel tutun, büyük listeleri sanallaştırın.",
        "Ağır hesaplamaları Web Worker'a taşıyın: Veri işleme, şifreleme veya görsel manipülasyonu gibi işler ana iş parçacığını kilitlememeli.",
        "Görsel geri bildirimi önceliklendirin: Kullanıcı tıkladığında önce arayüzü güncelleyin, maliyetli işi sonraya bırakın. React'in useTransition kancası bu ayrımı kolaylaştırır.",
      ],
    },
    { type: "h2", id: "cls", text: "CLS: Kayan Sayfaların Sessiz Maliyeti" },
    {
      type: "p",
      text: "Okumaya başladığınız bir paragrafın aniden aşağı kayması ya da tam tıklayacağınız anda butonun yer değiştirmesi, kullanıcıların en çok rahatsız olduğu deneyimlerin başında gelir. CLS'nin üç ana kaynağı vardır: boyutu belirtilmemiş görseller ve videolar, sonradan yüklenen reklam ve gömülü içerikler, ve font değişimleri.",
    },
    {
      type: "p",
      text: "Reklam alanları özellikle dikkat gerektirir. Google AdSense gibi ağlardan gelen reklamlar asenkron yüklendiği için, alan önceden rezerve edilmezse içerik aşağı itilir. Çözüm, her reklam konteynerine sabit bir minimum yükseklik vermek ve reklam yüklenmese bile bu alanı korumaktır. Bu sitede kullandığımız AdSlot bileşeni tam olarak bu prensiple tasarlandı.",
    },
    {
      type: "code",
      lang: "css",
      code: `.reklam-alani {
  min-height: 280px;      /* reklam gelmeden önce alan rezerve edilir */
  contain: layout;        /* içerideki değişim dışarıyı etkilemez */
  display: grid;
  place-items: center;
}

img, video {
  aspect-ratio: attr(width) / attr(height);
  height: auto;
}`,
    },
    { type: "h2", id: "javascript-diyeti", text: "JavaScript Diyeti: Daha Az Kod, Daha Hızlı Site" },
    {
      type: "p",
      text: "Modern web uygulamalarının en büyük performans düşmanı, gönderilen JavaScript miktarıdır. Her kilobayt JavaScript indirilmeli, ayrıştırılmalı, derlenmeli ve çalıştırılmalıdır. Düşük donanımlı mobil cihazlarda bu süreç, aynı boyuttaki bir görselden kat kat daha maliyetlidir.",
    },
    {
      type: "p",
      text: "React Server Components, bu soruna mimari düzeyde bir yanıt getiriyor. Sunucu bileşenleri yalnızca sunucuda çalışır ve istemciye sıfır JavaScript gönderir. Bir blog yazısının içeriği, ürün açıklaması veya statik bir menü gibi etkileşim gerektirmeyen her parça sunucu bileşeni olarak kalmalıdır. İstemci bileşenleri ise yalnızca gerçekten etkileşim gereken yerlerde, olabildiğince küçük ve yaprak düğümlerde kullanılmalıdır.",
    },
    {
      type: "callout",
      title: "Pratik İpucu",
      text: "Üç boyutlu sahneler, grafik kütüphaneleri veya kod editörleri gibi ağır bileşenleri dinamik içe aktarma ile yükleyin. Kullanıcı o bölüme ulaşmadan bu kodun indirilmesine gerek yoktur.",
    },
    { type: "h2", id: "onbellekleme", text: "Önbellekleme ve Kenar Ağları" },
    {
      type: "p",
      text: "En hızlı istek, hiç yapılmayan istektir. Statik varlıkların içerik özetli dosya adlarıyla uzun süreli önbelleğe alınması, HTML sayfalarının ise kenar ağında (CDN) statik olarak sunulması TTFB'yi milisaniyeler düzeyine indirir. Next.js'te statik olarak üretilebilen her sayfa derleme zamanında oluşturulur; sık değişen içerikler için ise artımlı statik yenileme ile önbellek belirli aralıklarla tazelenebilir.",
    },
    { type: "h2", id: "olcum", text: "Ölçmeden İyileştiremezsiniz" },
    {
      type: "p",
      text: "Performans çalışmasının ilk adımı ölçümdür. Laboratuvar araçları olan Lighthouse ve WebPageTest sorunları tekrarlanabilir şekilde teşhis etmeye yararken, PageSpeed Insights ve Search Console'daki Core Web Vitals raporu gerçek kullanıcı verilerini gösterir. Daha ileri gitmek isteyenler web-vitals kütüphanesiyle kendi analitik sistemlerine saha verisi gönderebilir. Böylece hangi sayfanın, hangi cihaz grubunda, hangi metrikte sorun yaşadığını net olarak görebilirsiniz.",
    },
    { type: "h2", id: "sonuc", text: "Sonuç" },
    {
      type: "p",
      text: "Web performansı tek seferlik bir proje değil, sürekli bir disiplindir. Her yeni özellik, her yeni kütüphane ve her yeni reklam alanı performans bütçenizi etkiler. Doğru metrikleri takip eden, görselleri ve fontları akıllıca yöneten, JavaScript'i yalnızca gerektiği yerde kullanan ekipler hem kullanıcılarını memnun eder hem de arama motorlarında öne çıkar. Bu sitenin kendisi de bu ilkelerle inşa edildi: sunucu bileşenleri, optimize fontlar, tembel yüklenen 3D sahne ve CLS yaratmayan reklam alanları.",
    },
  ],
};
