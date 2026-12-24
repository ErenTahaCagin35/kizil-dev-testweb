# Faz 9 — Kızıl.dev'e Özgü Deneyimler

**Çalışma dalı:** `phase-9-brand-experience`  
**Başlangıç noktası:** `main` — `49899fc24b63000f54b0bb12f8d998113b461f5c`  
**Kapsam:** Görev 91–105  
**Teknik sınır:** Yalnızca React/Vite frontend. Backend, API, SQL/veritabanı, gerçek telemetri, kimlik doğrulama veya harici servis entegrasyonu eklenmeyecek.

## Amaç

Kızıl.dev'i hazır kurumsal şablonlardan ayrıştıran; teknoloji, mühendislik yaklaşımı ve marka karakterini etkileşimli deneyimlerle anlatan özgün bir dijital stüdyo deneyimi oluşturmak.

## Görev listesi

### Kızıl.dev'e özgü ana deneyimler · 91–100

- [x] **91 — Developer Mode:** Ziyaretçinin teknoloji yığınını, arayüz bileşenlerini ve ürün geliştirme yaklaşımını keşfedebileceği etkileşimli geliştirici alanı. Gerçek olmayan canlı sistem/performans verisi gösterilmeyecek.
- [x] **92 — İnteraktif teknoloji duvarı:** Teknoloji ve yetkinlikleri kategorilere göre filtrelenebilen, seçildiğinde açıklama ve kullanım bağlamı gösteren görsel keşif alanı.
- [x] **93 — How We Build geliştirme süreci animasyonu:** Keşif, strateji, tasarım, mühendislik, test ve yayın adımlarını akış halinde anlatan erişilebilir animasyonlu süreç.
- [x] **94 — Kızıl.dev dijital manifesto:** Marka inancını, misyonunu, vizyonunu ve üretim ilkelerini editoryal bir dijital deneyimde sunma.
- [x] **95 — Marka hikâyesi ve zaman çizelgesi:** Kızıl.dev'in oluşumunu ve ürün yolculuğunu doğrulanmış kilometre taşlarıyla anlatma; gelecek hedeflerini gerçekleşmiş gibi sunmama.
- [x] **96 — Özgün teknoloji arka planları:** CSS/SVG tabanlı, performans dostu ve responsive görsel atmosferler; hareket azaltma tercihine saygı.
- [x] **97 — Ürünlere özel görsel kimlikler:** SahaLink, RENEK ve Kızıl Intelligence için birbirinden ayrışan renk, tipografi, görsel motif ve ürün anlatımı. RENEK'in kızıl.dev alt markası olduğu korunacak.
- [x] **98 — Dinamik marka sloganları:** Ana mesajı destekleyen bağlama uygun slogan rotasyonu; okunabilirlik ve reduced-motion desteği.
- [x] **99 — Özel mikro etkileşim kütüphanesi:** Tekrar kullanılabilir hover, focus, durum geçişi, kart ve buton mikro etkileşimleri.
- [x] **100 — Gelişmiş animasyonlu site kapanışı:** Footer alanını markanın dijital hikâyesini tamamlayan güçlü, hafif ve erişilebilir kapanış deneyimine dönüştürme.

### Ek önerilen deneyimler ve kalite · 101–105

- [x] **101 — Ürün ekosistemi haritası:** Kızıl.dev, SahaLink, RENEK ve Kızıl Intelligence arasındaki ilişkiyi etkileşimli ve anlaşılır biçimde gösterme.
- [x] **102 — Design System Explorer:** Renk, tipografi, bileşen, durum ve boşluk sistemini canlı örneklerle gösteren marka arayüz laboratuvarı.
- [x] **103 — Hareket ve görünüm tercihleri:** Kullanıcının animasyon yoğunluğunu azaltabilmesini sağlayan erişilebilir kontrol; işletim sistemi reduced-motion tercihi öncelikli.
- [x] **104 — Keşif odaklı klavye etkileşimleri:** Komut menüsü ve klavye kısayollarıyla yeni deneyimlere erişim; mevcut kısayollarla çakışma olmayacak.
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
- [x] Doğrulanmış frontend teknoloji yığını ve sürümleri gösterilir.
- [x] Proje mimarisi; sayfa, bileşen, hook, veri ve rota sorumluluklarıyla açıklanır.
- [x] Mühendislik ilkeleri; mobil öncelik, erişilebilirlik, performans, test ve demo sınırlarını kapsar.
- [x] Canlı telemetri veya gerçekte bulunmayan backend/servis iddiası gösterilmez.
- [x] Sekmeler klavye ile kullanılabilir ve seçili durum erişilebilir biçimde duyurulur.

### 92 — İnteraktif teknoloji duvarı
- [x] Teknoloji girdileri kategorilere göre filtrelenir.
- [x] Her girdide adı, türü, kategorisi, açıklaması ve kullanım bağlamı bulunur.
- [x] Seçilen teknoloji için detay alanı güncellenir.
- [x] Filtre ve seçim durumları klavye ve ekran okuyucu için anlamlıdır.
- [x] Kategori değişiminde seçili öğe geçersiz kalırsa görünür listedeki ilk öğe seçilir.

