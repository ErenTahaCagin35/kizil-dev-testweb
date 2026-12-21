# kızıl.dev — Faz 7: Akıllı Etkileşim ve Otomasyon

## Uygulama içi davranışlar · Görev 61–70

**Durum:** Kapsam netleştirildi — frontend geliştirme planı  
**Ön koşul:** Faz 6 arayüz modülleri tamamlandı; tam kapsamlı manuel E2E doğrulaması ayrıca sürdürülmeli.  
**Amaç:** Mevcut React/Vite uygulamasını daha etkileşimli, verimli, tutarlı ve gerçekçi bir demo deneyimine dönüştürmek.

> **Önemli kapsam kararı:** Faz 7 tamamen frontend kapsamındadır. Backend, API, SQL/veritabanı, sunucu, gerçek kimlik doğrulama, sunucu tarafı yetkilendirme veya harici servis entegrasyonu bu fazda yapılmayacaktır.

---

## 1. Kapsam ve teknik sınırlar

- Mevcut React 18 + Vite mimarisi korunur; ihtiyaç olmadıkça büyük altyapı değişikliği yapılmaz.
- Etkileşimler istemci tarafında çalışır; demo verileri ve tarayıcı depolaması kullanılır.
- Demo rol ve kullanıcı senaryoları yalnızca arayüz davranışını göstermek içindir; güvenlik veya gerçek yetkilendirme sağlamaz.
- Aktivite kayıtları frontend demo kayıtlarıdır; sunucuya gönderilmez ve cihazlar arasında senkronize olmaz.
- Grafikler örnek/veri setleriyle çalışır; canlı iş verisi veya gerçek zamanlı analitik iddiası taşımaz.
- Erişilebilirlik, mobil kullanım, boş/yükleniyor/hata durumları ve geri bildirim davranışları her görevde dikkate alınır.
- Rutin geliştirme, test, kalite kontrolü ve dokümantasyon toplu yürütülür. `main` dalına merge öncesinde açık kullanıcı onayı alınır.

## 2. Görev listesi

### 7.1 — Sürükle-bırak arayüz bileşenleri (Görev 61)
- [ ] Kart, görev veya liste öğeleri için kontrollü sürükle-bırak etkileşimleri.
- [ ] Sürükleme sırasında görsel durum, bırakma hedefi ve geçersiz bırakma geri bildirimi.
- [ ] Mobil dokunmatik kullanım ve klavye/erişilebilir alternatifler.
- [ ] Sıralama/taşıma sonucunun demo state içinde korunması.

### 7.2 — Etkileşimli veri tabloları (Görev 62)
- [ ] Satır seçimi, çoklu seçim ve seçili satır göstergeleri.
- [ ] Sütun görünürlüğü ve uygun yerlerde sabitleme/genişlik davranışları.
- [ ] Sayfalama veya büyük demo listeleri için verimli görünüm.
- [ ] Mobil ekranda taşma yerine okunabilir alternatif sunum.

### 7.3 — Gelişmiş filtreleme ve sıralama (Görev 63)
- [ ] Birden fazla filtreyi birlikte uygulama.
- [ ] Arama, durum, tarih ve kategori filtreleri.
- [ ] Sütun bazlı artan/azalan sıralama.
- [ ] Filtreleri temizleme, aktif filtre etiketleri ve sonuç sayısı.

### 7.4 — Toplu işlem menüleri (Görev 64)
- [ ] Seçili kayıt sayısına göre bağlamsal işlem menüsü.
- [ ] Demo kapsamında durum değiştirme, arşivleme/silme ve dışa aktarma gibi uygun işlemler.
- [ ] Yıkıcı işlemler için onay ve işlem sonrası geri bildirim.
- [ ] Kısmi hata/uygunsuz seçim senaryoları için açıklayıcı mesajlar.

### 7.5 — Form doğrulama ve hata deneyimleri (Görev 65)
- [ ] Alan bazlı ve form geneli doğrulama.
- [ ] Zorunlu alan, biçim, uzunluk ve alanlar arası tutarlılık kontrolleri.
- [ ] Hata mesajlarını doğru alana bağlama; ilk hataya odaklanma.
- [ ] Gönderim, başarı, hata ve değişiklik yapılmamış durumları.
- [ ] Klavye ve ekran okuyucu dostu hata duyuruları.

### 7.6 — Bildirim tercihleri (Görev 66)
- [ ] Bildirim kategorileri için aç/kapat tercihleri.
- [ ] Uygulama içi demo tercihlerini tarayıcı depolamasında saklama.
- [ ] Tercihleri varsayılana döndürme ve kaydedildi geri bildirimi.
- [ ] Gerçek e-posta/push gönderimi olmadığına ilişkin net demo sınırı.

### 7.7 — Global klavye kısayolları (Görev 67)
- [ ] Kısayol yardım penceresi ve keşfedilebilir kısayol listesi.
- [ ] Arama, hızlı gezinme ve uygun temel işlemler için kısayollar.
- [ ] Input/textarea odaktayken çakışmaları önleme.
- [ ] Kısayolları devre dışı bırakma veya güvenli şekilde yönetme; mobilde alternatifler.

