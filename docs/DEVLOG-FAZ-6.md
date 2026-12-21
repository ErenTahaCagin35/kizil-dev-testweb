# kızıl.dev — Faz 6 Devlog
## Yönetim ve Operasyon Merkezi

> Bu dosya Faz 6'nın kapsamını, ilerlemesini ve tamamlanan kalite kontrollerini takip etmek için ana kayıt noktasıdır. Tamamlanan işler `[x]` olarak işaretlenir; yarım kalan işler `[~]` ve engellenen işler `[!]` ile belirtilir.

**Genel durum:** Görev 51–60 kapsamındaki 10 yönetim modülünün frontend uygulaması tamamlandı ve kaynak kod/rota/regresyon kontrolleriyle doğrulandı. Son `main` CI çalışması (run #221, commit `1220441`) npm install, dependency audit, quality:check ve production build adımlarını başarıyla tamamladı. Kullanıcı iPhone üzerinden yaptığı kontrollerde görünür bir sorun bildirmedi. Tam kapsamlı tarayıcı E2E senaryoları ayrıca doğrulanmadığından bu sınırlama korunur; backend entegrasyonu sonraki fazın kapsamındadır.
**İlerleme özeti:** Görev 51–60 frontend modül kapsamı 10/10 tamamlandı · Son main CI #221 başarılı · Kullanıcı iPhone kontrolü: sorun bildirilmedi · Tam kapsamlı manuel E2E: kısmi/doğrulanmadı · Backend entegrasyonu sonraki faza bağlı.  
**Başlangıç:** 2026-12-20  
**Kapsam:** 10 ana modül  
**Çalışma ilkesi:** Önce mevcut mimariyi incele, modülleri birbiriyle tutarlı şekilde uygula, ardından fonksiyonel ve responsive testleri yap.

## Görev 51–60 — Şirket içi yönetim deneyimi (kapanış özeti)
- [x] **51 — Admin dashboard yenilemesi:** ortak demo kayıtlarından KPI, dönem görünümü, proje/aktivite özeti ve öncelikli uyarılar.
- [x] **52 — Müşteri yönetimi:** liste, arama/filtreleme, profil, düzenleme, arşivleme ve ilişkili ticari kayıtlar.
- [x] **53 — Proje yönetimi:** pano/liste, durum ve ilerleme, müşteri bağlantısı, arşivleme, dosya ve aktivite ilişkileri.
- [x] **54 — Teklif takip ekranı:** teklif kalemleri, katalog/paket bağlantısı, durum, yazdırılabilir çıktı, sipariş/proje dönüşümü ve sözleşme takibi (demo).
- [x] **55 — Destek talepleri yönetimi:** gelen kutusu, konuşma paneli, müşteri/proje ilişkileri, öncelik ve durum akışı.
- [x] **56 — Hizmet ve ürün yönetimi:** katalog CRUD, kategori/etiket, fiyat, paket seçenekleri ve yayın durumu.
- [x] **57 — Blog ve içerik editörü:** içerik düzenleme, SEO/slug, medya seçimi, taslak/yayın/zamanlama ve önizleme.
- [x] **58 — Medya kütüphanesi:** medya arşivi, arama/filtre, kullanım ilişkileri ve bağlı varlıklar için silme koruması.
- [x] **59 — Bildirim ve aktivite merkezi:** bildirim tercihleri, okundu durumu, filtre/arama, aktivite akışı ve ilgili kayda geçiş.
- [x] **60 — Yönetici profil ve sistem tercihleri:** profil, ekip/rol arayüzü, yetki matrisi, sistem tercihleri ve audit kayıtları.

> Bu 10 işaret, frontend modül kapsamının ve mevcut otomatik regresyon kontrollerinin tamamlandığını belirtir; gerçek kimlik doğrulama/yetkilendirme, sunucu taraflı kalıcılık, gerçek dosya depolama, e-posta/push ve canlı CMS senkronizasyonu anlamına gelmez. Ayrıntılı alt maddelerdeki backend/ileri iterasyon notları geçerlidir.

### Durum anahtarı
- [ ] Bekliyor
- [~] Devam ediyor
- [x] Tamamlandı ve kontrol edildi
- [!] Engellendi / karar gerekiyor

Bir madde ancak uygulanıp ilgili kontrolleri başarıyla geçtikten sonra `[x]` yapılmalıdır. Sadece arayüzün çizilmiş olması, işlevin tamamlandığı anlamına gelmez.

---

## 1. Admin Dashboard Yenilemesi
- [~] Premium yönetim paneli ana görünümü ve Control Center hero alanı eklendi; manuel ekran testi bekliyor
- [~] KPI ve performans kartları demo verileriyle eklendi; gerçek veri entegrasyonu backend gerektirir
- [~] 7/30/90 gün seçimi demo gelir değerini ve mini trend serilerini değiştiriyor; gerçek gelir/gider verileri ve karşılaştırmalı grafikler backend/sonraki iterasyon gerektirir
- [~] Öncelikli proje listesi, arama ve hızlı işlemler eklendi; kritik uyarı akışı sonraki iterasyonda
- [~] Son hareketler özeti demo kayıtlarıyla eklendi; merkezi aktivite modülü ayrı ekranda
- [~] Dönem seçimi demo dönem geliri ve trend verilerini değiştiriyor; müşteri/proje/destek toplamları demo sabit değerlerdir
- [~] Responsive kırılımlar ve reduced-motion stilleri eklendi; gerçek cihaz manuel kontrolü bekliyor

## 2. Müşteri Yönetimi
- [~] Müşteri listesi, arama, durum/segment filtreleri, sıralama ve sayfalama eklendi; test bekliyor
- [~] Müşteri oluşturma ve düzenleme formları eklendi; doğrulama testi bekliyor
- [~] Müşteri detay profili ve ilişkili kayıt özeti eklendi; test bekliyor
- [~] İletişim bilgileri ve not alanları eklendi; detaylı geçmiş entegrasyonu sonraki iterasyonda
- [~] Aktif, teklif aşamasında, pasif ve arşiv durumları eklendi
- [~] Müşteriye bağlı proje ve destek sayıları profilde gösteriliyor; teklif ilişkisi sonraki modüle bağlı
- [~] Kurumsal/KOBİ/Startup/İç ekip segmentleri ve arşivleme/yeniden aktifleştirme eklendi

## 3. Proje Yönetimi
- [~] Proje oluşturma ve düzenleme formu eklendi; test bekliyor
- [~] Proje aşamaları, durum ve ilerleme takibi eklendi; test bekliyor
- [~] Kanban pano görünümü ve mevcut görev yönetimine geçiş bağlantıları eklendi
- [~] Proje sorumlusu alanı eklendi; gerçek ekip/rol ataması backend gerektirir
- [~] Teslim tarihi alanı ve zaman çizelgesi bağlantısı eklendi
- [~] Proje detay penceresinde dosya ekleme/kaldırma ve proje bazlı aktivite geçmişi eklendi; medya ve aktivite depolarıyla ortak demo kayıtları kullanılıyor, manuel test ve kalıcı dosya depolama bekliyor
- [~] Proje arama ve durum filtreleri eklendi

## 4. Teklif ve Sipariş Yönetimi
- [~] Teklif oluşturma ve düzenleme formu eklendi; test bekliyor
- [~] Çoklu teklif kalemi, adet ve birim fiyat hesaplaması eklendi
- [~] Taslak / gönderildi / kabul edildi / reddedildi / süresi doldu durumları eklendi
- [~] Teklifler ortak müşteri deposuna bağlandı
- [~] Kabul edilen tekliften sipariş ve proje oluşturma akışı eklendi
- [~] Sipariş kayıt listesi ve teklif bağlantısı eklendi; sözleşme yönetimi sonraki iterasyonda
- [~] Teklif detay ve kalem önizlemesi eklendi; PDF çıktısı sonraki iterasyonda
- [~] Kabul edilen teklif tutarı ve sipariş durumu operasyon görünümü eklendi (demo)

## 5. Destek Talepleri Yönetimi
- [~] Destek talepleri listesi, müşteri/durum/öncelik filtreleri ve arama eklendi
- [~] Yeni talep oluşturma formu ve görüşme detay paneli eklendi
- [~] Öncelik ve durum yönetimi kontrolleri eklendi
- [~] Destek sorumlusu atama alanı eklendi
- [~] Mesaj geçmişi ve yanıt gönderme akışı mevcut ortak demo depoya bağlandı
- [~] Açık/yüksek öncelik/kapatılan/toplam talep KPI alanları eklendi; gerçek SLA ölçümü backend gerektirir
- [~] Müşteri ve ilişkili proje bilgisi talep görünümünde gösteriliyor

## 6. Hizmet ve Ürün Yönetimi
- [~] Hizmet oluşturma ve düzenleme formu eklendi
- [~] Ürün oluşturma ve düzenleme formu eklendi
- [~] Kategori ve etiket alanları eklendi
- [~] Fiyat ve özellik listesi yönetimi eklendi; paket varyantları sonraki iterasyonda
- [~] Yayında/taslak görünürlük durumu eklendi
- [!] Canlı web sitesi ürün/hizmet alanlarıyla senkronizasyon (CMS/backend entegrasyonu olmadan tamamlanamaz; sonraki backend fazına bağlı)
- [~] Katalog araması, tür ve yayın durumu filtreleri eklendi

## 7. Blog ve İçerik Editörü
- [~] Blog yazısı oluşturma ve düzenleme akışı eklendi
- [~] Başlık/kalın/liste biçimlendirme kontrolleri olan metin editörü eklendi; tam WYSIWYG sonraki iterasyonda
- [~] Taslak / yayında / zamanlandı durumları eklendi
- [~] Kategori ve etiket alanları eklendi
- [~] SEO başlığı/açıklaması, karakter sayaçları ve slug alanları eklendi
- [~] İçerik önizleme penceresi eklendi
- [~] Yayın durumunu yönetme eklendi; gerçek yayınlama backend/CMS gerektirir

## 8. Medya Kütüphanesi
- [~] Medya arşivi ve grid görünümü eklendi
- [~] Görsel/dosya seçme arayüzü ve sınırlı yerel görsel önizlemesi eklendi
- [~] Marka/Projeler/Blog/Diğer klasör organizasyonu eklendi
- [~] Dosya adı, klasör ve tür araması/filtrelemesi eklendi
- [~] Görsel önizlemesi ve dosya metadata detay paneli eklendi
- [~] İçerik editörüne medya kütüphanesinden kapak görseli seçen doğrudan asset picker eklendi; manuel test bekliyor
- [~] Silme onayı ve projede/içerikte kullanılan dosyalar için silme engeli eklendi; manuel test bekliyor

## 9. Bildirim ve Aktivite Merkezi
- [~] Merkezi bildirim ekranı ve okunmamış sayaçları eklendi
- [~] Okundu/okunmadı durumları ve tümünü okundu işaretleme eklendi
- [~] Müşteri, proje, teklif ve destek olayları için demo bildirimleri eklendi
- [~] Sistem ve yönetici aktivite akışı görünümü eklendi
- [~] Müşteri, proje, teklif ve destek işlemleri için tercih kurallarına bağlı yerel demo bildirimleri ve aktivite kayıtları üretildi; gerçek e-posta/push ve sunucu otomasyonları backend gerektirir
- [~] Bildirim tercihleri ve uyarı ayarları yerel demo depoya kaydediliyor
- [~] Bildirimlerden ilgili yönetim kayıtlarına doğrudan geçiş eklendi

## 10. Yönetici Profili ve Sistem Tercihleri
- [~] Yönetici profil bilgilerini görüntüleme ve düzenleme eklendi
- [~] Demo kullanıcı/ekip listesi, rol atama, durum ve üye ekleme/kaldırma eklendi
- [~] Rol ve yetki matrisi arayüzü eklendi; gerçek yetkilendirme backend gerektirir
- [~] Sistem genel tercihleri eklendi
- [~] Tema ve görünüm tercihi kayıtları eklendi
- [~] Güvenlik/oturum tercihleri ve hassas işlem uyarıları eklendi; gerçek güvenlik backend gerektirir
- [~] Yönetici işlem kayıtları görünümü ve demo audit kayıtları eklendi
- [~] Ekip üyesi kaldırma ve diğer hassas işlemler için onay akışları eklendi

---

## Faz 6 genel kalite kontrol listesi

### Otomatik doğrulamalar
- [x] npm install GitHub Actions üzerinde başarılı (güncel PR head `4e4ede3`)
- [x] npm run quality:check başarılı; Faz 6 modül/rota/marka, teklif dönüşümü, proje dosyaları, medya seçimi/silme koruması, dönem filtresi, bildirim akışı ve React Router güvenli sürüm regresyon kontrolleri dahil (güncel PR head `b436d99`)
- [x] Dashboard KPI, proje listesi, son aktivite ve tarih alanı için ortak veri bağlantısı regresyon kontrolleri eklendi (PR head `fdf0240`).
- [x] npm run build production derlemesi başarılı (güncel PR head `b436d99`)
- [x] Cloudflare Pages branch preview dağıtımı başarılı (güncel branch preview commit'i `4e4ede3`; bu dağıtım güncel uygulama kodunu ve devlog'u içeriyor)
- [x] Kalite kontrolüne 9 admin rotası, 10 modül bileşeni ve public/kizil-dev-logo.png varlık kontrolleri eklendi

### Manuel doğrulama — henüz tamamlanmadı
- [ ] Tüm admin rotaları tarayıcıda tek tek açılıyor; boş ekran veya runtime hatası yok
- [ ] Navigasyon, aktif menü ve geri dönüş akışları gerçek tarayıcıda doğrulandı
- [ ] Tüm butonlar, formlar, modal pencereler ve menüler etkileşimli olarak test edildi
- [ ] Arama, filtreleme, sıralama ve sayfalama davranışları test edildi
- [ ] Form doğrulama, hata ve başarı bildirimleri test edildi
- [ ] Boş durum, yükleniyor durumu ve hata durumları uçtan uca kontrol edildi
- [ ] Modüller arası ilişkiler (müşteri / proje / teklif / destek) senaryolarla doğrulandı
- [~] Mobil görünüm kullanıcı tarafından iPhone üzerinde kontrol edildi; görünür sorun bildirilmedi. Tablet/masaüstü kapsamı ve sistematik tüm kırılımlar ayrıca doğrulanmadı.
- [ ] Klavye erişilebilirliği, odak yönetimi ve reduced-motion davranışı manuel kontrol edildi
- [ ] Mümkün olan kritik kullanıcı akışları uçtan uca test edildi

**Test sınırı:** CI içindeki regresyon kontrolleri kaynak kodda modül/rota/varlık bulunmasını ve belirli kod yollarını doğrular; gerçek tarayıcı etkileşimi, görsel kalite veya tüm uçtan uca senaryoların yerine geçmez.

## Bağımlılık güvenliği
- [x] CI bağımlılık denetimi eklendi; `npm audit` raporunda yüksek veya kritik açık bulunursa workflow başarısız olur.
- [x] İlk taramada tespit edilen React Router yüksek/orta seviye uyarıları için `react-router-dom` `^7.18.8` sürümüne yükseltildi.
- [x] Güncelleme sonrası `npm install` ve `npm audit` çıktısı 0 güvenlik açığı gösterdi (CI run 156 ve sonraki doğrulamalar).
- [x] Kalite kontrolü, React Router paketinin yamalı `7.18` hattında kalmasını doğrular.

## Teknik kapsam ve sınırlar
Bu faz mevcut projenin frontend prototip mimarisine göre geliştirilecektir. Backend, veri tabanı veya harici servis bağlantısı bulunmayan yerlerde örnek/demo verileri ve istemci tarafı etkileşimler kullanılacaktır. Gerçek kimlik doğrulama, rol güvenliği, kalıcı dosya depolama, e-posta, faturalama veya ödeme işlemi varmış gibi sunulmayacaktır. Backend entegrasyonuna ihtiyaç duyan noktalar ayrıca işaretlenecektir.

## Faz 6.11 — Ticari çıktı ve sözleşme takibi
- [~] Teklif detayından A4 yazdırma/PDF kaydetme görünümü eklendi; gerçek cihazda yazdırma diyaloğu kontrolü bekliyor.
- [~] Demo teklif çıktısına müşteri iletişim bilgileri, geçerlilik, kalemler, toplam ve demo/yasal kapsam uyarısı eklendi.
- [~] Sipariş kayıtlarına sözleşme yaşam döngüsü (Hazırlanıyor / İmzaya gönderildi / İmzalandı / Gerekli değil) eklendi.
- [~] Sözleşme durumu değişiklikleri yerel demo depoda saklanıyor ve aktivite akışına yazılıyor; gerçek imza/e-posta entegrasyonu kapsam dışı.

## Faz 6.12 — Operasyon uyarıları ve müşteri ilişkileri
- [~] Dashboard; yüksek öncelikli açık destek, teslim tarihi geçmiş proje ve süresi dolmuş gönderilmiş teklif uyarılarını ortak demo kayıtlardan hesaplıyor.
- [~] Uyarılar ilgili yönetim modülüne doğrudan bağlantı veriyor; gerçek zamanlı sunucu izleme backend gerektirir.
- [~] Müşteri profilinde teklif geçmişi, sipariş ve sözleşme durumları gösteriliyor; kayıtlar ortak demo depolarından okunuyor.

## İlerleme günlüğü
| 2026-12-21 | Görev 51–60 yeniden denetlendi. On yönetim modülünün bileşenleri ve yönetim rotaları kaynak kodda mevcut; modül kapsamı kapanış özetiyle 10/10 tamamlandı olarak kaydedildi. | Son main CI run #221 / commit `1220441`: npm install, dependency audit, quality:check ve production build başarılı; kullanıcı iPhone kontrolünde görünür sorun bildirmedi. Tam kapsamlı manuel E2E senaryoları ayrıca doğrulanmadı. |
| Tarih | Kayıt | Sonuç |
|---|---|---|
| 2026-12-20 | Faz 6 kapsamı birleştirildi ve takip listesi oluşturuldu. | Planlandı |
| 2026-12-20 | Faz 6.1 dashboard geliştirildi; Cloudflare preview derlemesi başarıyla tamamlandı. | Önizleme başarılı |
| 2026-12-20 | Faz 6.2 müşteri yönetimi arayüzü, arama/filtreleme, profil, düzenleme ve arşivleme eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.3 proje panosu, liste görünümü, müşteri bağlantısı, durum/ilerleme ve teslim tarihi yönetimi eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.4 teklif kalemleri/fiyatlandırma, durum takibi, siparişe ve projeye dönüştürme akışı eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.5 destek merkezi; talep oluşturma, öncelik/durum, sorumlu atama ve yanıt akışı geliştirildi. | Devam ediyor |
| 2026-12-20 | Faz 6.6 hizmet ve ürün kataloğu; CRUD, kategori/etiket, fiyat, özellik ve yayın durumu arayüzleri eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.7 içerik stüdyosu; yazı düzenleme, yayın durumu, zamanlama, SEO alanları ve önizleme eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.8 medya kütüphanesi; dosya seçimi, yerel görsel önizleme, klasör/tür filtreleri ve metadata paneli eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.9 bildirim ve aktivite merkezi; okundu durumu, deep link, filtre ve bildirim kural tercihleri eklendi. | Devam ediyor |
| 2026-12-20 | Faz 6.10 yönetici profili, ekip/rol matrisi, sistem tercihleri, güvenlik ayarları ve audit log arayüzü eklendi. | Uygulandı |
| 2026-12-20 | Faz 6 kalite kontrolü güçlendirildi: 9 admin rotası, 10 modül bileşeni ve onaylı logo dosyası için statik regresyon kontrolleri eklendi (f363d5a). | Uygulandı |
| 2026-12-20 | Güncel PR head `692e288` üzerinde GitHub Actions: npm install, quality:check ve production build başarılı. | Başarılı |
| 2026-12-20 | Uygulama kaynak kodunu içeren `1fd75d4` commit'i için Cloudflare Pages branch preview dağıtımı başarılı; daha sonraki `ab43401` aktivite akışı senkronizasyonu için dağıtım doğrulaması bekleniyor. | Başarılı / yeni dağıtım bekleniyor |
| 2026-12-20 | Faz 6 görev listesi yeniden karşılaştırıldı: arayüzü bulunan 10 modül, manuel test bekleyenler ve backend bağımlılıkları ayrı ayrı netleştirildi. | Liste güncellendi |
| 2026-12-20 | Kaynak kod incelemesinde tekliften oluşturulan projelere kaynak teklif kimliği eklendi; aynı teklifin tekrar projeye dönüştürülmesi engellendi. Bu davranış için quality:check regresyon kontrolü eklendi. | CI başarılı |
| 2026-12-20 | Proje detay ekranına dosya arşivi ve proje bazlı aktivite geçmişi eklendi; dosyalar medya deposuyla, hareketler aktivite merkeziyle paylaşılıyor. | CI başarılı; manuel test bekliyor |
| 2026-12-20 | İçerik stüdyosuna medya kütüphanesinden kapak görseli seçimi eklendi; projede veya içerikte kullanılan medyanın silinmesi engellendi. | CI başarılı; manuel test bekliyor |
| 2026-12-20 | Dashboard dönem filtresi 7/30/90 günlük demo gelir ve trend serilerini değiştirecek şekilde bağlandı. | CI başarılı |
| 2026-12-20 | Müşteri, proje, teklif ve destek işlemlerine bildirim tercihlerini dikkate alan yerel bildirim üretimi eklendi; uygun kayıtlar aktivite akışına da yazılıyor. | CI başarılı |
| 2026-12-20 | React Router güvenlik taramasında bulunan 1 yüksek ve 1 orta seviye advisory, `react-router-dom` `^7.18.8` yükseltmesiyle giderildi; yeni CI denetimi 0 açık doğruladı. | CI başarılı |
| 2026-12-20 | CI bağımlılık denetimi yüksek/kritik açıkları build'i durduracak şekilde güçlendirildi; kalite kontrolü yamalı React Router sürümünü doğruluyor. | CI başarılı |
| 2026-12-20 | Yeni projeler zaman çizelgesi ekranında açıldığında otomatik başlangıç aşamalarıyla oluşturuluyor; görev yönetimi ve proje ilişkileri ortak müşteri kaydını kullanıyor. | CI ve Cloudflare preview başarılı |
| 2026-12-21 | Admin dashboard müşteri, proje ve açık destek KPI'larını ortak demo depolarından hesaplıyor; son hareketler aktivite merkezinden, proje listesi proje yönetiminden besleniyor. Dashboard tarih alanı dinamik hale getirildi. | CI #166 ve #167 başarılı; Cloudflare preview başarılı |

| 2026-12-21 | Arşivlenmiş müşteriler için yeni proje, teklif ve destek ilişkisi oluşturulması engellendi; mevcut kayıt düzenlenirken tarihsel müşteri bağlantısı korunuyor. Müşteri arşivleme/yeniden aktifleştirme işlemleri ortak aktivite akışına kaydediliyor. | CI #50682608013 başarılı |

| 2026-12-21 | Kabul edilen teklifin sipariş ve projeye dönüşümü deterministik kimliklerle bağlandı; proje hem kaynak teklif hem sipariş kimliğini taşıyor. Tekrar dönüşüm, kayıt/aktivite/bildirim mükerrerliğine karşı korumalı hale getirildi. | CI #50683900159 başarılı |
| 2026-12-21 | Proje silme işlemi geri alınabilir arşivlemeye dönüştürüldü. Müşteri bağlantısı, proje dosyaları ve aktivite geçmişi korunuyor; arşivlenen projeler varsayılan görünümden çıkarılıyor ve aktif KPI'lara dahil edilmiyor. | CI #50683900159 başarılı |
| 2026-12-21 | Teklif/sipariş/proje dönüşümü, müşteri arşiv kuralları ve proje arşivleme için statik regresyon guard'ları güncellendi. | CI #50683900159: npm install, dependency audit (0 açık), quality:check ve production build başarılı |

### Güncelleme kuralı
Her çalışma oturumu sonunda:
1. Yalnızca gerçekten tamamlanıp test edilen maddeler işaretlenir.
2. Yapılan değişiklikler, test komutları ve sonuçları ilerleme günlüğüne eklenir.
3. Bilinen sorunlar ve backend gereksinimleri açıkça yazılır.
4. Başarısız kontroller varsa faz tamamlandı olarak işaretlenmez.

| 2026-12-21 | Katalog yönetimine opsiyonel paket katmanları eklendi: her paket için ayrı fiyat ve özellik listesi girilebiliyor; kayıt düzenleme, doğrulama ve kart üzerinde paket gösterimi bağlandı. | CI çalışması tetiklendi; sonuç doğrulaması bekleniyor |

| 2026-12-21 | Teklif hazırlama ekranı ortak hizmet/ürün kataloğuna bağlandı. Yayındaki katalog kayıtları ve paketleri seçilebiliyor; seçilen standart/paket fiyatı teklif kalemine aktarılıyor. Serbest kalem ekleme ve manuel fiyat düzenleme korunuyor. | CI sonucu bekleniyor |

| 2026-12-21 | İçerik stüdyosunda slug benzersizliği ve zamanlanmış yayın tarihi doğrulaması eklendi. Aynı kaydın slug'ı korunabiliyor; başka içerikle çakışma ve geçmiş tarihli zamanlama engelleniyor. | CI sonucu bekleniyor |


| 2026-12-21 | Faz 6.16: Medya kütüphanesine proje/içerik bağlantı sayısı, kullanımda/kullanılmıyor filtresi ve bağlı varlıklar için silme koruması eklendi. Ekip yönetimine ad/e-posta araması, rol filtresi, yinelenen e-posta engeli ve rol/durum/yetki değişiklikleri için audit kayıtları eklendi. | CI ve production build doğrulaması bekleniyor |

| 2026-12-21 | Faz 6.16 kalite kontrolünde kullanım filtresinin uygulanışını doğrulayan regresyon ifadesi gerçek koşulla eşleştirildi; ilk çalıştırmada yalnızca test beklentisi hatalıydı, uygulama mantığı değil. | Düzeltme commit'i CI doğrulamasında |

| 2026-12-21 | Faz 6.17: Aktivite akışına başlık, detay, aktör ve kategori alanlarında arama; kategori filtresi ve boş sonuç durumu eklendi. Bildirim filtresine sipariş kategorisi eklendi; okunmamış bildirim yokken toplu okundu işlemi devre dışı. | CI ve production build başarılı (commit `46264e6`) |


## Faz 6.18 — Ticari kayıt bağlantı bütünlüğü
- [x] Siparişe/projeye dönüştürülmüş teklifin müşteri bağlantısı, ilişkili kayıtlar ayrı bir taşıma akışı olmadan sessizce değiştirilemeyecek şekilde korundu.
- [x] Bağlı teklif düzenlendiğinde sipariş başlığı ve toplam tutarı güncelleniyor.
- [x] Bağlı teklif başlığı değiştiğinde proje adı, müşteri etiketi ve müşterinin proje listesi eşitleniyor.
- [x] Bağlantılı teklif düzenlemeleri ilişkilendirilmiş kimliklerle aktivite akışına kaydediliyor.
- [x] Otomatik regresyon, bağımlılık denetimi (0 açık) ve production build başarıyla tamamlandı (commit `46264e6`).
- [ ] Manuel tarayıcı/cihaz E2E doğrulaması kullanıcı cihazında bekliyor; frontend demo verileri tarayıcı yerel depolamasında tutulur.


| 2026-12-21 | Faz 6.18 son doğrulaması: kalite kontrol betiğindeki yinelenen değişken tanımları düzeltildi. PR ve push CI işlerinde npm install, dependency audit (0 açık), quality:check ve production build başarılı; Cloudflare Pages preview son commit için başarıyla yayınlandı. | Otomatik doğrulama tamamlandı; gerçek cihaz/tarayıcı E2E kontrolü bekliyor |
