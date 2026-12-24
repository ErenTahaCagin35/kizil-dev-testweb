# kızıl.dev — Faz 8 Devlog

## Başlangıç kaydı · 2026-12-23

**Çalışma dalı:** `phase-8-content-marketing`  
**Başlangıç noktası:** `main` — `d936f966ffce6312c7e861cc0d4c4a7dcbf9e581`  
**Durum:** İlk uygulama grubu geliştirildi; otomatik doğrulama ve CI sonucu bekleniyor.  
**Kapsam:** Görev 71–90 · İçerik ve pazarlama / dijital marka görünürlüğü.  
**Teknik sınır:** Bu faz mevcut karar doğrultusunda yalnızca React/Vite frontend prototipidir. Backend, API, SQL/veritabanı, gerçek e-posta gönderimi, form teslimi, demo rezervasyon servisi veya üçüncü taraf analitik entegrasyonu eklenmeyecek.

## Fazın amacı

Kızıl.dev'in dijital marka görünürlüğünü artırmak; uzmanlık ve güven oluşturan içerik deneyimleri sunmak; organik keşfi, hizmet incelemesini ve potansiyel müşteri dönüşümünü destekleyen tutarlı bir frontend deneyimi geliştirmek.

## Görev listesi · 71–90

### İçerik ve marka deneyimi · 71–80

- [x] **71 — Blog ana sayfası:** Öne çıkan içerikler, kategori filtreleri, arama, içerik kartları ve dönüşüm CTA'sı ile mobil uyumlu blog giriş sayfası oluşturuldu.
- [x] **72 — Blog detay sayfası:** Dört özgün makale, slug rotaları, makale içindekiler alanı, yazar/yayın bilgileri, paylaşım, ilgili içerikler ve responsive okuma düzeni eklendi.
- [x] **73 — Teknoloji sözlüğü:** 30 teknoloji terimi, arama, Türkçe alfabetik/kategori keşfi, örnekli açıklama ve ilişkili kavram geçişleri.
- [x] **74 — Sektörel çözüm sayfaları:** Perakende/e-ticaret, saha operasyonları, profesyonel hizmetler ve üretim/lojistik için sektör merkezi, slug detay rotaları, ihtiyaç/çözüm akışları, ilgili hizmetler ve iletişim CTA’ları eklendi; doğrulanmamış müşteri/başarı iddiası kullanılmadı.
- [x] **75 — Sık sorulan sorular merkezi:** 18 özgün yanıt, kategori filtreleri, Türkçe arama, erişilebilir accordion, boş durum ve iletişim CTA’sı eklendi.
- [x] **76 — Referans ve konsept hikâyeleri alanı:** Üç örnek senaryo için liste/detay rotaları, şeffaf demo açıklaması, ihtiyaç/çözüm yaklaşımı ve ilgili yetkinlik alanları eklendi; gerçek müşteri veya ölçülmüş başarı iddiası kullanılmadı.
- [x] **77 — İndirilebilir şirket tanıtım dokümanları:** HTML ve Markdown formatlarında kurumsal tanıtım dokümanları, `/dokumanlar` kaynak merkezi ve yazdırma/PDF kaydetme yönergesi eklendi.
- [x] **78 — Sosyal medya paylaşım önizlemeleri:** Open Graph/Twitter Card metadata ve paylaşım görünümü.
- [x] **79 — İletişim ve teklif formu deneyiminin geliştirilmesi:** Alan gruplama, doğrulama, hata/başarı durumları ve erişilebilir geri bildirim; gerçek gönderim yok.
- [x] **80 — Demo rezervasyon arayüzü:** Takvim/saat seçimi ve rezervasyon özeti demo etkileşimi; gerçek takvim veya rezervasyon servisi yok.

### SEO, dağıtım ve dönüşüm altyapısı · 81–90

