# Faz 9 — Kızıl.dev'e Özgü Deneyimler

**Çalışma dalı:** `phase-9-brand-experience`  
**Başlangıç noktası:** `main` — `49899fc24b63000f54b0bb12f8d998113b461f5c`  
**Kapsam:** Görev 91–105  
**Teknik sınır:** Yalnızca React/Vite frontend. Backend, API, SQL/veritabanı, gerçek telemetri, kimlik doğrulama veya harici servis entegrasyonu eklenmeyecek.

## Amaç

Kızıl.dev'i hazır kurumsal şablonlardan ayrıştıran; teknoloji, mühendislik yaklaşımı ve marka karakterini etkileşimli deneyimlerle anlatan özgün bir dijital stüdyo deneyimi oluşturmak.

## Görev listesi

### Kızıl.dev'e özgü ana deneyimler · 91–100

- [ ] **91 — Developer Mode:** Ziyaretçinin teknoloji yığınını, arayüz bileşenlerini ve ürün geliştirme yaklaşımını keşfedebileceği etkileşimli geliştirici alanı. Gerçek olmayan canlı sistem/performans verisi gösterilmeyecek.
- [ ] **92 — İnteraktif teknoloji duvarı:** Teknoloji ve yetkinlikleri kategorilere göre filtrelenebilen, seçildiğinde açıklama ve kullanım bağlamı gösteren görsel keşif alanı.
- [ ] **93 — How We Build geliştirme süreci animasyonu:** Keşif, strateji, tasarım, mühendislik, test ve yayın adımlarını akış halinde anlatan erişilebilir animasyonlu süreç.
- [ ] **94 — Kızıl.dev dijital manifesto:** Marka inancını, misyonunu, vizyonunu ve üretim ilkelerini editoryal bir dijital deneyimde sunma.
- [ ] **95 — Marka hikâyesi ve zaman çizelgesi:** Kızıl.dev'in oluşumunu ve ürün yolculuğunu doğrulanmış kilometre taşlarıyla anlatma; gelecek hedeflerini gerçekleşmiş gibi sunmama.
- [ ] **96 — Özgün teknoloji arka planları:** CSS/SVG tabanlı, performans dostu ve responsive görsel atmosferler; hareket azaltma tercihine saygı.
- [ ] **97 — Ürünlere özel görsel kimlikler:** SahaLink, RENEK ve Kızıl Intelligence için birbirinden ayrışan renk, tipografi, görsel motif ve ürün anlatımı. RENEK'in kızıl.dev alt markası olduğu korunacak.
- [ ] **98 — Dinamik marka sloganları:** Ana mesajı destekleyen bağlama uygun slogan rotasyonu; okunabilirlik ve reduced-motion desteği.
- [ ] **99 — Özel mikro etkileşim kütüphanesi:** Tekrar kullanılabilir hover, focus, durum geçişi, kart ve buton mikro etkileşimleri.
- [ ] **100 — Gelişmiş animasyonlu site kapanışı:** Footer alanını markanın dijital hikâyesini tamamlayan güçlü, hafif ve erişilebilir kapanış deneyimine dönüştürme.

### Ek önerilen deneyimler ve kalite · 101–105

- [ ] **101 — Ürün ekosistemi haritası:** Kızıl.dev, SahaLink, RENEK ve Kızıl Intelligence arasındaki ilişkiyi etkileşimli ve anlaşılır biçimde gösterme.
- [ ] **102 — Design System Explorer:** Renk, tipografi, bileşen, durum ve boşluk sistemini canlı örneklerle gösteren marka arayüz laboratuvarı.
- [ ] **103 — Hareket ve görünüm tercihleri:** Kullanıcının animasyon yoğunluğunu azaltabilmesini sağlayan erişilebilir kontrol; işletim sistemi reduced-motion tercihi öncelikli.
- [ ] **104 — Keşif odaklı klavye etkileşimleri:** Komut menüsü ve klavye kısayollarıyla yeni deneyimlere erişim; mevcut kısayollarla çakışma olmayacak.
- [ ] **105 — Faz 9 deneyim kabul paketi:** Mobil/tablet/masaüstü, klavye, ekran okuyucu, reduced-motion, performans, route metadata ve regresyon testleri.