### 93 — How We Build
- [x] Keşif, strateji, deneyim tasarımı, mühendislik, doğrulama ve yayın/gelişim olmak üzere altı aşama bulunur.
- [x] Her aşama açıklama ve somut çıktı listesi sunar.
- [x] Aşama seçimi görsel ilerleme göstergesini günceller.
- [x] Seçim durumu ve ilerleme semantik/erişilebilir biçimde bildirilir.
- [x] Hareket azaltma tercihi geçiş animasyonlarını devre dışı bırakır.

### 94 — Dijital manifesto
- [x] Marka inancı, misyon ve vizyon ayrı bölümlerde anlatılır.
- [x] Yaratıcılık, güven, yenilik, sadelik ve sürdürülebilirlik değerlerinin tamamı açıklanır.
- [x] Editoryal sayfa hiyerarşisi, okunabilirlik ve mobil yerleşim korunur.
- [x] İletişime yönlendiren net bir sonraki adım bulunur.

### 95 — Marka hikâyesi ve zaman çizelgesi
- [x] Marka kuruluş fikri ve ürün yönü anlaşılır kilometre taşlarıyla anlatılır.
- [x] SahaLink, RENEK ve Kızıl Intelligence'ın ürün yolculuğundaki yeri doğru ayrıştırılır.
- [x] Doğrulanmamış takvim tarihi, müşteri veya tamamlanmış başarı iddiası eklenmez.
- [x] Gelecek hedefi, gerçekleşmiş kilometre taşlarından görsel/metinsel olarak ayrılır.
- [x] Zaman çizelgesi mobilde okunabilir ve semantik bir bölge olarak sunulur.

### 96 — Özgün teknoloji arka planları
- [x] SVG/CSS tabanlı birden fazla özgün atmosfer varyantı bulunur.
- [x] Atmosferler teknoloji/marka deneyimlerinde tutarlı biçimde kullanılır.
- [x] Dekoratif grafikler ekran okuyucudan gizlenir.
- [x] Küçük ekranlarda taşma ve gereksiz büyük görsel yükü oluşturmaz.
- [x] OS ve site hareket azaltma tercihleri animasyonları sınırlar.

### 97 — Ürünlere özel görsel kimlikler
- [x] SahaLink, RENEK ve Kızıl Intelligence için ayrı renk paletleri bulunur.
- [x] Her ürün için ayrı tipografik karakter ve görsel motif tanımlanır.
- [x] Her ürünün kullanım amacı ve ürün anlatımı birbirine karıştırılmaz.
- [x] RENEK açık biçimde kızıl.dev alt markası olarak gösterilir.
- [x] SahaLink Intelligence yalnızca SahaLink bağlamında kullanılır; Kızıl Intelligence genel amaçlı asistan olarak ayrıştırılır.

### 98 — Dinamik marka sloganları
- [x] Ana sayfada birden fazla marka sloganı dönüşümlü gösterilir.
- [x] Sloganlar ana marka vaadiyle tutarlı ve okunabilir kalır.
- [x] Hareket azaltma tercihinde yazı animasyonu durur ve tam bir slogan gösterilir.
- [x] Site içi hareket tercihi değiştiğinde slogan davranışı da güncellenir.

### 99 — Özel mikro etkileşim kütüphanesi
- [x] Tekrar kullanılabilir yüzey/kart etkileşimi bulunur.
- [x] Tekrar kullanılabilir aksiyon/link etkileşimi bulunur.
- [x] Hover, focus-visible ve active durumları tanımlıdır.
- [x] Etkileşimler gerçek kullanıcı girdisine bağlıdır; dekoratif efekt işlevi engellemez.
- [x] Hareket azaltma tercihinde geçiş ve transform efektleri devre dışı kalır.
- [x] Bileşenler yalnızca tanımlı kalmaz, gerçek arayüz örneklerinde kullanılır.

### 100 — Gelişmiş animasyonlu site kapanışı
- [x] Footer, ana CTA ve marka imzasını güçlü bir kapanış düzeninde sunar.
- [x] Orbit/ışık animasyonları görsel hiyerarşiyi destekler.
- [x] Navigasyon, yasal bağlantılar ve iletişim yolları korunur.
- [x] Hareket azaltma tercihinde footer animasyonları durur.
- [x] Dar ekranlarda footer bağlantıları ve kontrol alanı çakışmaz.

### 101 — Ürün ekosistemi haritası
- [x] kızıl.dev ana stüdyo/marka düğümü olarak gösterilir.
- [x] SahaLink, RENEK ve Kızıl Intelligence ayrı ürün düğümleri olarak sunulur.
- [x] Seçilen ürünün rolü, anlatımı ve kimliği güncellenir.
- [x] RENEK'in alt marka ilişkisi açıkça belirtilir.
- [x] Ürünlerin birbirine ait olmayan özellikleri karıştırılmaz.