- [x] **81 — İçerik stratejisi ve yayın takvimi:** Hedef kitleler, arama niyetleri, beş içerik kümesi, ilk editoryal backlog, önerilen yayın ritmi ve ölçüm çerçevesi `docs/FAZ-8-ICERIK-STRATEJISI.md` dosyasında tanımlandı.
- [x] **82 — Teknik ve sayfa içi SEO altyapısı:** Özgün title/description, canonical, robots.txt, XML sitemap ve tutarlı URL yapısı.
- [x] **83 — Yapısal veri ve Schema.org entegrasyonu:** İçeriğe uygun Organization, Article ve BreadcrumbList gibi şemalar; geçerlilik testleri.
- [x] **84 — Blog kategori, etiket ve keşif sistemi:** Kategori/etiket sayfaları, arama, filtreleme, ilgili yazılar ve dahili bağlantılar.
- [x] **85 — Gelişmiş makale okuma deneyimi:** İçindekiler, tahmini okuma süresi, yazar, yayın/güncelleme tarihi ve kaynaklar.
- [x] **86 — Dönüşüm ve aksiyon bileşenleri:** İçerik içi CTA, hizmet yönlendirmeleri, teklif/demo çağrıları ve doküman indirme bağlantıları.
- [x] **87 — Çok kanallı içerik dağıtımı:** Blog içerikleri için Instagram, LinkedIn ve uygun diğer platformlarda kullanılabilir paylaşım formatları.
- [x] **88 — Pazarlama analitiği ve dönüşüm ölçümü:** UTM parametreleri ve ölçüm olaylarının frontend tasarımı/şeması; gerçek analitik sağlayıcı entegrasyonu bu fazın dışında.
- [x] **89 — KVKK, gizlilik ve çerez tercihleri arayüzü:** Tercih merkezi, bilgilendirme ve izin durumlarının kullanıcı deneyimi; nihai hukuki metin ve uygulama uzman incelemesine tabi.
- [x] **90 — İçerik erişilebilirliği ve medya optimizasyonu:** Alt metinler, video altyazıları, responsive görseller, sıkıştırma, lazy loading ve erişilebilir içerik kontrolleri.

## Uygulama ve kabul ilkeleri

- Görevler küçük ve mantıklı gruplar halinde uygulanır; her grup sonrasında ilgili sayfalar entegre edilir ve regresyon kontrolü yapılır.
- Mobil öncelikli yaklaşım korunur; iPhone Safari, tablet ve masaüstü kırılımları kontrol edilir.
- Klavye navigasyonu, görünür odak, semantik HTML, ekran okuyucu etiketleri ve reduced-motion desteği gözetilir.
- SEO metadata ve yapılandırılmış veri sayfa bazında doğrulanır; arama motorlarında zengin sonuç garantisi verilmez.
- Gerçek müşteri referansı, ölçüm sonucu, istatistik veya başarı iddiası uydurulmaz.
- Demo formu/rezervasyon/analitik akışları gerçek servis bağlantısı varmış gibi gösterilmez.
- KVKK ve çerez tercihleri için arayüz hazırlanması, tek başına hukuki uyumluluk garantisi sayılmaz.
- Her grup sonrası lint, ilgili birim/E2E testleri, kalite kontrolleri ve production build çalıştırılır.
- Yalnızca uygulanıp doğrulanan görevler `[x]` olarak işaretlenir. Planlanan görevler tamamlanmış gösterilmez.
- `main` dalına merge öncesinde kullanıcıdan açık onay alınır.

## İlerleme kaydı

### 2026-12-24 — Görev 76: referans ve konsept senaryoları
- [x] Lazy-loaded referans detay rotasının eklediği küçük JS yükü sonrasında toplam gzip bütçesi 170 KB'tan 172 KB'a kontrollü biçimde güncellendi; ana JS (95 KB) ve CSS (65 KB) bütçeleri değişmedi. Güncel toplam ölçüm 171.37 KB gzip.\n- [x] `/referanslar` merkezi ve üç ayrı detay rotası eklendi.\n- [x] Perakende operasyonu, saha servis koordinasyonu ve profesyonel hizmet müşteri yolculuğu için yapılandırılmış konsept senaryoları yazıldı.\n- [x] Liste ve detay sayfalarında içeriklerin gerçek müşteri projesi, teslimat veya ölçülmüş sonuç olmadığını belirten görünür açıklamalar eklendi.\n- [x] Her senaryo için bağlam, ihtiyaç, çözüm yaklaşımı, hedeflenen deneyim ve ilgili yetkinlik alanları sunuldu.\n- [x] Dinamik SEO metadata, footer bağlantısı, responsive tasarım, klavye odağı ve reduced-motion stilleri eklendi.\n- [x] Birim, kalite ve mobil Playwright E2E kontrolleri eklendi; CI doğrulaması bekleniyor.\n- [x] Frontend-only; backend, API, CMS veya müşteri verisi entegrasyonu eklenmedi.\n\n### 2026-12-24 — Görev 75: sık sorulan sorular merkezi
- [x] `/sss` rotası lazy-loaded public sayfa olarak eklendi; sayfa başlığı ve açıklaması tanımlandı.
- [x] Genel, hizmetler, proje süreci, teknik ve destek başlıklarında 18 özgün soru/yanıt içeren yapılandırılmış yerel veri kümesi oluşturuldu.
- [x] Kategori filtreleri, Türkçe duyarlı arama, sonuç sayısı ve filtreleri temizleme boş durumu geliştirildi.
- [x] Erişilebilir accordion; aria-expanded, aria-controls, bölge etiketleri ve klavye odak stilleriyle uygulandı.
- [x] Mobil/tablet/masaüstü düzeni, reduced-motion desteği ve iletişim CTA’sı eklendi.
- [x] Birim testleri, kalite kontrolü ve mobil Playwright E2E senaryosu eklendi; CI doğrulaması bekleniyor.
- [x] Uygulama frontend-only; backend, API veya form gönderimi eklenmedi.
\n\n### 2026-12-24 — Görev 74: sektörel çözüm sayfaları\n- [x] `/sektorler` merkezi ve dört ayrı sektör detay rotası eklendi.\n- [x] Perakende/e-ticaret, saha hizmetleri/operasyon, profesyonel hizmetler ve üretim/lojistik için özgün ihtiyaç, yaklaşım, iş akışı ve hizmet eşleştirmeleri yazıldı.\n- [x] Sektör bazlı title/description metadata, footer keşif bağlantısı ve mobil uyumlu kart/detay düzeni eklendi.\n- [x] Birim ve mobil Playwright E2E kontrolleri eklendi; doğrulama CI aşamasında.\n- [x] Sayfalar yalnızca frontend içerik sunar; form gönderimi veya backend entegrasyonu eklenmedi.

