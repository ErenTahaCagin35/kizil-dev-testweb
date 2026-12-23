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
- [ ] Yeni görev 67 kodu için branch CI ve E2E doğrulaması.

### Görev 61 — Proje panosunda sürükle-bırak

- [x] Proje kartları pano görünümünde sürüklenebilir hale getirildi.
- [x] Kartlar durum sütunlarına bırakıldığında mevcut durum güncelleme akışı kullanılıyor.
- [x] Durum değişikliği aktivite kaydına ve demo bildirim akışına yansıyor.
- [x] Sürükleme sırasında kart ve hedef sütun için görsel geri bildirim eklendi.
- [x] Mobil/klavye kullanımında mevcut durum seçimi korunuyor; sürükle-bırak tek yol değil.
- [ ] Branch CI, birim testleri ve Chromium E2E doğrulaması.

### Görev 64 — Müşteri tablosunda toplu işlemler

- [x] Görüntülenen sayfadaki tüm müşterileri seçme ve tekil seçim kutuları eklendi.
- [x] Seçilen müşterileri topluca arşivleme veya yeniden aktifleştirme eklendi.
- [x] Toplu işlemler müşteri aktivite akışına kayıt düşüyor; ilişkili proje, teklif ve destek kayıtları silinmiyor.
- [x] Filtre değiştiğinde eski seçimler temizleniyor; işlem düğmeleri uygun kayıt yoksa devre dışı.
- [x] Dar ekran düzeni ve görünür klavye odak stilleri eklendi.
- [ ] Yeni toplu işlem kodu için branch CI, birim testleri ve E2E doğrulaması.

### CI doğrulaması — son commit

- [ ] Branch workflow run #959 (`33c08dbc`) sırada; sonuç bekleniyor.
- [ ] Yeni görev 61, 64 ve 67 testleri CI'da doğrulanacak.

### Sonraki işler

- [ ] Görev 61–65 ortak tablo, filtre, toplu işlem, form doğrulama ve sürükle-bırak altyapısı.
- [ ] Görev 68–70 demo persona, frontend aktivite ve dashboard veri tutarlılığı.
- [ ] Mobil, klavye, reduced-motion, regresyon ve production build kontrolleri.
- [ ] Faz 7 sonunda production domain header ve gerçek cihaz/VoiceOver kabul testleri.

### Güncelleme kuralı

Yalnızca uygulanıp ilgili otomatik kontrolleri geçen maddeler tamamlandı işaretlenir. CI sonuçları, bilinen sınırlamalar ve geri dönüş kararları bu dosyaya eklenir. `main` dalına merge öncesinde kullanıcıdan açık onay alınır.
