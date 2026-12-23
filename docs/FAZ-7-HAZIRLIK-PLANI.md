# kızıl.dev — Faz 7: Altyapı ve Arayüz Geliştirmeleri

## İki aşamalı uygulama planı · Önce 7A, ardından 7B

**Durum:** Faz 7A kod, CI, otomatik test ve Cloudflare Pages branch preview kontrolleri tamamlandı. Kullanıcı kararıyla production alan adı ve fiziksel cihaz/VoiceOver kabul testleri Faz 7'nin son yayın öncesi kontrol kapısına ertelendi. Faz 7B arayüz geliştirmeleri `phase-7b-ui-interactions` dalında başladı; canlı testlerin ertelenmesi 7B çalışmalarını engellemiyor.  
**Ön koşul:** Faz 6 arayüz modülleri tamamlandı; tam kapsamlı manuel E2E doğrulaması ayrıca sürdürülmeli.  
**Amaç:** Önce mevcut projenin altyapı, güvenlik, kalite ve sürdürülebilirlik eksiklerini gidermek (7A); ardından arayüz ve etkileşim geliştirmelerini uygulamak (7B).

> **Kesin kapsam kararı:** Faz 7 tamamen frontend kapsamındadır. Backend, API, SQL/veritabanı, sunucu, gerçek kimlik doğrulama, sunucu tarafı yetkilendirme veya harici servis entegrasyonu bu fazda yapılmayacaktır.


---

# Faz 7A — Altyapı, Güvenlik ve Kod Kalitesi

**Öncelik:** İlk uygulanacak aşama. 7A tamamlanıp tüm kontrolleri geçmeden 7B çalışmalarına başlanmaz.  
**Amaç:** Mevcut frontend projesini daha güvenilir, test edilebilir, güvenli varsayılanlara sahip, bakımı kolay ve tekrarlanabilir biçimde derlenebilir hale getirmek. Bu aşama yeni ürün arayüzü özellikleri eklemek yerine mevcut altyapıyı düzeltir ve güçlendirir.

## 7A.1 — Paket yönetimi ve tekrarlanabilir derleme
- [x] Projedeki bağımlılıkları ve sürüm uyumlarını Knip ile inceleme; kullanılmayan bağımlılık raporlanmadı.
- [x] Eksik `package-lock.json` dosyasını üretip depoya ekleme; kurulumun `npm ci` ile tekrarlanabilir olmasını sağlama.
- [x] CI iş akışında `npm install` yerine `npm ci` kullanma.
- [x] Node.js 20 deprecation uyarısını gidermek için CI çalışma zamanını desteklenen güncel LTS sürümüne (tercihen Node 22 veya 24; proje/paket uyumluluğunu doğrulayarak) taşıma.
- [x] `punycode` ve diğer deprecation uyarılarının kaynağını belirleme; güvenli ve uyumluysa bağımlılık güncellemesiyle giderme, değilse gerekçesiyle kaydetme.
- [x] Kurulum (`npm ci`), Vite geliştirme sunucusu smoke testi, preview/E2E ve production build komutlarını CI'da doğrulama.

## 7A.2 — Otomatik test ve kalite altyapısı
- [x] Mevcut `quality:check` statik kontrolünü koruma; kapsamını gerçek risklere göre gözden geçirme.
- [~] Node.js birim testleri (güvenli storage adaptörü + route metadata) ve Playwright form/portal akışları eklendi: 9 birim + 9 E2E. Ayrı React component/state test kapsamı henüz tamamlanmadı.
- [x] Tarayıcı tabanlı E2E/smoke test altyapısı ekleme; temel yönlendirme, ana kullanıcı akışları, hata ekranları ve mobil viewport davranışlarını doğrulama.
- [x] Projeye uygun lint ve statik analiz komutlarını ekleme; gerçek bir TypeScript geçişi planlanmıyorsa sırf komut olsun diye typecheck eklememe.
- [x] `package.json` içine anlaşılır `test`, `test:e2e`, `lint` ve gerekiyorsa `typecheck` scriptlerini tanımlama.
- [x] GitHub Actions içinde kurulum, audit, lint, birim/bileşen testleri, E2E/smoke (CI ortamının elverdiği kapsamda), kalite kontrolü ve production build adımlarını sıralama.
- [x] Testlerin başarısız olduğu durumda CI'ın başarılı görünmesini engelleme; raporları okunabilir tutma.

