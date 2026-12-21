# kızıl.dev — Faz 7 Hazırlık Planı
## Backend temeli, gerçek veri ve güvenli servis katmanı

**Durum:** Hazırlık taslağı — uygulama geliştirmesi başlamadı  
**Ön koşul:** Faz 6 frontend kapsamı tamamlandı; tam kapsamlı manuel E2E doğrulaması ayrıca sürdürülmeli.  
**Amaç:** Faz 6'da demo/local storage ile çalışan müşteri ve yönetim deneyimini, kontrollü biçimde gerçek servis ve kalıcı veri altyapısına taşımak.

---

## 1. Mevcut durum ve sınırlar

Depo şu anda React 18 + Vite tabanlı frontend prototipidir. Uygulama demo oturum işaretini `sessionStorage` üzerinde tutar; gerçek kimlik doğrulama, sunucu tarafı yetkilendirme, veritabanı, e-posta, dosya depolama ve ödeme entegrasyonu bulunmaz. İstemci tarafı yönlendirme güvenlik sınırı değildir.

Faz 7'nin hedefi bu eksikleri gerçek servis katmanıyla gidermek; mevcut frontend deneyimini gereksiz yere yeniden yazmak değildir.

**Faz 7 hazırlığında yapılmayacaklar:**
- `main` dalına doğrudan geliştirme/merge.
- Stack, sağlayıcı veya ücretli servis seçimini kullanıcı adına varsaymak.
- Demo verilerini gerçek müşteri verisiymiş gibi sunmak.
- Güvenlik, kimlik doğrulama veya yetkilendirme tamamlanmadan canlı müşteri kullanımına açmak.
- Ödeme/faturalama entegrasyonunu kapsamı ve yasal gereksinimleri belirlenmeden eklemek.

---

## 2. Faz 7 hedefleri

1. Backend mimarisi ve teknoloji kararlarını kayıt altına almak.
2. Kalıcı veritabanı ve migration stratejisini kurmak.
3. Güvenli kimlik doğrulama, oturum ve sunucu tarafı rol/yetki kontrollerini sağlamak.
4. Faz 6 modülleri için sürümlenmiş API sözleşmeleri oluşturmak.
5. Müşteri, proje, teklif, sipariş, destek, katalog ve içerik verilerini ilişkisel ve tutarlı hale getirmek.
6. Dosya yükleme/depolama/erişim kurallarını güvenli biçimde tasarlamak.
7. E-posta ve uygulama içi bildirim servislerini kontrollü şekilde eklemek.
8. Loglama, denetim izi, hata izleme, yedekleme ve geri yükleme süreçlerini hazırlamak.
9. Test, staging ve production dağıtım süreçlerini birbirinden ayırmak.

## 3. Önerilen iş paketleri

### 7.0 — Keşif ve mimari kararlar
- [ ] Mevcut frontend veri depoları, modelleri, ilişkileri ve tüm işlem akışlarını envanterle.
- [ ] Hosting, runtime, veritabanı, dosya depolama, e-posta ve domain/DNS kısıtlarını doğrula.
- [ ] Backend dili/framework, SQL veritabanı, ORM/migration, API biçimi ve doğrulama kütüphanesi kararlarını karşılaştır.
- [ ] Maliyet, ücretsiz katman sınırları, ölçek, yedekleme ve sağlayıcı bağımlılığı değerlendirmesi yap.
- [ ] Mimari karar kayıtlarını (ADR) oluştur; seçilmeyen alternatifleri ve gerekçeleri yaz.

### 7.1 — Backend iskeleti ve ortamlar
- [ ] Backend uygulama iskeleti, yapılandırma ve secret yönetimi.
- [ ] Local/test/staging/production ortamlarının ayrılması.
- [ ] Health/readiness endpoint'leri, yapılandırılmış log ve merkezi hata işleme.
- [ ] CI'da lint/typecheck/test/build ve güvenlik denetimi.