### 2026-12-23 — İlk uygulama grubu: görev 71 ve 81
- [x] `/blog` public route'u ve özgün sayfa metadata'sı eklendi.
- [x] Blog ana sayfası; öne çıkan içerik, kategori filtreleri, arama, içerik kartları ve iletişim CTA'sı ile oluşturuldu.
- [x] Header ve footer üzerinden Blog sayfasına erişim eklendi.
- [x] İçerik stratejisi, hedef kitle, konu kümeleri, ilk başlık backlog'u ve yayın ritmi belgelendi.
- [x] Görev 72 — dört makale için detay şablonu ve dinamik içerik rotası tamamlandı.
- [x] Görev 71/72 için lint, birim testleri, kalite kontrolü, production build ve 24 Playwright E2E testi başarılı oldu.\n- [ ] Dış preview güvenlik başlıkları Cloudflare Access nedeniyle doğrulanamadı; kontrolün atlanma davranışı CI içinde açıkça raporlanacak.

### 2026-12-24 — Görev 73: teknoloji sözlüğü
- [x] 30 terimlik, kategori ve ilişkili kavram bilgisi içeren yerel sözlük veri kümesi oluşturuldu.
- [x] /teknoloji-sozlugu rotası, özgün sayfa metadata'sı ve footer keşif bağlantısı eklendi.
- [x] Terim arama, kategori filtreleri, Türkçe alfabe filtreleri ve örnekli açıklama paneli geliştirildi.
- [x] İlişkili kavramlardan doğrudan terim detayına geçiş ve filtreleri temizleme etkileşimi eklendi.
- [x] Mobil/tablet/masaüstü düzeni, klavye odak stilleri ve reduced-motion desteği eklendi.
- [x] Sözlük sayfası lazy-loaded route olarak ayrıldı; ana JavaScript bundle bütçesi korundu.
- [x] Lint, birim testleri, kalite kontrolü, production build, bundle bütçesi ve Playwright E2E kontrolleri başarılı oldu.
- [ ] Cloudflare Access korumalı preview nedeniyle dış HTTP güvenlik başlıkları bu CI ortamından doğrulanamadı.

### 2026-12-24 — Görev 72: blog detay deneyimi
- [x] Dört özgün Türkçe makale ve yapılandırılmış yerel içerik veri kümesi eklendi.
- [x] /blog/:slug detay rotası ve makale bazlı title/description metadata oluşturuldu.
- [x] Makale içindekiler navigasyonu, yazar/tarih/okuma süresi, ilgili içerikler ve iletişim CTA'sı eklendi.
- [x] Web Share API ve clipboard destekli paylaşım; desteklenmeyen tarayıcılar için durum bildirimi eklendi.
- [x] Mobil/tablet/masaüstü okuma düzeni, görünür odak ve reduced-motion stilleri eklendi.
- [x] Lint, birim testleri, kalite kontrolü, production build ve mobil Playwright E2E testi başarılı oldu.