## 7A.3 — Güvenlik başlıkları ve frontend güvenlik incelemesi
- [x] `public/_headers` ve statik hosting ayarlarını gözden geçirerek mevcut `X-Content-Type-Options: nosniff` ve cache davranışını koruma.
- [x] Uygulamanın gerçek asset/font/script gereksinimlerini inceleyerek uyumlu bir Content-Security-Policy (CSP) hazırlama; doğrulamadan kısıtlayıcı politika yayımlayıp uygulamayı bozma.
- [x] Uygun `Referrer-Policy`, `Permissions-Policy` ve `frame-ancestors`/çerçeveleme koruması ekleme.
- [~] Cloudflare Pages branch preview HTTP yanıtında CSP, Referrer-Policy, Permissions-Policy, X-Frame-Options, nosniff ve HTML/asset cache başlıkları doğrulandı. Production ana alan adı, main'e merge sonrası ayrıca doğrulanacak.
- [x] Bağımlılık audit'ini CI'da sürdürme; kritik/yüksek bulguları değerlendirme ve güvenli güncellemeleri uygulama.
- [x] Kaynak kodda gizli anahtar, token, tehlikeli HTML enjeksiyonu ve riskli dinamik kod kullanımına yönelik otomatik taramaları ekleme.
- [x] localStorage/sessionStorage kullanımını, demo rol seçimini ve istemci tarafı durumları gözden geçirme; bunların gerçek kimlik doğrulama veya yetkilendirme olmadığı uyarısını görünür dokümantasyonda koruma.
- [x] Gerçek backend veya sunucu tarafı güvenlik sistemi geliştirmeme; kapsam frontend/statik hosting güvenlik sertleştirmesidir.

## 7A.4 — Tekrarlanan kod ve sürdürülebilirlik

**Ara ölçüm:** CSS taramasında 113 selector/context override grubu, 0 birebir aynı grup ve 105 `!important` bildirimi; jscpd taramasında 0 clone. Kullanılmayan hizmet ekosistemi CSS bölümü ve orphan glow-line kuralı kaldırıldı; override'lar otomatik silinmeyecek.

**Tamamlanan envanter:** İki catch-all route'un farklı route ağaçlarında bulunduğu doğrulandı; gereksiz route tekrarına rastlanmadı. Gerçek modülerleştirme ve tüm responsive sayfa regresyonu henüz bitmedi.
- [~] PostCSS envanteri güncellendi: 113 selector/context override grubu ve 105 `!important` bildirimi kaldı; birebir aynı grup yok. Kullanılmayan hizmet ekosistemi CSS bölümü kaldırıldı; kalan override'lar responsive/component bağlamı incelenmeden silinmeyecek.
- [~] Güvenli storage erişimi, ortak site içerik verileri ve route metadata ayrı `src/lib` modüllerine çıkarıldı. `App.jsx` içindeki sayfa bileşenleri, portal ve yönetim alanlarının daha geniş ayrıştırılması açık.
- [~] `App.jsx` içinden ortak site verileri (`siteContent.js`) ve SEO/route metadata (`routeMetadata.js`) ayrıştırıldı; route/layout/state ve portal bileşenlerinin daha geniş modülerleştirilmesi açık.
- [x] Yinelenen route tanımlarını, özellikle birden fazla catch-all (`*`) rotasının gerçekten gerekli olup olmadığını inceleme; yalnızca doğrulanmış gereksiz tekrarları kaldırma.
- [ ] Ortak toast, modal, form, tablo ve yardımcı fonksiyonları tekrar kullanılabilir hale getirme; aynı işi yapan paralel çözümler üretmeme.
- [x] jscpd eklendi; 13 JS/JSX/CSS dosyasında 68.691 token tarandı, 80 token/5 satır eşiğinde 0 clone bulundu. Otomatik eşleşmeler bağlamdan bağımsız hata sayılmıyor.
- [~] Storage/metadata refaktörleri ve kullanılmayan servis-ekosistemi kodu temizliği sonrası lint, 9 birim, 9 E2E, build ve preview header kontrolleri başarılı. Geniş görsel snapshot/manuel regresyon kapsamı açık.