### 7.2 — Veri modeli ve kalıcı depolama
- [ ] Müşteri, ekip üyesi, rol/yetki, proje, görev, teklif, teklif kalemi, sipariş, sözleşme, destek talebi/mesajı, katalog, içerik, medya, bildirim ve audit tablolarını modelle.
- [ ] Foreign key, unique constraint, indeks, soft-delete/arşiv ve zaman damgası kurallarını tanımla.
- [ ] Migration, seed/demo fixture ve güvenli veri geçiş stratejisi oluştur.
- [ ] Para birimi/tutar saklama, tarih-saat ve timezone standartlarını belirle.

### 7.3 — Kimlik doğrulama ve yetkilendirme
- [ ] Yönetici ve müşteri oturumlarını güvenli biçimde ayır.
- [ ] Parola saklama, oturum yenileme/sonlandırma, parola sıfırlama ve e-posta doğrulama akışlarını tasarla.
- [ ] Sunucu tarafında rol ve kaynak bazlı yetki kontrolü uygula.
- [ ] Rate limit, CSRF/CORS, güvenli cookie/header, input validation ve brute-force koruması.
- [ ] Hassas yönetici işlemlerini audit log'a kaydet.

### 7.4 — API ve modül entegrasyonu
- [ ] Sürümlenmiş API sözleşmesi ve tutarlı hata/validasyon formatı.
- [ ] Müşteri ve ekip API'leri.
- [ ] Proje, görev ve dosya ilişkileri.
- [ ] Teklif, sipariş ve sözleşme ilişkileri; tekrar gönderime dayanıklı dönüşüm/idempotency.
- [ ] Destek talebi ve mesajlaşma API'leri.
- [ ] Hizmet/ürün kataloğu ve içerik yönetimi API'leri.
- [ ] Bildirim, aktivite ve audit API'leri.
- [ ] Sayfalama, filtreleme, sıralama ve arama standartları.

### 7.5 — Dosya ve bildirim servisleri
- [ ] Dosyalar için güvenli upload akışı, MIME/uzantı/boyut kontrolü ve erişim politikası.
- [ ] Özel dosyalar için yetkili indirme veya kısa ömürlü erişim bağlantıları.
- [ ] E-posta sağlayıcısı ve şablonları; teslimat hatası ve tekrar deneme davranışı.
- [ ] Uygulama içi bildirimlerin sunucu tarafında üretilmesi ve okunma durumunun kalıcı tutulması.

### 7.6 — Frontend bağlantısı ve demo verisi geçişi
- [ ] API client, merkezi auth state ve oturum süresi davranışı.
- [ ] Demo/local storage ile API verisinin karışmasını engelle.
- [ ] Modülleri kontrollü sırayla gerçek API'ye bağla; her modülde loading/error/empty/success durumlarını doğrula.
- [ ] Geliştirme ve preview ortamlarında açık demo etiketi ve güvenli fixture kullan.
- [ ] Geri dönüş/feature flag planı oluştur.

### 7.7 — Güvenlik, kalite ve yayın hazırlığı
- [ ] Yetkisiz erişim, IDOR, rol atlama ve tenant/veri izolasyonu testleri.
- [ ] API integration ve uçtan uca kritik kullanıcı akışları.
- [ ] Bağımlılık, secret, statik analiz ve güvenlik başlıkları denetimi.
- [ ] Backup/restore provası, migration rollback ve incident runbook.
- [ ] Staging kabul testi, production checklist ve yayın/geri alma planı.

---

## 4. Önerilen uygulama sırası

1. Keşif + ADR kararları.
2. Backend iskeleti + ortam/CI.
3. Veritabanı şeması + migration.
4. Kimlik doğrulama + sunucu tarafı yetki.
5. Müşteri ve ekip API'leri.
6. Proje/görev/dosya ilişkileri.
7. Teklif/sipariş/sözleşme akışları.
8. Destek, katalog ve içerik.
9. Bildirim, aktivite ve audit.
10. Frontend modül bağlantıları.
11. Güvenlik/E2E/yedekleme/staging kabulü.