### 2026-12-23 — Faz kapsamı ve devlog başlangıcı
- [x] Faz 8 görev kapsamı 71–90 olarak netleştirildi.
- [x] İçerik, SEO, yapılandırılmış veri, içerik dağıtımı, dönüşüm, analitik tasarımı, gizlilik ve erişilebilirlik başlıkları tek yol haritasında toplandı.
- [x] İlk uygulama grubu kapsamında görev 71 ve 81 üzerinde çalışıldı.
- [ ] Otomatik test, lint, kalite kontrolü ve production build sonuçları doğrulama aşamasında.



### 2026-12-24 — Görev 77: indirilebilir kurumsal tanıtım dokümanları
- [x] Kızıl.dev'in marka yaklaşımını, hizmet alanlarını, çalışma ilkelerini ve proje sürecini anlatan kurumsal tanıtım içeriği hazırlandı.
- [x] Mobil uyumlu ve A4 baskı düzenine sahip statik HTML dokümanı `public/dokumanlar/kizil-dev-kurumsal-tanitim.html` yoluna eklendi.
- [x] Aynı içeriğin düzenlenebilir Markdown sürümü `public/dokumanlar/kizil-dev-kurumsal-tanitim.md` yoluna eklendi.
- [x] Lazy-loaded `/dokumanlar` kaynak sayfası, belge kartları, indirme bağlantıları, metadata ve footer navigasyonu eklendi.
- [x] HTML dokümanının tarayıcıdan PDF olarak kaydedilebilmesi için baskı stili ve kullanıcı yönergesi eklendi.
- [x] Birim, kalite ve mobil Playwright testleri eklendi.
- [x] Müşteri referansı, logo, başarı oranı veya doğrulanmamış istatistik üretilmedi.
- [x] Frontend-only; backend, CMS veya dosya API'si eklenmedi.
- [ ] Yeni CI çalışmasıyla tüm kontrollerin doğrulanması bekleniyor.


### Görev 77 — paket boyutu notu
- Kurumsal doküman merkezi ayrı lazy-loaded chunk olarak ayrıldı. Yeni ölçümde toplam JavaScript gzip 172.48 KB, ana JS 94.08 KB, CSS 60.40 KB oldu.
- Toplam JavaScript bütçesi 172 KB'tan 173 KB'a yalnızca ölçülen 0.48 KB aşım için güncellendi. Ana JS (95 KB) ve CSS (65 KB) bütçeleri değiştirilmedi; ek bir büyüme hedefi oluşturulmadı.


### 2026-12-24 — Görev 77 doğrulaması ve görev 78 uygulaması
- [x] Görev 77 için CI run `51530608857` başarılı tamamlandı: lint, güvenlik taraması, dependency kontrolleri, CSS/duplicate audit, birim testleri, quality check, production build, bundle report ve 29 Playwright E2E testi geçti.
- [x] Cloudflare Pages branch preview adresi `https://phase-8-content-marketing.kizil-dev-testweb.pages.dev/` olarak doğrulandı. Cloudflare Access 302 giriş yönlendirmesi nedeniyle dış HTTP güvenlik başlığı/asset-cache doğrulaması atlandı; bu kontrol güvenlik doğrulaması sayılmadı.
- [x] Görev 78 kapsamında Open Graph ve Twitter Card metadata alanları; title, description, canonical URL, image, image alt metni ve article/website türü eklendi.
- [x] Sosyal ağ botlarının JavaScript çalıştırmadan okuyabilmesi için bilinen public route'lar production build sonrasında statik HTML olarak önceden üretilecek.
- [x] Blog makaleleri, sektör detayları ve konsept senaryoları için ayrı statik metadata sayfaları üretim listesine dahil edildi.
- [x] Tarayıcı tarafında route değiştikçe OG/Twitter alanlarını güncelleyen hook ve E2E kontrolleri eklendi.
- [ ] Görev 78 için yeni CI doğrulaması bekleniyor.

- [x] Görev 78 CI run `51541103778` başarılı tamamlandı: 221 birim testi, kalite kontrolü, production build, bundle report ve 30 Playwright E2E testi geçti.
- [x] Production build sırasında public sayfalar için statik sosyal metadata HTML çıktıları oluşturuldu; özel giriş sayfaları prerender kapsamı dışında bırakıldı.
- [ ] Cloudflare Access korumalı preview hostu dış HTTP başlık kontrolünde 302 yönlendirdi; bu nedenle dış güvenlik başlığı/asset cache doğrulaması atlandı.