## 7A.5 — Derleme, performans ve dağıtım doğrulaması
- [x] Production bundle boyutları için başlangıç ölçümü oluşturma; mevcut JS/CSS gzip boyutlarını referans alarak gereksiz büyümeyi izleme.
- [~] Knip kullanılmayan bağımlılık raporlamadı; bundle gzip bütçeleri tanımlandı. Büyük component re-render profili ve ayrıntılı runtime performans ölçümü açık.
- [x] Vite production build ve preview çıktısını doğrulama; kritik konsol/derleme uyarılarını değerlendirme.
- [x] Cloudflare Pages branch preview'da SPA fallback, CSP/security headers ve immutable asset cache HTTP üzerinden doğrulandı.
- [~] Playwright mobil 390×844 viewport ve temel navigasyonu doğruladı; gerçek iPhone/masaüstü manuel kontrolü ve tüm Faz 6 ekranlarının kapsamlı regresyonu açık.
- [x] GitHub Actions sonuçlarını, test kapsamını, build çıktısını ve bilinen sınırlamaları devlog'a kaydetme.

## 7A kabul kriterleri

**Ara durum:** Otomatik CI, güvenlik taraması, preview HTTP başlıkları ve temel 9 E2E akışı başarılı. Production alan adı kontrolü, gerçek cihaz manuel testi ve büyük CSS/JS refaktörleri açık olduğu için 7A henüz tamamlanmış sayılmıyor.
- [x] Bağımlılık kurulumu lockfile üzerinden `npm ci` ile tekrarlanabilir olmalı.
- [x] CI desteklenen Node LTS üzerinde çalışmalı; kritik deprecation ve güvenlik uyarıları çözülmüş veya gerekçeli biçimde kayıt altına alınmış olmalı.
- [x] Audit sonucu sıfır bilinen güvenlik açığı hedeflenmeli; kalan bulgular açıkça raporlanmalı.
- [x] Lint, birim/bileşen testleri, kalite kontrolü ve production build başarılı olmalı.
- [x] Temel E2E/smoke akışları CI'da veya belgelenmiş kontrollü test ortamında başarıyla doğrulanmalı.
- [~] Branch preview gerçek HTTP yanıtında doğrulandı ve CSP E2E'de ihlal üretmedi; production ana alan adı main'e merge sonrası doğrulanacak.
- [~] Küçük refaktörler, 9 birim ve 9 E2E başarılı; geniş CSS/JS modülerleştirme ve görsel regresyon çalışmaları sürüyor.
- [~] 9 E2E akışı ve mobil viewport kontrolü başarılı; fiziksel cihaz, tüm sayfalar ve kapsamlı erişilebilirlik kontrolü açık.
- [x] Faz 7A sonuçları, test kanıtları ve kalan riskler devlog'a yazılmalı.
- [x] 7A tamamlanmadan 7B'ye geçilmemeli.

---

# Faz 7B — Arayüz ve Akıllı Etkileşim Güncellemeleri

**Ön koşul:** Faz 7A'nın kod, CI, otomatik test, kalite/build ve branch preview kabul kriterleri başarılı olmalı. Production alan adı ve gerçek cihaz/VoiceOver kontrolleri kullanıcı kararıyla final release gate'e ertelenmiştir.  
**Kapsam:** Önceden belirlenen Görev 61–70 arayüz güncellemeleri. Aşama yalnızca frontend demo deneyimidir; backend veya gerçek servis eklenmez.


## 1. Kapsam ve teknik sınırlar

