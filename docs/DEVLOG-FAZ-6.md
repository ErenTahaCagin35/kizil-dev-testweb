# kızıl.dev — Faz 6 Devlog
## Yönetim ve Operasyon Merkezi

> Bu dosya Faz 6'nın kapsamını, ilerlemesini ve tamamlanan kalite kontrollerini takip etmek için ana kayıt noktasıdır. Tamamlanan işler `[x]` olarak işaretlenir; yarım kalan işler `[~]` ve engellenen işler `[!]` ile belirtilir.

**Genel durum:** Devam ediyor  
**Başlangıç:** 2026-12-20  
**Kapsam:** 10 ana modül  
**Çalışma ilkesi:** Önce mevcut mimariyi incele, modülleri birbiriyle tutarlı şekilde uygula, ardından fonksiyonel ve responsive testleri yap.

### Durum anahtarı
- [ ] Bekliyor
- [~] Devam ediyor
- [x] Tamamlandı ve kontrol edildi
- [!] Engellendi / karar gerekiyor

Bir madde ancak uygulanıp ilgili kontrolleri başarıyla geçtikten sonra `[x]` yapılmalıdır. Sadece arayüzün çizilmiş olması, işlevin tamamlandığı anlamına gelmez.

---

## 1. Admin Dashboard Yenilemesi
- [ ] Premium yönetim paneli ana görünümünün yenilenmesi
- [ ] KPI ve performans göstergeleri
- [ ] Gelir, gider ve büyüme grafikleri
- [ ] Bekleyen işler, kritik uyarılar ve hızlı işlemler
- [ ] Son aktiviteler özeti
- [ ] Tarih aralığına göre filtreleme
- [ ] Mobil ve tablet dashboard düzeni

## 2. Müşteri Yönetimi
- [~] Müşteri listesi, arama, durum/segment filtreleri, sıralama ve sayfalama eklendi; test bekliyor
- [~] Müşteri oluşturma ve düzenleme formları eklendi; doğrulama testi bekliyor
- [~] Müşteri detay profili ve ilişkili kayıt özeti eklendi; test bekliyor
- [~] İletişim bilgileri ve not alanları eklendi; detaylı geçmiş entegrasyonu sonraki iterasyonda
- [~] Aktif, teklif aşamasında, pasif ve arşiv durumları eklendi
- [~] Müşteriye bağlı proje ve destek sayıları profilde gösteriliyor; teklif ilişkisi sonraki modüle bağlı
- [~] Kurumsal/KOBİ/Startup/İç ekip segmentleri ve arşivleme/yeniden aktifleştirme eklendi

## 3. Proje Yönetimi
- [ ] Proje oluşturma ve düzenleme
- [ ] Proje aşamaları ve ilerleme takibi
- [ ] Kanban panosu ve görev yönetimi
- [ ] Ekip / sorumlu atamaları
- [ ] Teslim tarihleri ve zaman çizelgesi
- [ ] Proje dosyaları ve aktivite geçmişi
- [ ] Proje filtreleri ve arama

## 4. Teklif ve Sipariş Yönetimi
- [ ] Teklif oluşturma ve düzenleme
- [ ] Teklif kalemleri, paketler ve fiyatlandırma
- [ ] Taslak / gönderildi / kabul edildi / reddedildi durumları
- [ ] Teklifin müşteriyle ilişkilendirilmesi
- [ ] Tekliften siparişe ve projeye geçiş
- [ ] Sözleşme ve sipariş takibi
- [ ] Teklif geçmişi ve çıktı / önizleme deneyimi
- [ ] Gelir, fatura ve ödeme durumları için operasyon görünümü (demo kapsamı)

## 5. Destek Talepleri Yönetimi
- [ ] Destek talepleri listesi
- [ ] Talep oluşturma ve detay görünümü
- [ ] Öncelik ve durum yönetimi
- [ ] Destek sorumlusu atama
- [ ] Mesajlaşma ve yanıt geçmişi
- [ ] Çözüm süresi ve performans göstergeleri
- [ ] Müşteri profili ve projelerle bağlantı

## 6. Hizmet ve Ürün Yönetimi
- [ ] Hizmet oluşturma ve düzenleme
- [ ] Ürün oluşturma ve düzenleme
- [ ] Kategori ve etiket yönetimi
- [ ] Fiyatlandırma, paket ve özellik yönetimi
- [ ] Yayın durumu ve görünürlük ayarları
- [ ] Web sitesindeki ürün / hizmet alanlarıyla bağlantı
- [ ] Liste arama, filtreleme ve sıralama

