# Faz 9 — Kızıl.dev'e Özgü Deneyimler

**Çalışma dalı:** `phase-9-brand-experience`  
**Başlangıç noktası:** `main` — `49899fc24b63000f54b0bb12f8d998113b461f5c`  
**Kapsam:** Görev 91–105  
**Teknik sınır:** Yalnızca React/Vite frontend. Backend, API, SQL/veritabanı, gerçek telemetri, kimlik doğrulama veya harici servis entegrasyonu eklenmeyecek.

## Amaç

Kızıl.dev'i hazır kurumsal şablonlardan ayrıştıran; teknoloji, mühendislik yaklaşımı ve marka karakterini etkileşimli deneyimlerle anlatan özgün bir dijital stüdyo deneyimi oluşturmak.

## Görev listesi

### Kızıl.dev'e özgü ana deneyimler · 91–100

- [ ] **91 — Developer Mode:** Ziyaretçinin teknoloji yığınını, arayüz bileşenlerini ve ürün geliştirme yaklaşımını keşfedebileceği etkileşimli geliştirici alanı. Gerçek olmayan canlı sistem/performans verisi gösterilmeyecek.
- [ ] **92 — İnteraktif teknoloji duvarı:** Teknoloji ve yetkinlikleri kategorilere göre filtrelenebilen, seçildiğinde açıklama ve kullanım bağlamı gösteren görsel keşif alanı.
- [ ] **93 — How We Build geliştirme süreci animasyonu:** Keşif, strateji, tasarım, mühendislik, test ve yayın adımlarını akış halinde anlatan erişilebilir animasyonlu süreç.
- [ ] **94 — Kızıl.dev dijital manifesto:** Marka inancını, misyonunu, vizyonunu ve üretim ilkelerini editoryal bir dijital deneyimde sunma.
- [ ] **95 — Marka hikâyesi ve zaman çizelgesi:** Kızıl.dev'in oluşumunu ve ürün yolculuğunu doğrulanmış kilometre taşlarıyla anlatma; gelecek hedeflerini gerçekleşmiş gibi sunmama.
- [ ] **96 — Özgün teknoloji arka planları:** CSS/SVG tabanlı, performans dostu ve responsive görsel atmosferler; hareket azaltma tercihine saygı.
- [ ] **97 — Ürünlere özel görsel kimlikler:** SahaLink, RENEK ve Kızıl Intelligence için birbirinden ayrışan renk, tipografi, görsel motif ve ürün anlatımı. RENEK'in kızıl.dev alt markası olduğu korunacak.
- [ ] **98 — Dinamik marka sloganları:** Ana mesajı destekleyen bağlama uygun slogan rotasyonu; okunabilirlik ve reduced-motion desteği.
- [ ] **99 — Özel mikro etkileşim kütüphanesi:** Tekrar kullanılabilir hover, focus, durum geçişi, kart ve buton mikro etkileşimleri.
- [ ] **100 — Gelişmiş animasyonlu site kapanışı:** Footer alanını markanın dijital hikâyesini tamamlayan güçlü, hafif ve erişilebilir kapanış deneyimine dönüştürme.

### Ek önerilen deneyimler ve kalite · 101–105

- [ ] **101 — Ürün ekosistemi haritası:** Kızıl.dev, SahaLink, RENEK ve Kızıl Intelligence arasındaki ilişkiyi etkileşimli ve anlaşılır biçimde gösterme.
- [ ] **102 — Design System Explorer:** Renk, tipografi, bileşen, durum ve boşluk sistemini canlı örneklerle gösteren marka arayüz laboratuvarı.
- [ ] **103 — Hareket ve görünüm tercihleri:** Kullanıcının animasyon yoğunluğunu azaltabilmesini sağlayan erişilebilir kontrol; işletim sistemi reduced-motion tercihi öncelikli.
- [ ] **104 — Keşif odaklı klavye etkileşimleri:** Komut menüsü ve klavye kısayollarıyla yeni deneyimlere erişim; mevcut kısayollarla çakışma olmayacak.
- [ ] **105 — Faz 9 deneyim kabul paketi:** Mobil/tablet/masaüstü, klavye, ekran okuyucu, reduced-motion, performans, route metadata ve regresyon testleri.

## Uygulama sırası

1. **Grup A (91–93):** Developer Mode, teknoloji duvarı ve How We Build deneyimi.
2. **Grup B (94–98):** Manifesto, hikâye, görsel atmosferler, ürün kimlikleri ve dinamik sloganlar.
3. **Grup C (99–105):** Mikro etkileşim sistemi, site kapanışı, ekosistem haritası, design system ve kabul testleri.

## Tasarım ve mühendislik ilkeleri

- Mevcut kızıl.dev tasarım dili korunacak: midnight navy taban, kontrollü mavi-mor-pembe vurgular, yüksek kontrastlı tipografi ve premium/minimal kompozisyon.
- RENEK için Terra 2.0 amber/turuncu kimliği; SahaLink ve Kızıl Intelligence için kendi ayrışan ürün kimlikleri kullanılacak.
- Yeni rotalar mümkün olduğunda lazy-load edilecek; ana bundle gereksiz büyütülmeyecek.
- Etkileşimler gerçek kullanıcı girdisine dayanacak; dekoratif animasyonlar içerik erişimini engellemeyecek.
- Tüm kontroller klavye ile kullanılabilir olacak; görünür focus, semantik HTML ve reduced-motion desteği sağlanacak.
- Gerçek müşteri, kullanıcı, performans veya sistem durumu verisi uydurulmayacak. Demo/temsili içerik açıkça etiketlenecek.
- Her grup sonrası lint, birim testleri, kalite kontrolü, production build, bundle raporu ve uygun E2E kontrolleri çalıştırılacak.
- Yalnızca uygulanıp doğrulanan görevler tamamlandı olarak işaretlenecek.
- `main` dalına merge için kullanıcıdan açık onay alınacak.

## Faz 9 dışında

Backend, API, veritabanı, gerçek kullanıcı hesabı/rol yönetimi ve Kızıl Control bu fazın kapsamında değildir. Kızıl Control ayrı repository, backend, veritabanı ve altyapı kararı doğrultusunda mevcut fazlar tamamlandıktan sonra ele alınacaktır.
