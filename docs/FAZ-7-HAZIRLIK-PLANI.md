# kızıl.dev — Faz 7: Akıllı Etkileşim ve Otomasyon

## Uygulama içi davranışlar · Görev 61–70

**Durum:** Kapsam ve uygulama standartları netleştirildi — frontend geliştirme planı  
**Ön koşul:** Faz 6 arayüz modülleri tamamlandı; tam kapsamlı manuel E2E doğrulaması ayrıca sürdürülmeli.  
**Amaç:** Mevcut React/Vite uygulamasını daha etkileşimli, verimli, tutarlı ve gerçekçi bir demo deneyimine dönüştürmek.

> **Kesin kapsam kararı:** Faz 7 tamamen frontend kapsamındadır. Backend, API, SQL/veritabanı, sunucu, gerçek kimlik doğrulama, sunucu tarafı yetkilendirme veya harici servis entegrasyonu bu fazda yapılmayacaktır.

---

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

## 2. Görev listesi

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

## 3. Tüm görevler için ortak deneyim standartları

Bu bölüm yeni görev numarası açmaz; 61–70 arasındaki bütün görevler için geçerlidir.

- [ ] **Tek ve tutarlı geri bildirim:** Mevcut toast/modal bileşenleri yeniden kullanılır. Başarı, uyarı ve hata mesajları aynı dil ve görsel kuralla gösterilir.
- [ ] **Geri alma:** Uygun sıralama, taşıma, arşivleme ve düzenleme işlemlerinde mümkün olduğunca geri al seçeneği sunulur. Geri alınamayan işlem önceden açıklanır.
- [ ] **Tek demo veri kaynağı:** Aynı kaydın farklı sayfalarda birbirinden kopuk kopyaları tutulmaz. Ekranlar ortak state/fixture kaynağından beslenir.
- [ ] **Kalıcılık ve sıfırlama:** Saklanan demo verileri sürümlenir; bozuk/eski veri güvenli varsayılana döndürülür. Kullanıcı demo verisini kontrollü biçimde sıfırlayabilir.
- [ ] **Hata dayanıklılığı:** Boş veri, bozuk depolama, depolama kotası, geçersiz seçim ve beklenmeyen UI hataları için anlaşılır geri dönüş davranışı bulunur.
- [ ] **Erişilebilirlik:** Görünür klavye odağı, etiketli kontroller, yeterli kontrast, modal odak yönetimi, klavye alternatifi ve reduced-motion uyumu korunur.
- [ ] **Mobil kullanılabilirlik:** Sadece hover ile erişilebilen işlem bırakılmaz; dokunma hedefleri ve dar ekran yerleşimi kontrol edilir.
- [ ] **Performans:** Büyük listelerde sayfalama ve kontrollü arama kullanılır. Sanallaştırma veya yeni kütüphane ancak ölçülen ihtiyaç varsa eklenir.
- [ ] **Görsel tutarlılık:** Var olan kızıl.dev arayüz dili, tipografi, boşluklar ve renk sistemi korunur; görev bazında farklı tasarım dili üretilmez.

---

## 4. Önerilen uygulama sırası ve bağımlılıklar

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

## 5. Kalite ve kabul kriterleri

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

## 6. Faz 7 dışında kalanlar — yapılmayacaklar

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

## 7. Çalışma ve raporlama ilkesi

- İşler 2–3 görevlik mantıklı gruplar halinde uygulanır; rutin adımlarda tekrar tekrar onay istenmez.
- Her grup sonrası ilgili ekranlar, farklı demo personları ve dar/geniş ekran davranışları kontrol edilir.
- Faz sonunda regresyon, mobil görünüm, erişilebilirlik, konsol/kalite kontrolü ve production build birlikte yürütülür.
- Her önemli karar, test sonucu ve bilinen sınırlama GitHub devlog'una eklenir.
- Bir görev, yalnızca uygulanıp ilgili kontrolleri geçtikten sonra tamamlandı işaretlenir; yalnızca arayüzün çizilmiş olması yeterli değildir.
- `main` dalına merge yalnızca kullanıcı açıkça onay verdikten sonra yapılır.