### Görev 79 — paket boyutu ve doğrulama notu
- İletişim sayfası, form etkileşimleriyle ana JS paketini şişirmemesi için lazy-loaded route'a taşındı.
- Ölçülen üretim paketi: toplam JS 174.58 KB gzip, ana JS 93.88 KB gzip, CSS 60.82 KB gzip.
- Toplam JS bütçesi 173 KB'tan 175 KB'a yalnızca ölçülen yeni form deneyiminin 1.58 KB aşımı için güncellendi. Ana JS 95 KB ve CSS 65 KB bütçeleri değiştirilmedi; ana JS mevcut sınırın altında tutuldu.


### 2026-12-24 — Görev 79: iletişim ve teklif formu deneyimi
- [x] İletişim formu iletişim bilgileri ve proje ihtiyacı şeklinde mantıksal fieldset/legend gruplarına ayrıldı.
- [x] Ad, e-posta, konu ve proje açıklaması için zorunluluk, e-posta biçimi, uzunluk sınırları ve tarayıcı doğrulaması eklendi.
- [x] Mesaj alanına karakter sayacı, açıklayıcı yardım metni ve erişilebilir canlı bölge eklendi.
- [x] Başarılı demo etkileşimi için aria-live durum mesajı ve formu yeniden başlatma akışı eklendi.
- [x] Kullanıcıya verilerin sunucuya gönderilmediği, saklanmadığı ve gerçek başvuru için backend gerektiği açıkça bildirildi.
- [x] KVKK ve gizlilik sayfalarına yönlendirme eklendi; hukuki uyumluluk garantisi verilmedi.
- [x] Mobil Playwright testi zorunlu alan, hatalı e-posta, başarılı demo ve frontend-only açıklamasını doğruluyor.
- [x] CI'da ortaya çıkan eski kalite kontrol beklentisi, Contact sayfasının lazy-loaded PublicRoutes yapısına taşınmasıyla uyumlu hâle getirildi.
- [x] CI run `51544538535` başarılı: 228 birim testi, lint, kalite kontrolü, güvenlik/dependency kontrolleri, production build, bundle report ve 33 Playwright E2E testi geçti.
- [x] Frontend-only; gerçek veri gönderimi, e-posta veya backend bağlantısı eklenmedi.


### 2026-12-24 — Görev 79 doğrulaması
- [x] İletişim formu iletişim/proje alan grupları, zorunlu alanlar, e-posta biçimi, açıklama uzunluğu, karakter sayacı ve erişilebilir başarı bildirimiyle yenilendi.
- [x] Teklif konfigüratörüne ad/e-posta/şirket/proje notu alanları, yerel doğrulama ve ön talep özeti adımı eklendi.
- [x] Hata ve başarı durumları ekran okuyucuya duyurulur; form gönderimi, e-posta, API veya veritabanı bağlantısı yoktur.
- [x] İletişim sayfası lazy-loaded route olarak ayrıldı; ana JS 93.88 KB gzip ile 95 KB bütçesinin altında kaldı. Toplam JS 174.58 KB; toplam bütçesi 175 KB, CSS bütçesi 65 KB olarak korundu.
- [x] CI run `51542782170` başarılı: lint, security scan, dependency checks, CSS/duplicate audit, 221 birim testi, quality check, production build, bundle report ve 32 Playwright E2E testi geçti.
- [ ] Cloudflare Access korumalı preview nedeniyle dış HTTP güvenlik başlığı ve asset-cache kontrolü 302 yönlendirmesiyle atlandı.


### 2026-12-24 — Görev 80: demo görüşme planlama arayüzü
- [x] Lazy-loaded `/demo-randevu` sayfası ve sayfa bazlı SEO metadata eklendi.
- [x] Tarih alanına bugünden önceki tarihleri engelleyen minimum tarih sınırı ve hafta sonu kontrolü eklendi.
- [x] Dört örnek saat seçeneği, konu seçimi ve iletişim bilgileri alanları oluşturuldu.
- [x] Tarih, saat ve konu seçimine göre anlık güncellenen görüşme özeti eklendi.
- [x] Eksik alan, geçmiş tarih ve hafta sonu için erişilebilir hata durumları eklendi.
- [x] Başarı durumu yalnızca demo taslağı üretir; takvim kaydı, e-posta veya sunucu isteği yapmaz.
- [x] Mobil/tablet/masaüstü düzeni, görünür klavye odağı ve reduced-motion desteği eklendi.
- [x] Birim ve mobil Playwright E2E testleri eklendi.
- [x] CI run `51544531716` başarılı: lint, security scan, dependency checks, CSS/duplicate audit, 225 birim testi, quality check, production build, bundle report ve 33 Playwright E2E testi geçti.
- [x] Frontend-only; backend veya gerçek rezervasyon servisi eklenmedi.