- Mevcut React 18 + Vite mimarisi korunur. Yeni bir state, tablo, grafik veya drag-drop kütüphanesi ancak gerçek ihtiyaç ve mevcut paketlerle karşılaştırma sonrasında eklenir.
- Etkileşimler tarayıcı içinde çalışır; demo verileri ve uygun yerlerde `localStorage` / `sessionStorage` kullanılır.
- Demo rol ve kullanıcı senaryoları yalnızca arayüz davranışını göstermek içindir; güvenlik veya gerçek yetkilendirme sağlamaz.
- Aktivite kayıtları frontend demo kayıtlarıdır; sunucuya gönderilmez ve cihazlar arasında senkronize olmaz.
- Grafikler örnek veri setleriyle çalışır; canlı iş verisi veya gerçek zamanlı analitik iddiası taşımaz.
- Mevcut toast, modal ve reduced-motion altyapısı öncelikle yeniden kullanılır; aynı işi yapan paralel bileşenler oluşturulmaz.
- Ekranlar arasında ortak demo verisinin tutarlı kalması hedeflenir. Bir kayıtta yapılan değişiklik, o kaydı gösteren liste, detay, sayaç, aktivite akışı ve dashboard özetlerine doğru biçimde yansımalıdır.
- Kalıcılık gereken demo tercihleri/verileri için anahtarlara sürüm eklenir; bozuk veya eski veri güvenli varsayılanlarla ele alınır. Depolama başarısız olursa arayüz çalışmayı sürdürür ve kullanıcıya anlaşılır geri bildirim verir.
- Erişilebilirlik, mobil kullanım, boş/yükleniyor/hata/başarı durumları ve geri bildirim davranışları her görevde dikkate alınır.
- Rutin geliştirme, test, kalite kontrolü ve dokümantasyon toplu yürütülür. `main` dalına merge öncesinde açık kullanıcı onayı alınır.

---

## 2. Faz 7B görev listesi — Arayüz güncellemeleri

### 7.1 — Sürükle-bırak arayüz bileşenleri (Görev 61)
- [ ] Kanban kartları, görevler veya uygun liste öğeleri için sürükle-bırak ile sıralama ve kolonlar arasında taşıma.
- [ ] Sürükleme tutamacı, sürükleniyor durumu, geçerli/geçersiz bırakma alanı ve bırakma sonrası görsel geri bildirim.
- [ ] Yanlışlıkla sürüklemeyi önlemek için kart içindeki buton, bağlantı ve form kontrollerinin davranışını koruma.
- [ ] Mobil dokunmatik kullanım; sürüklemenin zor olduğu ekranlarda “taşı” menüsü veya yukarı/aşağı/kolon değiştir kontrolleriyle alternatif sunma.
- [ ] Klavye ile erişilebilir taşıma alternatifi; yalnızca fare hareketine bağlı işlev bırakmama.
- [ ] Sıralama/taşıma sonucunu demo state içinde koruma, ilişkili sayaçları güncelleme ve son hareketi geri alma imkânı.

### 7.2 — Etkileşimli veri tabloları (Görev 62)
- [ ] Satır seçimi, çoklu seçim, seçili satır göstergeleri ve görünür satırların seçimini temizleme.
- [ ] “Bu sayfadakileri seç” ile “filtre sonucundaki tüm kayıtları seç” davranışlarını birbirinden açıkça ayırma.
- [ ] Sütun sıralama, görünür sütunları yönetme ve ihtiyaç duyulan tablolarda sabit başlık/sütun davranışı.
- [ ] Sayfalama, sayfa başına kayıt sayısı ve sonuç toplamını gösterme.
- [ ] Filtre/sıralama değiştiğinde sayfa konumunu ve seçimi tutarlı yönetme; artık görünmeyen seçimleri sessizce toplu işleme dahil etmeme.
- [ ] Mobilde yatay taşmayı sınırlama; önemli alanları öne çıkaran kart/list görünümü veya kontrollü yatay kaydırma sunma.
- [ ] Yükleniyor, boş, sonuç bulunamadı ve hata durumlarını tasarlama. Büyük örnek listelerde performans sorunu ölçülürse sanallaştırma değerlendirme.