### 7.8 — Demo rol ve kullanıcı senaryoları (Görev 68)
- [ ] Admin, ekip üyesi ve müşteri gibi demo persona/senaryoları.
- [ ] Senaryoya göre örnek içerik, başlangıç durumu ve arayüz görünümü.
- [ ] Senaryolar arasında güvenli demo state sıfırlama/geçiş.
- [ ] Arayüzde bunun gerçek güvenlik/erişim kontrolü olmadığına dair açıklık.

### 7.9 — Frontend aktivite kayıt sistemi (Görev 69)
- [ ] Önemli demo etkileşimlerini standart bir aktivite formatında kaydetme.
- [ ] Tarih, kullanıcı/persona, işlem, hedef ve açıklama alanları.
- [ ] Aktivite akışında arama/filtreleme ve okunabilir zaman gösterimi.
- [ ] Kayıtların sınırlandırılması, temizlenmesi ve demo verisi olduğunun belirtilmesi.
- [ ] Hassas bilgi/parola gibi verileri hiçbir zaman kaydetmeme.

### 7.10 — Örnek verilerle dashboard grafikleri (Görev 70)
- [ ] Dashboard KPI ve grafiklerini tutarlı örnek veri kaynağına bağlama.
- [ ] Tarih aralığı/filtre değişimlerinde grafik ve özetlerin birlikte güncellenmesi.
- [ ] Tooltip, legend, boş veri ve küçük ekran davranışları.
- [ ] Grafiklerin erişilebilir metinsel özetleri.
- [ ] KPI toplamları ile grafik verileri arasında tutarlılık kontrolü.

---

## 3. Uygulama sırası ve bağımlılıklar

1. Mevcut tablo, form, dashboard ve demo state altyapısının envanteri.
2. Ortak etkileşim/state yardımcıları ve tasarım dili.
3. Veri tabloları + filtreleme/sıralama + toplu işlemler.
4. Form doğrulama ve hata deneyimleri.
5. Sürükle-bırak bileşenleri.
6. Bildirim tercihleri ve global kısayollar.
7. Demo persona/senaryoları ve frontend aktivite kayıtları.
8. Dashboard örnek veri modeli ve grafik iyileştirmeleri.
9. Mobil, erişilebilirlik, regresyon ve üretim derlemesi kontrolleri.

Uygulama sırası, mevcut bileşen bağımlılıkları incelendikten sonra küçük gruplar halinde optimize edilebilir. Görev numaraları 61–70 olarak korunur.

## 4. Kalite ve kabul kriterleri

Faz 7 tamamlandı sayılmadan önce:

- [ ] 61–70 arasındaki on görevin her biri uygulanmış ve ilgili ekranlarda doğrulanmış olmalı.
- [ ] Etkileşimler yalnızca görsel maket olmamalı; demo state üzerinde gerçek davranış göstermeli.
- [ ] Tablo filtreleme, sıralama, seçim ve toplu işlemler birbiriyle tutarlı çalışmalı.
- [ ] Formlarda başarı, doğrulama hatası ve beklenmeyen hata durumları test edilmeli.
- [ ] Sürükle-bırak masaüstü ve dokunmatik ekranlarda kullanılabilir olmalı.
- [ ] Kısayollar form alanlarıyla çakışmamalı ve yardım ekranında belgelenmeli.
- [ ] Demo persona değişimi ve state sıfırlama öngörülebilir olmalı.
- [ ] Aktivite kayıtları hassas veri içermemeli ve demo sınırları açık olmalı.
- [ ] Dashboard grafik ve KPI değerleri aynı örnek veri kaynağıyla tutarlı olmalı.
- [ ] Mevcut Faz 6 ekranlarında regresyon oluşmamalı.
- [ ] Mobil görünüm, erişilebilirlik, konsol hataları ve temel kullanıcı akışları kontrol edilmeli.
- [ ] `quality:check` ve production build başarılı olmalı; sonuçlar devlog'a yazılmalı.

## 5. Faz 7 dışında kalanlar

Aşağıdakiler bu fazın parçası değildir ve kullanıcı ayrıca yeni kapsam belirlemedikçe başlatılmaz:

- Backend/API geliştirme.
- SQL veya başka bir sunucu veritabanı.
- Gerçek kullanıcı hesabı, parola, oturum ve sunucu tarafı rol/yetki sistemi.
- Sunucuya bağlı aktivite/audit kayıtları.
- Gerçek e-posta, push veya SMS gönderimi.
- Canlı iş verisi, gerçek zamanlı analitik veya harici servis bağlantısı.
- Ödeme, faturalama ve dosya sunucusu.

## 6. Çalışma ve raporlama ilkesi

- İşler 2–3 görevlik mantıklı gruplar halinde uygulanır; rutin adımlarda tekrar tekrar onay istenmez.
- Her grup sonrası ilgili ekranlar ve etkileşimler kontrol edilir.
- Faz sonunda regresyon, mobil görünüm, kalite kontrolü ve production build birlikte yürütülür.
- Her önemli karar, test sonucu ve bilinen sınırlama GitHub devlog'una eklenir.
- `main` dalına merge yalnızca kullanıcı açıkça onay verdikten sonra yapılır.