## Uygulama sırası

1. **Grup A (91–93):** Developer Mode, teknoloji duvarı ve How We Build deneyimi.
2. **Grup B (94–98):** Manifesto, hikâye, görsel atmosferler, ürün kimlikleri ve dinamik sloganlar.
3. **Grup C (99–105):** Mikro etkileşim sistemi, site kapanışı, ekosistem haritası, design system ve kabul testleri.

## Tasarım ve mühendislik ilkeleri

- Mevcut kızıl.dev tasarım dili korunacak: midnight navy taban, kontrollü mavi-mor-pembe vurgular, yüksek kontrastlı tipografi ve premium/minimal kompozisyon.
- RENEK için Terra 2.0 amber/turuncu kimliği; SahaLink ve Kızıl Intelligence için kendi ayrışan ürün kimlikleri kullanılacak.
- Yeni rotalar mümkün olduğunda lazy-load edilecek; ana bundle gereksiz büyütülmeyecek.
- Etkileşimler gerçek kullanıcı girdisine dayanacak; dekoratif animasyonlar içerik erişimini engellemeyecek.
- Tüm kontroller klavye ile kullanılabilir olacak; görünür focus, semantik HTML ve reduced-motion desteği sağlanacak.
- Gerçek müşteri, kullanıcı, performans veya sistem durumu verisi uydurulmayacak. Demo/temsili içerik açıkça etiketlenecek.
- Her grup sonrası lint, birim testleri, kalite kontrolü, production build, bundle raporu ve uygun E2E kontrolleri çalıştırılacak.
- Yalnızca uygulanıp doğrulanan görevler tamamlandı olarak işaretlenecek.
- `main` dalına merge için kullanıcıdan açık onay alınacak.

## Faz 9 dışında

Backend, API, veritabanı, gerçek kullanıcı hesabı/rol yönetimi ve Kızıl Control bu fazın kapsamında değildir. Kızıl Control ayrı repository, backend, veritabanı ve altyapı kararı doğrultusunda mevcut fazlar tamamlandıktan sonra ele alınacaktır.


## Ayrıntılı kabul kriterleri — tüm 15 görev

Bu bölüm, görev başlıklarının altındaki işlerin atlanmaması için kontrol listesi olarak kullanılır. Bir görev ancak ilgili maddeler uygulanıp test edildiğinde tamamlanır.

### 91 — Developer Mode
- [ ] Doğrulanmış frontend teknoloji yığını ve sürümleri gösterilir.
- [ ] Proje mimarisi; sayfa, bileşen, hook, veri ve rota sorumluluklarıyla açıklanır.
- [ ] Mühendislik ilkeleri; mobil öncelik, erişilebilirlik, performans, test ve demo sınırlarını kapsar.
- [ ] Canlı telemetri veya gerçekte bulunmayan backend/servis iddiası gösterilmez.
- [ ] Sekmeler klavye ile kullanılabilir ve seçili durum erişilebilir biçimde duyurulur.

### 92 — İnteraktif teknoloji duvarı
- [ ] Teknoloji girdileri kategorilere göre filtrelenir.
- [ ] Her girdide adı, türü, kategorisi, açıklaması ve kullanım bağlamı bulunur.
- [ ] Seçilen teknoloji için detay alanı güncellenir.
- [ ] Filtre ve seçim durumları klavye ve ekran okuyucu için anlamlıdır.
- [ ] Kategori değişiminde seçili öğe geçersiz kalırsa görünür listedeki ilk öğe seçilir.