### 7.3 — Gelişmiş filtreleme ve sıralama (Görev 63)
- [ ] Arama ile durum, kategori/segment, sorumlu ve uygun ekranlarda tarih aralığı gibi birden fazla filtreyi birlikte uygulama.
- [ ] Filtre mantığını tutarlı belirleme; bir filtre grubundaki değerler ve farklı filtre grupları için beklenen eşleşmeyi açık tutma.
- [ ] Aktif filtre etiketleri, sonuç sayısı, filtre temizleme ve varsayılan görünüme dönme.
- [ ] Arama alanında kontrollü gecikmeli arama (debounce); yazarken gereksiz yeniden çizim ve performans sorunlarını önleme.
- [ ] Artan/azalan sıralama, sıralanan sütunun görsel göstergesi ve mobilde erişilebilir sıralama seçimi.
- [ ] Kullanıcı için anlamlı ekranlarda filtre görünümünü yerel olarak kaydetme/yeniden kullanma; gereksiz karmaşık filtre oluşturucu eklememe.
- [ ] Tarih, para ve metin değerlerini tutarlı yerel biçimde gösterme; filtre uygulanmış veriyle tablo ve KPI sayılarını eşleştirme.

### 7.4 — Toplu işlem menüleri (Görev 64)
- [ ] Seçili kayıt sayısını gösteren bağlamsal işlem çubuğu/menüsü.
- [ ] Kayıt türüne göre durum değiştirme, arşivleme, geri yükleme, silme ve dışa aktarma gibi uygun demo işlemleri.
- [ ] Geri alınabilir işlemlerde toast üzerinden “Geri al” davranışı; geri alınamayan/yıkıcı işlemlerde açık onay penceresi.
- [ ] Filtre ve sayfalama açıkken seçimin kapsamını kullanıcıya net gösterme; toplu işlemin yanlış kayıtları etkilemesini önleme.
- [ ] CSV dışa aktarma eklenirse görünür/filtrelenmiş kayıt kapsamını, sütun başlıklarını ve Türkçe karakterleri doğru işleme.
- [ ] İşlem sürerken butonları tekrar tetiklemeyi engelleme; tamamlanma, kısmi sonuç ve hata durumlarını açıklama.
- [ ] İşlem sonrası listeleri, sayaçları, dashboard özetlerini ve aktivite kayıtlarını aynı demo state üzerinden güncelleme.

### 7.5 — Form doğrulama ve hata deneyimleri (Görev 65)
- [ ] Alan bazlı doğrulama ve gönderim öncesi form geneli kontrol.
- [ ] Zorunlu alan, biçim, uzunluk, sayı/tutar sınırı ve alanlar arası tutarlılık kontrolleri.
- [ ] Hata mesajını ilgili alanla ilişkilendirme; gönderim sonrası ilk hatalı alana odaklanma ve form üstünde hata özeti sunma.
- [ ] Doğrulama mesajlarını uygun zamanda gösterme; kullanıcı yazarken her tuşta gereksiz hata yağmuru oluşturmama.
- [ ] Gönderim sürerken tekrar gönderimi engelleme; başarı, doğrulama hatası ve beklenmeyen hata durumlarını ayırma.
- [ ] Formda kaydedilmemiş değişiklik varsa sayfadan/ekrandan ayrılırken uyarma; vazgeçme veya değişiklikleri koruma seçenekleri.
- [ ] Silme ve kritik değişikliklerde ortak onay penceresini kullanma.
- [ ] Klavye ve ekran okuyucu dostu etiket, hata duyurusu, odak sırası ve başarı geri bildirimi sağlama.

### 7.6 — Bildirim tercihleri (Görev 66)
- [ ] Uygulama içi bildirim kategorilerini anlaşılır biçimde gruplama; kategori bazında aç/kapat tercihleri.
- [ ] Gerekli olduğu yerde tüm bildirimleri aç/kapat ve varsayılanlara dön seçenekleri.
- [ ] Tercihleri sürümlenmiş tarayıcı depolamasında saklama; kayıt başarısızlığında kullanıcıyı bilgilendirme.
- [ ] Tercih değişikliklerinin bildirim merkezi ve örnek bildirim görünümüne gerçekten yansımasını sağlama.
- [ ] Önizleme/örnek bildirim gösterme; tercihin bildirim teslimatı değil görünüm simülasyonu olduğunu belirtme.
- [ ] Gerçek e-posta, push, SMS veya arka plan bildirimi gönderiliyormuş izlenimi oluşturmama.