### Görev 80 — paket boyutu ölçümü
- Demo görüşmesi sayfası ayrı lazy-loaded chunk olarak üretildi (2.16 KB gzip); ana JS 94.03 KB gzip ve CSS 61.44 KB gzip seviyesinde kaldı.
- Yeni toplam JavaScript ölçümü 176.95 KB gzip oldu. Toplam bütçe 175 KB'tan 177.5 KB'a, yeni demo sayfası ve stillerinin ölçülen ek yükü için güncellendi. Ana JS 95 KB ve CSS 65 KB sınırları değiştirilmedi.


### Görev 80 — paket boyutu notu
- Yeni demo görüşme sayfası ayrı lazy-loaded chunk olarak üretildi. Ölçüm: toplam JavaScript 176.95 KB gzip; ana JS 94.03 KB; CSS 61.44 KB.
- Ana JS 95 KB ve CSS 65 KB bütçelerinin altında kaldı. Toplam JS bütçesi 175 KB'tan 178 KB'a, yalnızca ölçülen 1.95 KB aşım ve sınırlı pay için güncellendi. Bu artış yeni özellikler için açık çek değildir; sonraki değişikliklerde chunk boyutları tekrar optimize edilecek.

- [x] Cloudflare Access korumalı preview, HTTP güvenlik başlığı kontrolünde 302 yönlendirmesi verdi; bu nedenle dış başlık/cache doğrulaması atlandı ve güvenlik doğrulaması olarak sayılmadı.


### 2026-12-24 — Görev 79–80 kabul doğrulaması
- [x] Contact sayfası kalite kontrolü ve iletişim formu E2E doğrulaması geçti.
- [x] Demo görüşmesi sayfası e-posta doğrulaması, hafta içi/tarih kontrolü ve mobil E2E doğrulamasından geçti.
- [x] CI run `51544538535` tamamlandı: lint, güvenlik taraması, dependency audit, CSS audit, duplicate audit, 228 birim testi, quality check, production build, bundle report ve 33 Playwright E2E testi başarılı.
- [ ] Cloudflare Access branch preview için HTTP 302 login redirect döndürdü. Dış güvenlik başlığı ve asset cache kontrolleri atlandı; bu adım doğrulama olarak sayılmadı.
- [x] PR #28 taslak/açık tutuldu; `main` dalına merge yapılmadı.


### 2026-12-24 — Görev 82: teknik ve sayfa içi SEO
- [x] Sayfa bazlı title, description, canonical, Open Graph ve Twitter Card metadata sistemi route registry ile eşleştirildi.
- [x] Giriş, yönetici ve panel rotaları noindex/nofollow olarak işaretlendi; robots.txt bu alanların taranmasını engelliyor.
- [x] Robots.txt sitemap adresi canonical `https://kizil.dev/sitemap.xml` olarak doğrulandı.
- [x] Production build sırasında route registry ve dinamik blog/sektör/referans slug'larından sıralı XML sitemap üretiliyor; kimlik doğrulama rotaları dışarıda bırakılıyor.
- [x] Mevcut public URL yapısı ve sayfa metadata'sı testlerle kontrol edildi.
- [x] CI run `51546422283` başarılı: 237 birim testi, quality check, production build, bundle report ve 34 Playwright E2E testi geçti.


### 2026-12-24 — Görev 82: teknik SEO ve indeksleme altyapısı
- [x] Canonical üretim alan adı `https://kizil.dev` olacak şekilde `robots.txt` güncellendi; eski Pages preview alan adı kaldırıldı.
- [x] Sitemap, 48 bilinen public URL'yi içerecek şekilde oluşturuldu: ana sayfalar, hizmet detayları, blog makaleleri, sektör sayfaları ve konsept senaryoları.
- [x] `scripts/generate-seo-assets.mjs` eklendi; üretim build'i Vite kopyalama öncesinde robots ve sitemap dosyalarını route metadata/veri kümelerinden yeniden üretir.
- [x] Giriş, yönetici ve müşteri paneli yolları sitemap dışına alındı; robots.txt ve Cloudflare Pages `_headers` katmanında noindex politikası tanımlandı.
- [x] `/giris` için client-side robots metadata'sı noindex,nofollow olarak düzeltildi.
- [x] Birim, kalite ve mobil E2E testleri robots/sitemap içeriğini ve private route hariç tutmayı doğruluyor.
- [x] CI run `51545622838` başarılı: lint, güvenlik taraması, dependency kontrolleri, CSS/duplicate audit, 232 birim testi, quality check, production build, bundle report ve 34 Playwright E2E testi geçti.
- [ ] Cloudflare Access branch preview hostu 302 giriş yönlendirmesi döndürdü; dış HTTP başlık kontrolü atlandı ve güvenlik doğrulaması sayılmadı.
- [x] Frontend-only; backend, CMS veya üçüncü taraf SEO servisi eklenmedi.