## 7. Blog ve İçerik Editörü
- [ ] Blog yazısı oluşturma ve düzenleme
- [ ] Zengin metin editörü
- [ ] Taslak / yayında / zamanlandı durumları
- [ ] Kategori ve etiket yönetimi
- [ ] SEO başlığı, açıklaması ve slug alanları
- [ ] İçerik önizleme
- [ ] Yayınlama ve yayın durumunu yönetme

## 8. Medya Kütüphanesi
- [ ] Medya arşivi ve liste / grid görünümleri
- [ ] Görsel ve dosya ekleme arayüzü
- [ ] Kategori ve klasör organizasyonu
- [ ] Arama ve filtreleme
- [ ] Medya önizleme ve dosya bilgileri
- [ ] Blog, ürün ve hizmet editörleriyle medya seçimi
- [ ] Silme ve kullanım kontrolü

## 9. Bildirim ve Aktivite Merkezi
- [ ] Merkezi bildirim ekranı
- [ ] Okundu / okunmadı durumları
- [ ] Proje, teklif ve destek olayları için bildirimler
- [ ] Sistem ve yönetici aktivite akışı
- [ ] Otomatik iş akışı / kural arayüzleri
- [ ] Bildirim tercihleri ve uyarı ayarları
- [ ] İlgili kayda bildirimden doğrudan geçiş

## 10. Yönetici Profili ve Sistem Tercihleri
- [ ] Yönetici profil bilgilerini görüntüleme ve düzenleme
- [ ] Kullanıcı ve ekip yönetimi
- [ ] Rol ve yetki matrisi arayüzü
- [ ] Sistem genel ayarları
- [ ] Tema ve görünüm tercihleri
- [ ] Güvenlik ve oturum ayarları
- [ ] Yönetici işlem kayıtları (audit log)
- [ ] Hassas işlemler için onay / uyarı akışları

---

## Faz 6 genel kalite kontrol listesi
- [ ] Tüm admin rotaları açılıyor; boş ekran veya runtime hatası yok
- [ ] Navigasyon, aktif menü ve geri dönüş akışları doğru
- [ ] Tüm butonlar, formlar, modal pencereler ve menüler çalışıyor
- [ ] Arama, filtreleme, sıralama ve sayfalama kontrolleri doğrulandı
- [ ] Form doğrulama, hata ve başarı bildirimleri doğrulandı
- [ ] Boş durum, yükleniyor durumu ve hata durumları tasarlandı
- [ ] Modüller arası ilişkiler tutarlı (müşteri / proje / teklif / destek)
- [ ] Mobil, tablet ve masaüstü görünümleri kontrol edildi
- [ ] Klavye erişilebilirliği ve reduced-motion davranışı kontrol edildi
- [ ] `npm run quality:check` başarılı
- [ ] `npm run build` başarılı
- [ ] Mümkün olan kritik kullanıcı akışları uçtan uca test edildi

## Teknik kapsam ve sınırlar
Bu faz mevcut projenin frontend prototip mimarisine göre geliştirilecektir. Backend, veri tabanı veya harici servis bağlantısı bulunmayan yerlerde örnek/demo verileri ve istemci tarafı etkileşimler kullanılacaktır. Gerçek kimlik doğrulama, rol güvenliği, kalıcı dosya depolama, e-posta, faturalama veya ödeme işlemi varmış gibi sunulmayacaktır. Backend entegrasyonuna ihtiyaç duyan noktalar ayrıca işaretlenecektir.

## İlerleme günlüğü
| Tarih | Kayıt | Sonuç |
|---|---|---|
| 2026-12-20 | Faz 6 kapsamı birleştirildi ve takip listesi oluşturuldu. | Planlandı |
| 2026-12-20 | Faz 6.1 dashboard geliştirildi; Cloudflare preview derlemesi başarıyla tamamlandı. | Önizleme başarılı |
| 2026-12-20 | Faz 6.2 müşteri yönetimi arayüzü, arama/filtreleme, profil, düzenleme ve arşivleme eklendi. Kalite kontrolü bekliyor. | Devam ediyor |

### Güncelleme kuralı
Her çalışma oturumu sonunda:
1. Yalnızca gerçekten tamamlanıp test edilen maddeler işaretlenir.
2. Yapılan değişiklikler, test komutları ve sonuçları ilerleme günlüğüne eklenir.
3. Bilinen sorunlar ve backend gereksinimleri açıkça yazılır.
4. Başarısız kontroller varsa faz tamamlandı olarak işaretlenmez.
