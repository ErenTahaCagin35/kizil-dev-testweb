# Yönetici ve müşteri paneli masaüstü düzenlemeleri

## Kapsam
- Sidebar masaüstünde viewport'a sabitlendi; menü öğeleri kendi alanında dikey kaydırılır.
- Geniş sidebar'da daraltma kontrolü korunur; daraltılmış durumda kontrol gizlenir ve marka logosuna tıklanarak menü genişletilir. Geniş durumdaki logo ana sayfa bağlantısını korur.
- Admin ve müşteri panellerinin ortak PortalLayout bileşeni üzerinden aynı sidebar iyileştirmelerini alması sağlandı.
- Sidebar öğelerinin fixed düzende yatay/dikey hizaları ve daraltılmış durumdaki aktif öğenin ölçüleri düzeltildi.
- Oturumu kapat kontrolünün hover, focus, radius ve ayırıcı boşlukları ortak tasarım diline uyarlandı.
- Hesap dropdown seçeneklerine tutarlı hover/focus durumları eklendi.
- Kısayol yardımının görünür tetikleyici etiketi ? olarak korunurken klavye tetikleyicisi * yapıldı.
- Gizlilik tercihleri arayüzü uygulama kabuğundan ve bileşen kaynağından tamamen kaldırıldı; böylece herkese açık sayfalar ve her iki panelde görünmez.
- Yönetici ve müşteri panellerinde navbar arama ve kısayol kontrolleri korunur.
- Mobil panel yerleşimi mevcut yatay gezinme davranışını korur.

## Doğrulama
- Otomatik CI kontrolleri bu commit sonrasında çalıştırılacak.
- Cloudflare Pages önizlemesi masaüstü ve mobil görsel kabul için kullanıcıya sunulacak.
- main dalına merge, kullanıcı önizlemeyi kabul edip açıkça onay vermeden yapılmayacak.
