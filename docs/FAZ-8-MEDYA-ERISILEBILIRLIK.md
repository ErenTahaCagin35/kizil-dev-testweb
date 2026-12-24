# Faz 8 — Medya ve içerik erişilebilirliği kabul standardı

Bu kontrol listesi görev 90 için frontend yayın standardıdır. Mevcut blog görselleri CSS tabanlı dekoratif kompozisyonlardır; içerik anlamı taşımadıkları için ekran okuyuculardan gizlenir. Yeni gerçek medya eklenirken aşağıdaki kurallar uygulanır.

## Görsel ve video kuralları
- Bilgi taşıyan her görsel, görselin amacını ve bağlamını anlatan kısa, özgün Türkçe alt metni taşır.
- Yalnızca dekoratif görseller alt="" kullanır ve uygun biçimde yardımcı teknolojilerden gizlenir.
- İçerik görselleri width ve height veya eşdeğer aspect-ratio alanıyla yer ayırır; CLS riski azaltılır.
- Ekran dışındaki görseller loading="lazy", decoding="async" ile yüklenir. İlk görünümdeki LCP görseli lazy-load edilmez.
- Responsive görsellerde srcSet ve sizes kullanılır; uygun modern formatlar ve sıkıştırma build/pipeline aşamasında sağlanır.
- Video içeriği yayımlanırsa senkronize altyazı (track kind="captions"), başlık ve metin alternatifi sunulur; otomatik oynatma kullanılmaz.
- Renk tek başına bilgi taşımaz; metin/ikon veya başka bir görsel işaretle desteklenir.

## Erişilebilirlik kontrolü
- Başlık seviyeleri sıralı, bağlantı metinleri hedefi açıklayıcı, form kontrolleri etiketli olmalıdır.
- Klavye odağı görünür; etkileşimler klavye ile kullanılabilir olmalıdır.
- Hareket azaltma tercihi desteklenmeli; zorunlu olmayan animasyonlar kapatılmalıdır.
- Metin kontrastı WCAG 2.2 AA hedeflerine göre kontrol edilmelidir.
- Her yeni medya için alt metin, altyazı, boyut, format ve yükleme stratejisi PR kontrolünden geçirilir.

## Kapsam sınırı
Bu fazda harici medya CDN'i, video barındırma servisi veya otomatik görsel optimizasyon servisi bağlanmaz. Mevcut blog kapakları CSS ile üretildiğinden ilave görsel dosyası ve ağ isteği oluşturmaz. Bu belge, yeni medya eklemelerinde uygulanacak kabul standardını tanımlar; tek başına tam WCAG veya hukuki uyumluluk sertifikası değildir.
