# kızıl.dev — Faz 7B Devlog

## Başlangıç kaydı · 2026-12-23

**Çalışma dalı:** `phase-7b-ui-interactions`  
**Başlangıç noktası:** `main` — `346350e70c6a4b217ae1f5d5f2cce74237cd9a8c`  
**Durum:** Aktif geliştirme. `main` dalına merge yapılmadı.  
**Kapsam:** Yalnızca React/Vite frontend prototipi. Backend, API, SQL/veritabanı veya gerçek bildirim servisi yok.

### Kabul ve yayın kapısı kararı

- [x] Faz 7A kod, CI, otomatik test, kalite/build ve Cloudflare Pages branch preview kontrolleri başarılı.
- [x] Kullanıcı kararıyla production alan adı güvenlik başlıkları ve fiziksel iPhone Safari/VoiceOver testleri Faz 7'nin son yayın öncesi kabul kapısına ertelendi.
- [x] Bu erteleme kararıyla 7B geliştirmeleri başlatıldı; canlı testlerin yapılmış olduğu iddia edilmiyor.

### Görev 66 — Bildirim tercihleri

- [x] Bildirim tercihleri `kizil_notification_preferences_v1` anahtarında sürümlü şemayla saklanıyor.
- [x] Eski `cw_notificationRules` kayıtlarından güvenli göç eklendi.
- [x] Bilinmeyen anahtarlar ve boolean olmayan değerler normalize ediliyor.
- [x] Tüm tercihleri aç/kapat ve varsayılana dön kontrolleri eklendi.
- [x] Depolama yazma hatasında kullanıcıya erişilebilir hata mesajı gösteriliyor; gerçek e-posta/push/SMS gönderimi olmadığı açıkça belirtiliyor.
- [x] Tercihlerin bildirim üretim akışını kontrol ettiği servis testiyle doğrulandı.
- [x] GitHub Actions doğrulaması başarılı: 170/170 birim testi, Chromium E2E, kalite/lint/güvenlik/bağımlılık kontrolleri, production build ve Cloudflare Pages preview header kontrolü geçti.

### Görev 67 — Global klavye kısayolları ve yardım paneli

- [x] Global yardım paneli React uygulamasına bağlandı; herkese açık sayfalarda ve portal ekranlarında kullanılabilir.
- [x] Görünür, erişilebilir kısayol düğmesi eklendi.
- [x] `?` ve `Ctrl/⌘ + /` ile yardım panelini açma davranışı eklendi.
- [x] Ctrl/⌘ + K hızlı gezinme kısayolu yardım panelinde belgelendi.
- [x] Escape ile kapatma, odak yönetimi ve Tab odak döngüsü eklendi.
- [x] Yazı alanlarında kısayolların yanlışlıkla tetiklenmesi engellendi.
- [x] Türkçe arayüz metinleri ve küçük ekran düzeni eklendi.
- [x] Branch CI #959: görev 67 kodu için birim testleri, Chromium E2E ve Cloudflare Pages preview header doğrulaması başarılı.

### Görev 61 — Proje panosunda sürükle-bırak

- [x] Proje kartları pano görünümünde sürüklenebilir hale getirildi.
- [x] Kartlar durum sütunlarına bırakıldığında mevcut durum güncelleme akışı kullanılıyor.
- [x] Durum değişikliği aktivite kaydına ve demo bildirim akışına yansıyor.
- [x] Sürükleme sırasında kart ve hedef sütun için görsel geri bildirim eklendi.
- [x] Mobil/klavye kullanımında mevcut durum seçimi korunuyor; sürükle-bırak tek yol değil.
- [x] Branch CI #959: görev 61 kodu ve sürükle-bırak testleri, Chromium E2E ve Cloudflare Pages preview header doğrulaması başarılı.

### Görev 64 — Müşteri tablosunda toplu işlemler

- [x] Görüntülenen sayfadaki tüm müşterileri seçme ve tekil seçim kutuları eklendi.
- [x] Seçilen müşterileri topluca arşivleme veya yeniden aktifleştirme eklendi.
- [x] Toplu işlemler müşteri aktivite akışına kayıt düşüyor; ilişkili proje, teklif ve destek kayıtları silinmiyor.
- [x] Filtre değiştiğinde eski seçimler temizleniyor; işlem düğmeleri uygun kayıt yoksa devre dışı.
- [x] Dar ekran düzeni ve görünür klavye odak stilleri eklendi.
- [x] Branch CI #959: görev 64 kodu ve toplu işlem testleri, Chromium E2E ve Cloudflare Pages preview header doğrulaması başarılı.

### Görev 62 — Etkileşimli proje veri tablosu

- [x] Proje liste görünümünde proje, müşteri, sorumlu, teslim tarihi ve ilerleme sütunları sıralanabilir.
- [x] Sıralama yönü değiştirilebilir ve aktif sütun `aria-sort` ile yardımcı teknolojilere bildirilir.
- [x] Sıralama için Türkçe metin karşılaştırması ve sayısal ilerleme karşılaştırması kullanılır.
- [x] Branch CI #966: birim testleri, kalite/lint/güvenlik/bağımlılık kontrolleri, production build, Chromium E2E ve Cloudflare Pages preview header doğrulaması başarılı.

