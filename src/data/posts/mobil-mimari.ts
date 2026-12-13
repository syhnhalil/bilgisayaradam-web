import type { BlogPost } from "./types";

export const mobilMimari: BlogPost = {
  slug: "mobil-uygulama-mimarisi-olceklenebilir-tasarim",
  title: "Mobil Uygulama Mimarisi: Ölçeklenebilir, Test Edilebilir ve Çevrimdışı Öncelikli Tasarım",
  excerpt:
    "Bir mobil uygulamanın ilk sürümünü yazmak kolaydır; asıl zorluk, yüzlerce ekran ve milyonlarca kullanıcıya ulaştığında kodun hâlâ yönetilebilir kalmasıdır. Katmanlı mimari, durum yönetimi ve çevrimdışı senkronizasyon üzerine sahadan dersler.",
  description:
    "Mobil uygulama mimarisi rehberi: katmanlı yapı, Clean Architecture, durum yönetimi, çevrimdışı öncelikli veri senkronizasyonu, modülerleştirme ve test stratejileri.",
  category: "Mobil",
  tags: ["Mobil", "Mimari", "Flutter", "React Native"],
  date: "2026-10-30",
  author: "Bilgisayar Adam Editör Ekibi",
  accent: "cyan",
  content: [
    {
      type: "p",
      text: "Mobil uygulama geliştirmeye başlayan hemen herkes benzer bir yoldan geçer. İlk ekranlar hızla ortaya çıkar, ağ istekleri doğrudan butonların içine yazılır ve her şey yolunda görünür. Ardından uygulama büyür: yeni ekranlar eklenir, aynı veri birden fazla yerde gösterilmeye başlar, kullanıcılar metroda bağlantısız kaldıklarında uygulamanın çöktüğünü bildirir. İşte bu noktada mimarinin bir akademik tartışma değil, ürünün geleceğini belirleyen somut bir mühendislik kararı olduğu anlaşılır. Bu yazıda, Melodify gibi gerçek uygulamalar geliştirirken edindiğimiz deneyimlerden yola çıkarak sağlam bir mobil mimarinin yapı taşlarını inceleyeceğiz.",
    },
    { type: "h2", id: "neden-mimari", text: "Mimari Neden Bu Kadar Önemli?" },
    {
      type: "p",
      text: "Mobil uygulamalar, web uygulamalarından farklı kısıtlarla çalışır. Ağ bağlantısı güvenilmezdir, cihaz kaynakları sınırlıdır, işletim sistemi uygulamanızı her an arka planda sonlandırabilir ve kullanıcılar güncellemeleri haftalarca yüklemeyebilir. Bu koşullar altında iyi bir mimari üç temel soruya yanıt vermelidir: Kod değiştiğinde ne kadar az yer etkilenir? İş mantığı kullanıcı arayüzünden bağımsız olarak test edilebilir mi? Uygulama bağlantı olmadan da anlamlı şekilde çalışabilir mi?",
    },
    { type: "h2", id: "katmanli-yapi", text: "Katmanlı Yapı: Sorumlulukları Ayırmak" },
    {
      type: "p",
      text: "Google'ın Android için önerdiği, Flutter ve React Native topluluklarının da büyük ölçüde benimsediği yaklaşım, uygulamayı üç ana katmana ayırmaktır. Bu ayrım, her katmanın yalnızca bir alt katmanı tanıdığı ve bağımlılıkların tek yönde aktığı bir yapı oluşturur.",
    },
    { type: "h3", id: "sunum-katmani", text: "Sunum (UI) Katmanı" },
    {
      type: "p",
      text: "Ekranlar ve bileşenlerden oluşan bu katman, yalnızca durumu ekrana çizmek ve kullanıcı olaylarını yukarı iletmekle sorumludur. Her ekranın yanında bir ViewModel, Controller veya Bloc bulunur. Bu yapı, ekranın ihtiyaç duyduğu durumu tek bir değişmez nesne olarak sunar ve kullanıcı eylemlerini iş mantığına çevirir. Arayüz bileşenleri veri nereden geldiğini bilmez; yalnızca kendisine verilen durumu gösterir.",
    },
    { type: "h3", id: "alan-katmani", text: "Alan (Domain) Katmanı" },
    {
      type: "p",
      text: "İsteğe bağlı olan bu katman, birden fazla ekranda tekrar kullanılan iş kurallarını barındırır. Örneğin bir müzik uygulamasında \"çalma listesine şarkı ekle\" işlemi; yinelenen şarkı kontrolünü, kullanıcının abonelik limitini ve yerel önbelleğin güncellenmesini içerebilir. Bu mantığı bir kullanım senaryosu (use case) sınıfına taşımak, aynı kuralın farklı ekranlarda farklı şekilde uygulanmasını engeller.",
    },
    { type: "h3", id: "veri-katmani", text: "Veri Katmanı" },
    {
      type: "p",
      text: "Uygulamanın gerçeklik kaynağı burasıdır. Depo (repository) sınıfları; uzak API'yi, yerel veritabanını ve bellek içi önbelleği bir araya getirerek üst katmanlara tek ve tutarlı bir arayüz sunar. Üst katmanlar verinin ağdan mı yoksa diskten mi geldiğini bilmez ve bilmemelidir.",
    },
    {
      type: "code",
      lang: "dart",
      code: `abstract class SarkiDeposu {
  Stream<List<Sarki>> sarkilariIzle();
  Future<void> yenile();
}

class SarkiDeposuImpl implements SarkiDeposu {
  SarkiDeposuImpl(this._api, this._db);
  final KatalogApi _api;
  final YerelVeritabani _db;

  // Arayüz her zaman yerel veritabanını dinler: tek gerçeklik kaynağı
  @override
  Stream<List<Sarki>> sarkilariIzle() => _db.sarkilar.izle();

  // Ağdan gelen veri önce diske yazılır, arayüz otomatik güncellenir
  @override
  Future<void> yenile() async {
    final uzak = await _api.katalogGetir();
    await _db.sarkilar.toplucaYaz(uzak.map(Sarki.fromDto));
  }
}`,
    },
    { type: "h2", id: "tek-yonlu-veri", text: "Tek Yönlü Veri Akışı ve Durum Yönetimi" },
    {
      type: "p",
      text: "Mobil uygulamalardaki hataların önemli bir kısmı tutarsız durumdan kaynaklanır: bir ekranda beğenilen şarkının diğer ekranda beğenilmemiş görünmesi, yükleniyor göstergesinin hiç kaybolmaması ya da hata mesajının yanlış zamanda çıkması gibi. Tek yönlü veri akışı (Unidirectional Data Flow) bu sorunları kökünden çözer. Durum yukarıdan aşağıya akar, olaylar aşağıdan yukarıya çıkar. Ekran durumu doğrudan değiştiremez; yalnızca bir niyet (intent) bildirebilir.",
    },
    {
      type: "ul",
      items: [
        "Durumu değişmez nesnelerle modelleyin. Bir alan değiştiğinde yeni bir kopya üretin; böylece değişiklikler izlenebilir ve öngörülebilir olur.",
        "Yükleniyor, başarılı ve hata durumlarını ayrı boolean alanlar yerine mühürlü sınıflar (sealed class) ile ifade edin. Bu yaklaşım imkânsız durum kombinasyonlarını derleme zamanında engeller.",
        "Tek seferlik olayları (bildirim göster, sayfaya yönlendir) kalıcı durumdan ayırın. Aksi halde ekran döndürüldüğünde aynı bildirim tekrar gösterilir.",
        "Durum yönetimi kütüphanesini (Riverpod, Bloc, Redux, Zustand) ekip alışkanlığına göre seçin; ilkeler kütüphaneden daha önemlidir.",
      ],
    },
    { type: "h2", id: "cevrimdisi-oncelikli", text: "Çevrimdışı Öncelikli (Offline-First) Tasarım" },
    {
      type: "p",
      text: "Çevrimdışı öncelikli bir uygulamada yerel veritabanı birincil veri kaynağıdır ve ağ yalnızca senkronizasyon aracıdır. Kullanıcı bir işlem yaptığında değişiklik anında yerel veritabanına yazılır, arayüz hemen güncellenir ve değişiklik bir kuyruğa eklenir. Bağlantı mevcut olduğunda arka plan işçisi kuyruğu sunucuyla senkronize eder. Kullanıcı açısından uygulama her zaman hızlı ve tepkiseldir.",
    },
    {
      type: "ol",
      items: [
        "Okuma stratejisi: Önce yerel veriyi göster, ardından arka planda tazele (stale-while-revalidate). Kullanıcı hiçbir zaman boş bir ekranla karşılaşmaz.",
        "Yazma stratejisi: İyimser güncelleme yapın, işlemi kalıcı bir kuyrukta saklayın ve başarısızlık durumunda kullanıcıyı bilgilendirerek geri alın.",
        "Çakışma çözümü: Aynı kayıt iki cihazda değiştirildiğinde hangisinin kazanacağını önceden belirleyin. Son yazan kazanır kuralı basittir ancak her senaryoya uymaz; alan bazlı birleştirme veya CRDT gibi yapılar daha güvenlidir.",
        "Arka plan senkronizasyonu: Android'de WorkManager, iOS'ta BackgroundTasks çerçevesi gibi platform araçlarını kullanarak pil dostu senkronizasyon planlayın.",
      ],
    },
    {
      type: "callout",
      title: "Sahadan Bir Ders",
      text: "Melodify'da katalog verisini GitHub üzerinde barındırılan statik JSON dosyalarından çekiyoruz. Bu dosyalar yerel olarak önbelleğe alındığı için uygulama, ilk açılıştan sonra internet bağlantısı olmadan da katalogda gezinmeye izin veriyor.",
    },
    { type: "h2", id: "modulerlestirme", text: "Modülerleştirme: Büyüyen Kod Tabanını Bölmek" },
    {
      type: "p",
      text: "Uygulama büyüdükçe tek bir modülde toplanan kod, derleme sürelerini uzatır ve ekipler arası çakışmaları artırır. Özellik bazlı modülerleştirme, her ana işlevi (oturum açma, katalog, oynatıcı, profil) kendi modülüne ayırır. Ortak tasarım sistemi, ağ katmanı ve analitik gibi altyapı parçaları ise çekirdek modüllerde toplanır. Özellik modülleri birbirine doğrudan bağımlı olmamalı; aralarındaki iletişim navigasyon sözleşmeleri veya paylaşılan arayüzler üzerinden kurulmalıdır.",
    },
    {
      type: "p",
      text: "Modülerleştirmenin bir diğer önemli faydası artımlı derlemedir. Yalnızca oynatıcı modülünde değişiklik yapıldığında diğer modüllerin yeniden derlenmesine gerek kalmaz. Büyük projelerde bu, derleme süresini dakikalardan saniyelere indirebilir.",
    },
    { type: "h2", id: "test-stratejisi", text: "Test Stratejisi: Piramidi Doğru Kurmak" },
    {
      type: "p",
      text: "İyi bir mimarinin en somut ödülü test edilebilirliktir. Katmanlar arasındaki bağımlılıklar arayüzler üzerinden kurulduğunda, her parça sahte (fake) uygulamalarla izole şekilde test edilebilir. Test piramidinin tabanında hızlı ve çok sayıda birim testi, ortasında depo ve veritabanı entegrasyon testleri, tepesinde ise kritik kullanıcı akışlarını doğrulayan az sayıda uçtan uca test bulunmalıdır.",
    },
    {
      type: "p",
      text: "Pratikte en yüksek getiriyi ViewModel ve kullanım senaryosu testleri sağlar. Bu testler cihaz veya emülatör gerektirmez, milisaniyeler içinde çalışır ve iş mantığındaki hataların büyük çoğunluğunu yakalar. Ekran görüntüsü testleri ise tasarım sistemindeki istenmeyen görsel değişiklikleri tespit etmek için güçlü bir tamamlayıcıdır.",
    },
    { type: "h2", id: "performans", text: "Performans ve Kullanıcı Algısı" },
    {
      type: "p",
      text: "Mobil kullanıcılar takılan kaydırmayı ve yavaş açılış süresini affetmez. Uygulama başlangıcında yalnızca ilk ekran için gereken bağımlılıkları yükleyin, geri kalanını tembel başlatın. Uzun listelerde öğe geri dönüşümü (recycling) kullanan bileşenleri tercih edin, görselleri cihaz çözünürlüğüne uygun boyutlarda indirip önbelleğe alın. Ana iş parçacığında JSON ayrıştırma veya şifreleme gibi ağır işler yapmaktan kaçının; bu işleri arka plan izolatlarına veya iş parçacıklarına taşıyın.",
    },
    { type: "h2", id: "sonuc", text: "Sonuç" },
    {
      type: "p",
      text: "Sağlam bir mobil mimari, ilk gün gereksiz bir yük gibi görünebilir. Ancak uygulamanız büyüdükçe, ekibiniz genişledikçe ve kullanıcılarınız çoğaldıkça bu yatırım kendini katlanarak geri öder. Katmanları ayırın, veriyi tek bir kaynaktan yönetin, çevrimdışı senaryoları baştan düşünün ve test edilebilirliği bir tasarım hedefi olarak benimseyin. Bu ilkeler, hangi çerçeveyi kullanırsanız kullanın, uygulamanızı yıllarca sürdürülebilir kılacaktır.",
    },
  ],
};