### 93 — How We Build
- [ ] Keşif, strateji, deneyim tasarımı, mühendislik, doğrulama ve yayın/gelişim olmak üzere altı aşama bulunur.
- [ ] Her aşama açıklama ve somut çıktı listesi sunar.
- [ ] Aşama seçimi görsel ilerleme göstergesini günceller.
- [ ] Seçim durumu ve ilerleme semantik/erişilebilir biçimde bildirilir.
- [ ] Hareket azaltma tercihi geçiş animasyonlarını devre dışı bırakır.

### 94 — Dijital manifesto
- [ ] Marka inancı, misyon ve vizyon ayrı bölümlerde anlatılır.
- [ ] Yaratıcılık, güven, yenilik, sadelik ve sürdürülebilirlik değerlerinin tamamı açıklanır.
- [ ] Editoryal sayfa hiyerarşisi, okunabilirlik ve mobil yerleşim korunur.
- [ ] İletişime yönlendiren net bir sonraki adım bulunur.

### 95 — Marka hikâyesi ve zaman çizelgesi
- [ ] Marka kuruluş fikri ve ürün yönü anlaşılır kilometre taşlarıyla anlatılır.
- [ ] SahaLink, RENEK ve Kızıl Intelligence'ın ürün yolculuğundaki yeri doğru ayrıştırılır.
- [ ] Doğrulanmamış takvim tarihi, müşteri veya tamamlanmış başarı iddiası eklenmez.
- [ ] Gelecek hedefi, gerçekleşmiş kilometre taşlarından görsel/metinsel olarak ayrılır.
- [ ] Zaman çizelgesi mobilde okunabilir ve semantik bir bölge olarak sunulur.

### 96 — Özgün teknoloji arka planları
- [ ] SVG/CSS tabanlı birden fazla özgün atmosfer varyantı bulunur.
- [ ] Atmosferler teknoloji/marka deneyimlerinde tutarlı biçimde kullanılır.
- [ ] Dekoratif grafikler ekran okuyucudan gizlenir.
- [ ] Küçük ekranlarda taşma ve gereksiz büyük görsel yükü oluşturmaz.
- [ ] OS ve site hareket azaltma tercihleri animasyonları sınırlar.

### 97 — Ürünlere özel görsel kimlikler
- [ ] SahaLink, RENEK ve Kızıl Intelligence için ayrı renk paletleri bulunur.
- [ ] Her ürün için ayrı tipografik karakter ve görsel motif tanımlanır.
- [ ] Her ürünün kullanım amacı ve ürün anlatımı birbirine karıştırılmaz.
- [ ] RENEK açık biçimde kızıl.dev alt markası olarak gösterilir.
- [ ] SahaLink Intelligence yalnızca SahaLink bağlamında kullanılır; Kızıl Intelligence genel amaçlı asistan olarak ayrıştırılır.

### 98 — Dinamik marka sloganları
- [ ] Ana sayfada birden fazla marka sloganı dönüşümlü gösterilir.
- [ ] Sloganlar ana marka vaadiyle tutarlı ve okunabilir kalır.
- [ ] Hareket azaltma tercihinde yazı animasyonu durur ve tam bir slogan gösterilir.
- [ ] Site içi hareket tercihi değiştiğinde slogan davranışı da güncellenir.

### 99 — Özel mikro etkileşim kütüphanesi
- [ ] Tekrar kullanılabilir yüzey/kart etkileşimi bulunur.
- [ ] Tekrar kullanılabilir aksiyon/link etkileşimi bulunur.
- [ ] Hover, focus-visible ve active durumları tanımlıdır.
- [ ] Etkileşimler gerçek kullanıcı girdisine bağlıdır; dekoratif efekt işlevi engellemez.
- [ ] Hareket azaltma tercihinde geçiş ve transform efektleri devre dışı kalır.
- [ ] Bileşenler yalnızca tanımlı kalmaz, gerçek arayüz örneklerinde kullanılır.