Sıralama, keşif sonucunda bağımlılıklara göre güncellenebilir.

## 5. Mimari kararlar — henüz seçilmedi

| Karar alanı | Durum | Seçim kriterleri |
|---|---|---|
| Backend dili/framework | Bekliyor | Mevcut JS ekosistemiyle uyum, güvenlik, bakım kolaylığı |
| SQL veritabanı | Bekliyor | İlişkisel bütünlük, maliyet, yedekleme, sağlayıcı taşınabilirliği |
| ORM ve migration | Bekliyor | Şema güvenliği, migration geçmişi, test kolaylığı |
| API biçimi | Bekliyor | Sözleşme netliği, doğrulama, frontend entegrasyonu |
| Auth/oturum | Bekliyor | Güvenli cookie/session, parola sıfırlama, MFA yol haritası |
| Hosting/runtime | Bekliyor | Mevcut Cloudflare Pages uyumu, backend runtime ve operasyon |
| Dosya depolama | Bekliyor | Özel erişim, maliyet, yaşam döngüsü, yedekleme |
| E-posta | Bekliyor | Teslim edilebilirlik, domain doğrulama, maliyet |
| İzleme/yedekleme | Bekliyor | Alarm, saklama süresi, restore provası |

Hiçbir sağlayıcı veya teknoloji, değerlendirme yapılmadan kesin karar kabul edilmez.

## 6. Kabul kriterleri

Faz 7 ancak aşağıdakiler kanıtlandığında kapatılır:
- [ ] Üretim benzeri ortamda çalışan backend ve SQL veritabanı.
- [ ] Migration ve geri yükleme provası başarılı.
- [ ] Yönetici/müşteri kimlik doğrulaması ve sunucu tarafı yetkilendirme testleri başarılı.
- [ ] Kritik modül API'leri entegrasyon testlerinden geçiyor.
- [ ] Tenant/veri izolasyonu ve yetkisiz erişim testleri başarılı.
- [ ] Dosya ve bildirim servisleri hata/tekrar deneme senaryolarıyla doğrulandı.
- [ ] Kritik frontend akışları uçtan uca test edildi.
- [ ] CI, staging ve production yayın/rollback prosedürleri belgeli.
- [ ] Güvenlik ve operasyon açıkları kayıt altına alındı; kritik/yüksek açık kalmadı.

## 7. Riskler ve açık konular

- Gerçek müşteri verisi kullanılacaksa KVKK, aydınlatma, saklama ve silme süreçleri ayrıca değerlendirilmelidir.
- Admin ve müşteri verilerinin birbirine karışması kritik güvenlik riskidir; her API kaynak bazlı yetkilendirme yapmalıdır.
- Frontend'deki local storage kayıtları gerçek veritabanına otomatik ve güvenli biçimde taşınmış sayılmaz; veri geçişi ayrı tasarlanmalıdır.
- Cloudflare Pages statik frontend dağıtımıdır; backend, SQL ve dosya depolama için uygun runtime/servis ayrıca seçilmelidir.
- Ödeme, e-fatura ve elektronik imza Faz 7'nin çekirdek kapsamına otomatik dahil değildir; ayrı karar ve mevzuat değerlendirmesi gerekir.

## 8. Çalışma ve onay ilkesi

- Hazırlık ve rutin geliştirme işleri toplu yürütülür; her küçük adımda onay istenmez.
- Teknoloji/sağlayıcı seçimi maliyet veya hesap gerektiriyorsa seçenekler ve etkileri raporlanır.
- Kullanıcının mevcut frontend-only prototip sınırı korunur; backend'e geçiş, Faz 7 kapsamının açıkça başlatılmasıyla yapılır.
- `main` dalına merge öncesinde kullanıcıdan açık onay alınır.