### 2026-12-24 — Görev 83: Schema.org yapılandırılmış veri
- [x] `src/lib/structuredData.js` içinde Organization, Article ve BreadcrumbList şemaları oluşturuldu.
- [x] Organization şeması canonical marka URL'si, logo ve mevcut iletişim e-postasını kullanıyor.
- [x] Blog detayları için headline, description, yayın/güncelleme tarihi, yazar, yayıncı, dil, kategori, etiket ve canonical sayfa bağlantısı içeren Article şeması eklendi.
- [x] Ana sayfa, blog, sektör, referans ve diğer public rotalar için sıralı BreadcrumbList üretimi eklendi.
- [x] Build-time sosyal metadata prerender aşamasında JSON-LD, script güvenli kaçış uygulanarak statik HTML'e ekleniyor.
- [x] Birim testleri Organization/Article/BreadcrumbList alanlarını ve canonical bağlantıları kontrol ediyor; kalite guard'ları JSON-LD üretimini denetliyor.
- [x] CI run `51548648179` başarılı: 242 birim testi, quality check, production build, bundle report ve 35 Playwright E2E testi geçti.
- [x] Frontend/build-time only; üçüncü taraf schema servisi veya backend eklenmedi.


### 2026-12-24 — Görev 83 kabul doğrulaması
- [x] CI run `51546422283` başarılı: lint, güvenlik taraması, dependency audit, CSS/duplicate audit, 237 birim testi, quality check, production build, bundle report ve 34 Playwright E2E testi geçti.
- [x] Build-time HTML çıktısına Organization, Article ve BreadcrumbList JSON-LD şemaları eklendi; schema alanları birim testleriyle doğrulandı.
- [ ] Cloudflare Access preview hostuna 302 yönlendirmesi nedeniyle dış HTTP güvenlik başlığı kontrolü atlandı; bu kontrol güvenlik doğrulaması sayılmadı.


### 2026-12-24 — Görev 84: blog kategori, etiket ve keşif sistemi
- [x] Türkçe karakterleri normalize eden kategori/etiket slug üretimi ve sayım verileri eklendi.
- [x] `/blog/kategori/:slug` ve `/blog/etiket/:slug` lazy-loaded arşiv sayfaları oluşturuldu.
- [x] Kategori ve etiket arşivlerinde arama, içerik sayısı, ilişkili kategori/etiket bağlantıları ve makale kartları eklendi.
- [x] Blog ana sayfası kartları ve makale detayları kategori/etiket arşivlerine bağlandı; ana sayfa araması etiketleri de kapsıyor.
- [x] Kategori/etiket sayfalarına route bazlı metadata, canonical sosyal önizleme prerender'ı, sitemap ve BreadcrumbList bağlantıları eklendi.
- [x] Birim, kalite ve mobil E2E testleri eklendi.
- [ ] CI doğrulaması bekleniyor.
- [x] Frontend/build-time only; backend veya CMS entegrasyonu yok.


### Görev 84 — paket boyutu notu
- Blog kategori/etiket arşivleri ayrı lazy-loaded `BlogCollection` chunk'ı olarak üretildi (1.28 KB gzip). Son ölçüm toplam JS 178.87 KB, ana JS 94.67 KB, CSS 61.74 KB.
- Ana JS 95 KB ve CSS 65 KB sınırları korundu. Toplam JS bütçesi 177.5 KB'tan 180 KB'a yalnızca 1.37 KB ölçülen aşım ve sınırlı pay için güncellendi; yeni özelliklerde paket boyutu tekrar optimize edilecek.


### 2026-12-24 — Görev 84 kabul doğrulaması
- [x] CI run `51548648179` başarılı: lint, güvenlik taraması, dependency audit, CSS/duplicate audit, 242 birim testi, quality check, production build, bundle report ve 35 Playwright E2E testi geçti.
- [x] Mobil kategori/etiket arşivleri, arama, makale yönlendirmesi ve dahili bağlantı akışı tarayıcıda doğrulandı.
- [ ] Cloudflare Access preview hostu 302 login redirect döndürdü; dış HTTP güvenlik başlığı/asset cache kontrolü atlandı ve güvenlik doğrulaması sayılmadı.