### 102 — Design System Explorer
- [x] Kızıl.dev, SahaLink, RENEK ve Kızıl Intelligence renk sistemleri incelenebilir.
- [x] Tipografi ölçeği ve hiyerarşi örneklenir.
- [x] Temel arayüz bileşenleri ve aksiyon örnekleri gösterilir.
- [x] Boşluk/spacing ölçeği görünürdür.
- [x] Default, selected, disabled ve success gibi durum örnekleri gösterilir.
- [x] HEX renk kodu kopyalama etkileşimi çalışır ve geri bildirim verir.
- [x] Mikro etkileşim bileşenleri gerçek örneklerde kullanılır.

### 103 — Hareket ve görünüm tercihleri
- [x] İşletim sisteminin reduced-motion tercihi ilk açılışta önceliklidir.
- [x] Sistem hareket azaltmayı zorunlu tutuyorsa site tercihi bunu geçersiz kılamaz.
- [x] Sistem tercihi engellemiyorsa kullanıcı hareket azaltmayı açıp kapatabilir.
- [x] Kullanıcı tercihi yerel olarak saklanır ve sonraki ziyarette uygulanır.
- [x] İşletim sistemi tercihi oturum sırasında değişirse arayüz güncellenir.
- [x] CSS animasyonları, footer efektleri ve dinamik slogan davranışı aynı tercihe uyar.

### 104 — Keşif odaklı klavye etkileşimleri
- [x] / hızlı aramayı açar.
- [x] Ctrl+K ve ⌘+K aynı komut menüsünü açar.
- [x] ? klavye kısayol yardımını açar.
- [x] Escape açık iletişim penceresini kapatır.
- [x] Modal/komut menüsünde odak yönetimi ve odak tuzağı bulunur.
- [x] Kısayollar yazı yazılan input/textarea gibi alanlarda beklenmedik biçimde tetiklenmez.
- [x] Yeni kısayollar mevcut gezinme ve uygulama kısayollarıyla çakışmaz.

### 105 — Faz 9 deneyim kabul paketi
- [x] Yedi yeni public rota doğrudan açılışta çalışır; özgün title, description ve canonical üretir.
- [x] 320, 390, 768, 1024 ve 1440 px genişliklerde yatay taşma ve sayfa hatası kontrol edilir.
- [x] Ana landmark, H1 hiyerarşisi ve etkileşimli kontrollerin erişilebilir adları kontrol edilir.
- [x] Klavye etkileşimleri, Escape ve odak yönetimi tarayıcı testleriyle doğrulanır.
- [x] OS/site reduced-motion davranışı ve tercih kalıcılığı test edilir.
- [x] JavaScript/CSS aktarım bütçesi ve production bundle sınırları kontrol edilir.
- [x] Lint, birim testleri, kalite kontrolleri, production build ve E2E CI başarılı olur.
- [ ] Cloudflare Pages preview ve güvenlik başlıkları doğrulanır.
- [x] Kullanıcı, Faz 9 kapsamındaki tüm sayfaları gerçek cihazında kontrol ettiğini ve sorun görmediğini teyit etti; mobil kabulü geçti.


## Son doğrulama kaydı · 2026-12-24

- [x] PR #29 head commit'i `012d613f642ddeb453e7b878adc41bc9b34ca430` için CI run `51651488954` başarılı.
- [x] Lint, güvenlik/dependency kontrolleri, CSS/duplicate audit, birim testleri, quality check ve production build başarılı.
- [x] Playwright E2E paketi: 50 test geçti.
- [x] Bundle: 202.05 KB gzip JavaScript, 68.49 KB gzip CSS, 95.50 KB gzip ana JavaScript; bütçeler geçti.
- [ ] Cloudflare Pages preview güvenlik başlığı kontrolü tamamlanmadı. CI kontrolü Faz 8 preview adresine yönlenip Cloudflare Access'e takıldığı için doğrulama atlandı.
- [x] Kullanıcı tüm Faz 9 sayfalarını gerçek cihazında daha önce kontrol ettiğini ve sorun görmediğini bildirdi; mobil kabulü geçti. Footer mevcut hâliyle korunacak.
- [ ] Görev 105 yalnızca Cloudflare Access nedeniyle bağımsız preview güvenlik başlığı doğrulaması beklediği için açık kalacak.

- [x] CI tekrar çalışması `51651488954` son kod/yapılandırma commit'inde başarılı; 50/50 Playwright E2E testi geçti.
- [ ] Cloudflare Access yönlendirmesi nedeniyle preview güvenlik başlıkları dışarıdan doğrulanamadı; başarılı workflow sonucu bu kontrolün geçtiği anlamına gelmiyor.

- [x] Kullanıcı mobil kabulü: tüm Faz 9 sayfaları daha önce gerçek cihazda kontrol edildi; kullanıcı sorun bildirmedi.
- [x] Footer değişikliği istenmedi; mevcut tasarım korunacak.