### 7.7 — Global klavye kısayolları (Görev 67)
- [ ] Kısayol yardım penceresi; tüm global kısayolları, tuş kombinasyonlarını ve işlevlerini görünür biçimde listeleme.
- [ ] Uygun işlemler için `Ctrl/Cmd + K` komut paleti veya hızlı işlem araması.
- [ ] Arama odağı, temel gezinme, yardım açma ve uygun ekran işlemleri için çakışmasız kısayollar.
- [ ] `Escape` ile uygun modal/menü/komut paletini kapatma ve odak yönetimi.
- [ ] Input, textarea, select, düzenlenebilir alan veya modal içindeyken global kısayolların yanlışlıkla çalışmasını önleme.
- [ ] Tarayıcının ve işletim sisteminin yerleşik kısayollarını gereksiz yere ezmeme; kısayolları açıp kapatma tercihi.
- [ ] Mobil cihazlarda aynı işlevler için görünür buton/menü alternatifi sunma.

### 7.8 — Demo rol ve kullanıcı senaryoları (Görev 68)
- [ ] Admin, ekip üyesi ve müşteri gibi anlaşılır demo personları.
- [ ] Her persona için amaçlı, tekrarlanabilir başlangıç verisi ve senaryo akışları.
- [ ] Senaryolar arasında geçişte veri karışmasını önleme; demo verisini güvenli biçimde sıfırlama ve başlangıç durumuna dönme.
- [ ] Persona değişikliğinin menü, sayfa, örnek görevler, içerik ve izin benzeri arayüz göstergelerine yansıması.
- [ ] Yetkisiz gibi görünen bir işlemi demo olarak engelleme/gösterme senaryosu sunulabilir; bunun gerçek güvenlik veya sunucu tarafı erişim kontrolü olmadığı açıkça belirtilmeli.
- [ ] Demo verileri gerçek kişi/şirket bilgisi gibi görünmemeli; örnek adlar ve içerikler temsili olmalı.
- [ ] Demo sıfırlama işlemi öncesi onay ve işlem sonrası görünür geri bildirim.

### 7.9 — Frontend aktivite kayıt sistemi (Görev 69)
- [ ] Önemli kullanıcı işlemleri için ortak aktivite şeması: tarih-saat, demo aktörü, eylem, hedef kayıt ve kısa açıklama.
- [ ] Aktivite kaydını ilgili veri değişikliğiyle aynı işlem akışında üretme; listede olmayan veya gerçekleşmemiş işlemi olmuş gibi yazmama.
- [ ] Oluşturma, güncelleme, durum değişimi, arşivleme, geri yükleme ve toplu işlem gibi anlamlı olayları kaydetme.
- [ ] Arama, kategori/aktör/tarih filtresi, zaman sıralaması ve ilgili kayda gitme.
- [ ] Kayıt sayısını sınırlama ve eski kayıtları kontrollü temizleme; tüm geçmişin sınırsız büyümesine izin vermeme.
- [ ] Aktiviteyi dışa aktarma veya temizleme eklenecekse açık kapsam ve onay kullanma.
- [ ] Parola, oturum belirteci, gizli anahtar, hassas form içeriği veya gereksiz kişisel veriyi hiçbir zaman kaydetmeme.
- [ ] Kayıtların yalnızca bu tarayıcıdaki demo geçmişi olduğunu ve cihazlar arasında senkronize edilmediğini belirtme.

### 7.10 — Örnek verilerle dashboard grafiklerinin geliştirilmesi (Görev 70)
- [ ] Dashboard KPI ve grafiklerini modüllerin kullandığı tutarlı örnek veri kaynağına bağlama.
- [ ] Müşteri, proje, teklif, gelir/iş hacmi ve destek göstergelerinde hesaplama tanımlarını netleştirme; aynı metrik farklı kartlarda farklı hesaplanmamalı.
- [ ] 7/30/90 gün gibi dönem seçiminin grafik, KPI, karşılaştırma ve özetleri birlikte güncellemesi.
- [ ] Tarih aralığı ve filtre değişikliklerinde yalnızca ilgili örnek kayıtları dahil etme; dönem dışı verileri saymama.
- [ ] Grafik tooltip, legend, boş veri, tek veri noktası, uzun etiket ve küçük ekran davranışları.
- [ ] Grafiklere erişilebilir metinsel özet veya veri tablosu alternatifi sağlama.
- [ ] Renkleri kızıl.dev görsel kimliğiyle uyumlu, okunaklı ve renk körlüğü açısından ayırt edilebilir kullanma.
- [ ] Dashboard değerlerinin tablo, aktivite ve modül kayıtlarıyla tutarlılığını kontrol etme; örnek veriyi canlı veri gibi göstermeme.