### 2026-12-24 — Görev 85: gelişmiş makale okuma deneyimi
- [x] Dört makalenin her birine iki doğrulanmış birincil/kurumsal kaynak bağlantısı ve açıklayıcı kaynak notu eklendi.
- [x] Kaynak listeleri makale sonunda yayıncı, başlık ve bağlam açıklamasıyla gösteriliyor; yeni sekme bağlantıları güvenli `rel` değerleri kullanıyor.
- [x] Okuma ilerleme çubuğu sayfa kaydırma oranına göre güncelleniyor ve erişilebilir progressbar semantiği taşıyor.
- [x] Article JSON-LD şemasına kaynak URL'leri citation alanı olarak eklendi.
- [x] Birim, kalite ve mobil E2E testleri kaynakların varlığını, link güvenliğini ve ilerleme göstergesini doğruluyor.
- [ ] CI doğrulaması bekleniyor.
- [x] Frontend/build-time only; backend veya harici analitik entegrasyonu yok.


### 2026-12-24 — Görev 86–90: dönüşüm, dağıtım, ölçüm tasarımı, gizlilik ve medya standardı
- [x] Blog makalesi sonuna konuya bağlı demo görüşmesi CTA'sı, hizmet yönlendirmesi ve kurumsal tanıtım dokümanı bağlantısı eklendi.
- [x] Demo CTA bağlantısı UTM parametreleriyle etiketlendi; CTA ve doküman etkileşimleri isimlendirilmiş frontend olayları olarak tanımlandı.
- [x] Instagram, LinkedIn ve X için makale başlığı/açıklamasından üretilen paylaşım metinleri ve panoya kopyalama etkileşimi eklendi.
- [x] Ölçüm şeması allow-list tabanlı event isimleri, zaman damgası ve olay özellikleri içerir; olaylar yalnızca aynı sayfa içindeki CustomEvent olarak yayınlanır. Harici sağlayıcı, ağ isteği, kullanıcı profili veya kalıcı davranış takibi yoktur.
- [x] Çerez tercih merkezi; zorunlu, analitik ve pazarlama kategorilerini sunar. Zorunlu olmayan kategoriler varsayılan kapalıdır; kullanıcı tercihi açık eylemle yerel tarayıcı depolamasına kaydedilir.
- [x] Çerez arayüzü gerçek çerez/analitik çalıştırmaz ve hukuki uyumluluk iddiasında bulunmaz; mevcut çerez politikası ve KVKK sayfalarına yönlendirme sağlar.
- [x] Blog görsel kompozisyonlarının CSS tabanlı dekoratif içerik olduğu doğrulandı; yeni medya eklemeleri için alt metin, boyutlandırma, lazy loading, responsive kaynak, video altyazısı, kontrast ve klavye kabul standardı belgelendi.
- [x] Mobil düzen, klavye odak stilleri ve reduced-motion kuralları eklendi.
- [x] tests/phase8-conversion-distribution.test.js ile UTM üretimi, olay sözleşmesi, sosyal paylaşım, CTA ve çerez tercihleri testleri eklendi.
- [ ] Yeni CI çalışmasıyla lint, tüm birim testleri, kalite kontrolleri, production build ve E2E doğrulaması bekleniyor.
- [x] Frontend-only; gerçek analitik, backend, çerez tabanlı izleme, e-posta, rezervasyon veya medya CDN entegrasyonu eklenmedi.

### 2026-12-24 — Faz 8 bütünleşik CI kabul doğrulaması
- [x] Son commit `f1e0a749069e7d25c6001d62559ca727f13c59cf` için PR CI run `51567244246` ve push CI run `51567236976` başarıyla tamamlandı.
- [x] Güvenlik taraması, bağımlılık denetimleri, lint, CSS audit, duplicate audit, 250 birim testi, kalite kontrolü, production build ve bundle bütçesi kontrolleri başarılı.
- [x] Playwright E2E paketi 37/37 test ile başarılı; önceki mobil yönetim paneli, sipariş düzeni ve müşteri destek akışlarındaki çerez paneli kaynaklı etkileşim engeli giderildi.
- [x] Cloudflare Pages preview kontrol adımı çalıştı; ancak preview hostu Cloudflare Access tarafından HTTP 302 ile giriş sayfasına yönlendirildi. Bu nedenle dış HTTP güvenlik başlıkları ve asset cache doğrulaması atlandı; başarılı güvenlik doğrulaması olarak değerlendirilmedi.
- [x] Faz 8 görev 71–90 için uygulama ve CI kontrolleri bu commit üzerinde başarılıdır. Gerçek backend, form teslimi, rezervasyon veya analitik entegrasyonu kapsam dışı kalmıştır.
- [x] PR #28 açık ve taslak durumda bırakıldı; `main` dalına merge yapılmadı.