### 100 — Gelişmiş animasyonlu site kapanışı
- [ ] Footer, ana CTA ve marka imzasını güçlü bir kapanış düzeninde sunar.
- [ ] Orbit/ışık animasyonları görsel hiyerarşiyi destekler.
- [ ] Navigasyon, yasal bağlantılar ve iletişim yolları korunur.
- [ ] Hareket azaltma tercihinde footer animasyonları durur.
- [ ] Dar ekranlarda footer bağlantıları ve kontrol alanı çakışmaz.

### 101 — Ürün ekosistemi haritası
- [ ] kızıl.dev ana stüdyo/marka düğümü olarak gösterilir.
- [ ] SahaLink, RENEK ve Kızıl Intelligence ayrı ürün düğümleri olarak sunulur.
- [ ] Seçilen ürünün rolü, anlatımı ve kimliği güncellenir.
- [ ] RENEK'in alt marka ilişkisi açıkça belirtilir.
- [ ] Ürünlerin birbirine ait olmayan özellikleri karıştırılmaz.

### 102 — Design System Explorer
- [ ] Kızıl.dev, SahaLink, RENEK ve Kızıl Intelligence renk sistemleri incelenebilir.
- [ ] Tipografi ölçeği ve hiyerarşi örneklenir.
- [ ] Temel arayüz bileşenleri ve aksiyon örnekleri gösterilir.
- [ ] Boşluk/spacing ölçeği görünürdür.
- [ ] Default, selected, disabled ve success gibi durum örnekleri gösterilir.
- [ ] HEX renk kodu kopyalama etkileşimi çalışır ve geri bildirim verir.
- [ ] Mikro etkileşim bileşenleri gerçek örneklerde kullanılır.

### 103 — Hareket ve görünüm tercihleri
- [ ] İşletim sisteminin reduced-motion tercihi ilk açılışta önceliklidir.
- [ ] Sistem hareket azaltmayı zorunlu tutuyorsa site tercihi bunu geçersiz kılamaz.
- [ ] Sistem tercihi engellemiyorsa kullanıcı hareket azaltmayı açıp kapatabilir.
- [ ] Kullanıcı tercihi yerel olarak saklanır ve sonraki ziyarette uygulanır.
- [ ] İşletim sistemi tercihi oturum sırasında değişirse arayüz güncellenir.
- [ ] CSS animasyonları, footer efektleri ve dinamik slogan davranışı aynı tercihe uyar.

### 104 — Keşif odaklı klavye etkileşimleri
- [ ] / hızlı aramayı açar.
- [ ] Ctrl+K ve ⌘+K aynı komut menüsünü açar.
- [ ] ? klavye kısayol yardımını açar.
- [ ] Escape açık iletişim penceresini kapatır.
- [ ] Modal/komut menüsünde odak yönetimi ve odak tuzağı bulunur.
- [ ] Kısayollar yazı yazılan input/textarea gibi alanlarda beklenmedik biçimde tetiklenmez.
- [ ] Yeni kısayollar mevcut gezinme ve uygulama kısayollarıyla çakışmaz.

### 105 — Faz 9 deneyim kabul paketi
- [ ] Yedi yeni public rota doğrudan açılışta çalışır; özgün title, description ve canonical üretir.
- [ ] 320, 390, 768, 1024 ve 1440 px genişliklerde yatay taşma ve sayfa hatası kontrol edilir.
- [ ] Ana landmark, H1 hiyerarşisi ve etkileşimli kontrollerin erişilebilir adları kontrol edilir.
- [ ] Klavye etkileşimleri, Escape ve odak yönetimi tarayıcı testleriyle doğrulanır.
- [ ] OS/site reduced-motion davranışı ve tercih kalıcılığı test edilir.
- [ ] JavaScript/CSS aktarım bütçesi ve production bundle sınırları kontrol edilir.
- [ ] Lint, birim testleri, kalite kontrolleri, production build ve E2E CI başarılı olur.
- [ ] Cloudflare Pages preview ve güvenlik başlıkları doğrulanır.
- [ ] Kullanıcı mobil/gerçek cihaz kabulü gerekiyorsa ayrıca kaydedilir; otomatik tarayıcı testi bunun yerine geçmez.
