# Masaüstü etkileşim ve yerleşim düzeltmeleri

## Kapsam
- Global arama: `/` ve `Ctrl + /` kısayolları; eski `Ctrl/⌘ + K` davranışı kaldırıldı.
- Navbar arama kutusu ile müşteri girişi aksiyonları arasına mesafe eklendi; arama kutusu yatayda 5 px genişletildi.
- Gizlilik tercihleri sol alt köşede, klavye kısayollarının üstüne taşındı; iki kontrolün köşe yarıçapları eşitlendi.
- Footer'a geçici YouTube, WhatsApp ve Instagram bağlantıları ile GİB ve DMCA resmî bağlantıları eklendi. Sosyal bağlantılar geçici/genel platform hedefleridir.
- Gövde metni ve küçük açıklamalarda responsive okunurluk artışı uygulandı.
- CRM simülatörü, teknoloji mimarisi ve otomasyon akışı ekranlarına `/calismalar` dönüş bağlantısı eklendi.
- Hareket tercihi artık işletim sisteminin azaltılmış hareket ayarı nedeniyle bütün animasyonları zorunlu olarak kilitlemiyor; site içinden açıkça tam animasyon veya azaltılmış hareket seçilebiliyor. Bileşen bazlı erişilebilir reduced-motion kuralları korunuyor.

## Doğrulama
- Kod değişiklikleri ayrı dalda tutuluyor.
- CI, lint, test ve production build sonuçları PR kontrollerinden sonra kaydedilecek.
- Gerçek cihaz görsel kontrolü henüz yapılmadı.