---

## 3. Faz 7B — Tüm arayüz görevleri için ortak deneyim standartları

Bu bölüm yeni görev numarası açmaz; 61–70 arasındaki bütün görevler için geçerlidir.

- [ ] **Tek ve tutarlı geri bildirim:** Mevcut toast/modal bileşenleri yeniden kullanılır. Başarı, uyarı ve hata mesajları aynı dil ve görsel kuralla gösterilir.
- [ ] **Geri alma:** Uygun sıralama, taşıma, arşivleme ve düzenleme işlemlerinde mümkün olduğunca geri al seçeneği sunulur. Geri alınamayan işlem önceden açıklanır.
- [ ] **Tek demo veri kaynağı:** Aynı kaydın farklı sayfalarda birbirinden kopuk kopyaları tutulmaz. Ekranlar ortak state/fixture kaynağından beslenir.
- [~] **Kalıcılık ve sıfırlama:** Bildirim tercihleri sürümlü depolamaya taşındı ve eski anahtardan göç eklendi; diğer demo veri alanlarının sürümleme/sıfırlama kapsamı devam ediyor.
- [ ] **Hata dayanıklılığı:** Boş veri, bozuk depolama, depolama kotası, geçersiz seçim ve beklenmeyen UI hataları için anlaşılır geri dönüş davranışı bulunur.
- [ ] **Erişilebilirlik:** Görünür klavye odağı, etiketli kontroller, yeterli kontrast, modal odak yönetimi, klavye alternatifi ve reduced-motion uyumu korunur.
- [ ] **Mobil kullanılabilirlik:** Sadece hover ile erişilebilen işlem bırakılmaz; dokunma hedefleri ve dar ekran yerleşimi kontrol edilir.
- [ ] **Performans:** Büyük listelerde sayfalama ve kontrollü arama kullanılır. Sanallaştırma veya yeni kütüphane ancak ölçülen ihtiyaç varsa eklenir.
- [ ] **Görsel tutarlılık:** Var olan kızıl.dev arayüz dili, tipografi, boşluklar ve renk sistemi korunur; görev bazında farklı tasarım dili üretilmez.

---

## 4. Faz 7B — Önerilen uygulama sırası ve bağımlılıklar

1. Mevcut tablo, form, dashboard, toast/modal ve demo state altyapısının envanteri.
2. Ortak demo state/fixture yaklaşımı, depolama sürümü ve hata geri dönüş davranışları.
3. Veri tabloları + filtreleme/sıralama + toplu işlemler.
4. Form doğrulama, kaydedilmemiş değişiklik uyarısı ve geri bildirim deneyimleri.
5. Sürükle-bırak bileşenleri ve geri alma davranışı.
6. Bildirim tercihleri ve global klavye kısayolları/komut paleti.
7. Demo persona/senaryoları ve frontend aktivite kayıtları.
8. Dashboard örnek veri modeli, grafik ve KPI tutarlılığı.
9. Mobil, erişilebilirlik, regresyon ve üretim derlemesi kontrolleri.

Uygulama grupları mevcut bileşen bağımlılıklarına göre optimize edilebilir. Görev numaraları 61–70 olarak korunur.

---

## 5. Faz 7B — Arayüz kalite ve kabul kriterleri

Faz 7 tamamlandı sayılmadan önce:

- [ ] 61–70 arasındaki on görevin her biri uygulanmış ve ilgili ekranlarda doğrulanmış olmalı.
- [ ] Etkileşimler yalnızca görsel maket olmamalı; demo state üzerinde gerçek davranış göstermeli.
- [ ] Bir kayıttaki değişiklik ilgili tüm liste, detay, sayaç, aktivite ve dashboard görünümlerine tutarlı yansımalı.
- [ ] Tablo filtreleme, sıralama, seçim, sayfalama ve toplu işlemler birbiriyle tutarlı çalışmalı.
- [ ] Toplu işlem kapsamı (görünür sayfa / tüm filtre sonucu) kullanıcı tarafından anlaşılmalı.
- [ ] Uygun işlemler geri alınabilmeli; yıkıcı işlemler açık onay gerektirmeli.
- [ ] Form başarı, alan doğrulama hatası, beklenmeyen hata ve kaydedilmemiş değişiklik senaryolarından geçmeli.
- [ ] Sürükle-bırak fare, dokunmatik ekran ve klavye alternatifiyle kullanılabilir olmalı.
- [ ] Kısayollar form alanlarıyla çakışmamalı ve yardım ekranında belgelenmeli.
- [ ] Demo persona değişimi ve state sıfırlama öngörülebilir olmalı.
- [ ] Aktivite kayıtları gerçek işlemle tutarlı olmalı; hassas veri içermemeli ve demo sınırları açık olmalı.
- [ ] Dashboard grafik ve KPI değerleri aynı örnek veri kaynağıyla tutarlı olmalı.
- [ ] Yerel depolama kapalı/bozuk/kota sınırına ulaşmış gibi hata senaryolarında uygulama çökmeden kullanılabilir kalmalı.
- [ ] Mevcut Faz 6 ekranlarında regresyon oluşmamalı.
- [ ] Mobil görünüm, klavye navigasyonu, reduced-motion, odak/kontrast, konsol hataları ve temel kullanıcı akışları kontrol edilmeli.
- [ ] `quality:check` ve production build başarılı olmalı; sonuçlar devlog'a yazılmalı.

---

## 6. Faz 7B dışında kalanlar — yapılmayacaklar

Aşağıdakiler bu fazın parçası değildir ve ayrıca yeni kapsam belirlenmedikçe başlatılmaz:

- Backend/API geliştirme ve sunucu tarafı iş mantığı.
- SQL veya başka bir sunucu veritabanı; bulut senkronizasyonu.
- Gerçek kullanıcı hesabı, parola, oturum ve sunucu tarafı rol/yetki sistemi.
- Sunucuya bağlı aktivite/audit kayıtları veya gerçek analitik.
- Gerçek e-posta, push veya SMS gönderimi.
- Canlı iş verisi, gerçek zamanlı analitik veya harici servis bağlantısı.
- Ödeme, faturalama, gerçek dosya depolama/sunucusu.
- İhtiyaç kanıtlanmadan yeni state management, tablo, grafik veya drag-drop kütüphaneleri eklemek.
- Sırf özellik sayısı artsın diye gereksiz karmaşık filtre oluşturucu, çok seviyeli otomasyon motoru veya kapsam dışı ekranlar geliştirmek.

---

## 7. Faz 7A ve 7B — Çalışma ve raporlama ilkesi

- **Zorunlu sıra:** Önce Faz 7A kod/CI/otomatik test/preview kapısı doğrulanır; production alan adı ve fiziksel cihaz/VoiceOver testleri kullanıcı kararıyla Faz 7 son kabul kapısına ertelenebilir. 7B bu erteleme kararıyla başlatılabilir.
- Her faz kendi içinde 2–3 görevlik mantıklı gruplar halinde uygulanır; rutin adımlarda tekrar tekrar onay istenmez.
- Her grup sonrası ilgili ekranlar, farklı demo personları ve dar/geniş ekran davranışları kontrol edilir.
- 7A sonunda altyapı, güvenlik, otomatik test, kod tekrarı, dağıtım ve production build sonuçları raporlanır.
- 7B sonunda arayüz regresyonu, mobil görünüm, erişilebilirlik, konsol/kalite kontrolü ve production build birlikte yürütülür.
- Her önemli karar, test sonucu ve bilinen sınırlama GitHub devlog'una eklenir.
- Bir görev, yalnızca uygulanıp ilgili kontrolleri geçtikten sonra tamamlandı işaretlenir; yalnızca arayüzün çizilmiş olması yeterli değildir.
- `main` dalına merge yalnızca kullanıcı açıkça onay verdikten sonra yapılır.