### Görev 63 — Gelişmiş filtreleme ve sıralama

- [x] Proje listesi ve panosuna durum, öncelik, sorumlu ekip ve metin araması filtreleri eklendi.
- [x] Filtreler birlikte çalışır; sonuç sayısı mevcut filtrelenmiş kayıt kümesine göre güncellenir.
- [x] Birleşik filtreleme mantığı ve erişilebilir kontroller test kapsamına alındı; branch CI #966 tüm kontrolleri ve Chromium E2E/preview header doğrulamasını geçti.

### Son CI doğrulaması — PR head `e08d8412`

- [x] CI #997 push ve CI #998 pull request kontrolleri başarılı.
- [x] Smoke, security scan, depcheck, dependency audit, ESLint, CSS audit ve duplicate-code audit başarılı.
- [x] Birim testleri, quality check, production build ve bundle raporu başarılı.
- [x] Chromium E2E: 22/22 test başarılı.
- [x] Cloudflare Pages preview güvenlik başlıkları ve cache politikaları başarılı.
- [x] Tüm Faz 7B görevleri 61–70 uygulandı ve CI ile doğrulandı.

### Görev 65 — Form doğrulama ve hata deneyimi

- [x] Proje ilerleme alanı 0–100 aralığında sonlu sayısal değerle sınırlandı.
- [x] Proje teslim tarihi biçimi kaydetme öncesinde doğrulanıyor.
- [x] Teklif kalemlerinde güvenli tam sayı adet, geçerli birim fiyat ve sonlu toplam kontrolü eklendi.
- [x] Proje ve teklif formu hata mesajları `role="alert"` ve assertive live region ile duyuruluyor.
- [x] Proje tarihi regex kontrolündeki fazla kaçış düzeltildi; form doğrulama testleri eklendi.
- [x] Son PR head commit'i için CI #997/#998: test, kalite, production build ve Chromium E2E kontrolleri başarılı.

### Görev 68 — Demo rol ve kullanıcı senaryoları

- [x] Müşteri demo girişine dört seçilebilir persona eklendi: kızıl.dev Product Studio, Nova Teknoloji, Atlas Servis ve Mavi Lojistik.
- [x] Seçilen müşteri persona kimliği `cw_customer_id` anahtarına yazılıyor; müşteri panelindeki proje ve görev kapsamı bu kimliğe göre filtreleniyor.
- [x] Yönetici demo girişi ayrı rol olarak korunuyor; müşteri persona seçimi yönetici girişinde gösterilmiyor.
- [x] Demo kimlik doğrulama olmadığı ve girilen e-posta/şifrenin doğrulanmadığı açıklaması korunuyor.
- [x] Persona seçimi için birim testi eklendi.
- [x] Son PR head commit'i için CI #997/#998 başarılı.

### Görev 69 — Frontend aktivite kaydı

- [x] Yönetim operasyonlarında görev oluşturma, durum değiştirme ve silme işlemleri ortak aktivite akışına kaydediliyor.
- [x] Takvim etkinliği oluşturma/silme işlemleri ortak aktivite akışına kaydediliyor.
- [x] Proje çizelgesi aşaması, durum, tarih ve ilerleme düzenlemeleri aktivite kaydı oluşturuyor.
- [x] Aktivite kayıtları müşteri ve proje bağlamıyla ilişkilendiriliyor ve son 100 kayıtla sınırlandırılıyor.
- [x] İşlem ve aktivite entegrasyonu için regresyon testi eklendi.
- [x] Son PR head commit'i için CI #997/#998 başarılı.

### Görev 70 — Dashboard grafiklerinin örnek veri doğrulaması

- [x] Dashboard KPI kartları 7/30/90 günlük örnek trend dizileriyle görselleştiriliyor.
- [x] Dönem seçimi trendleri ve demo gelir metriklerini değiştiriyor; örnek veri olduğu kullanıcıya açıklanıyor.
- [x] Her KPI trend grafiği örnek değerleri `role="img"` ve dinamik `aria-label` ile ekran okuyucuya sunuyor.
- [x] 7/30/90 günlük örnek trend ve açıklama sözleşmesi için regresyon testi eklendi.
- [x] Son PR head commit'i için CI #997/#998 başarılı.
- [x] Görev 68–70 için persona, aktivite kaydı ve dashboard erişilebilirlik testleri eklendi; son PR head CI #997/#998 başarılı.
- [x] CI regresyonu, lint, güvenlik/bağımlılık taramaları, kalite kontrolü ve production build başarılı.
- [x] Chromium E2E: 22/22 başarılı.
- [x] Cloudflare Pages branch preview: HTTP 200, güvenlik başlıkları, HTML no-store ve statik asset immutable cache politikası doğrulandı.
- [ ] Gerçek cihaz iPhone Safari/VoiceOver kabul testi Faz 7 son yayın kapısında.
- [ ] Production domain güvenlik başlıkları, domain hazır olduğunda Faz 7 son yayın kapısında doğrulanacak.

### Güncelleme kuralı

Yalnızca uygulanıp ilgili otomatik kontrolleri geçen maddeler tamamlandı işaretlenir. CI sonuçları, bilinen sınırlamalar ve geri dönüş kararları bu dosyaya eklenir. `main` dalına merge öncesinde kullanıcıdan açık onay alınır.
