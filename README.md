# Kızıl.dev — Frontend Prototype

React 18 + Vite tabanlı, mobil uyumlu Kızıl.dev web sitesi ve portal arayüzü.

## Gereksinimler
- Node.js 24.x
- npm 11.x (CI ile aynı sürüm ailesi)

## Yerel çalıştırma
```bash
npm ci
npm run dev
```
Vite'ın yazdırdığı yerel adresi açın.

## Kalite ve testler

Bağımlılık kurulumu lockfile üzerinden tekrarlanır:

```bash
npm ci
npm run smoke:dev
npm run security:scan
npm run depcheck
npm run lint
npm run css:audit
npm run dup:audit
npm test
npm run quality:check
npm run build
npm run bundle:report
npx playwright install chromium
npm run test:e2e
```

- `npm run smoke:dev`: Vite geliştirme sunucusu, SPA derin rota fallback'i ve modül MIME türünü doğrular.
- `npm run security:scan`: kaynak ve yapılandırma dosyalarında yüksek güvenli gizli anahtar/token desenlerini tarar.
- `npm run css:audit`: CSS selector tekrarlarını ve override gruplarını raporlar; otomatik silme yapmaz.
- `npm run dup:audit`: jscpd ile JS/JSX/CSS kod tekrarlarını ölçer.
- `npm test`: tarayıcı depolama adaptörünün birim testleri.
- `npm run quality:check`: rota, regresyon, güvenlik ve demo sınırı statik kontrolleri.
- `npm run test:e2e`: Chromium ile ana sayfa, 404, demo giriş akışları, özel rota indeksleme ve mobil navigasyon smoke testleri.

## Üretim derlemesi
```bash
npm run build
npm run preview
```

## Sayfalar
- `/` — Kurumsal ana sayfa
- `/hizmetler`, `/cozumler`, `/urunler`, `/hakkimizda`, `/iletisim`, `/dokumanlar`, `/blog`, `/teknoloji-sozlugu`, `/notlar`
- `/giris` — Müşteri demo girişi
- `/admin-giris` — Yönetici demo girişi
- `/panel` — Müşteri paneli (demo oturumu gerekir)
- `/admin` — Yönetim paneli (demo oturumu gerekir)
- `/developer-mode`, `/teknoloji-duvari`, `/how-we-build`, `/manifesto`, `/marka-hikayemiz`, `/urun-ekosistemi`, `/tasarim-sistemi` — Faz 9 marka ve mühendislik deneyimleri
- `/destek`, `/gizlilik`, `/kosullar`

## Arayüz özellikleri
- Açılış animasyonu, dinamik typewriter sloganları, Developer Mode, teknoloji duvarı, How We Build, dijital manifesto, ürün kimliği ve Design System Explorer deneyimleri
- Scroll progress, sayfa geçişi, scroll reveal ve hareketli hero
- Mobil navigasyon; seçim sonrası otomatik kapanır
- Responsive kurumsal sayfalar, proje/ürün kartları ve iletişim formu
- Demo müşteri ve yönetim panelleri, arama, modal, toast ve örnek dosya indirme
- `prefers-reduced-motion` desteği, saklanabilen hareket azaltma tercihi, `/` hızlı arama kısayolu ve klavye odak stilleri

## Faz ve geliştirme günlüğü
- [Faz 6 — Yönetim ve Operasyon Merkezi Devlog](docs/DEVLOG-FAZ-6.md): kapsam, alt görevler, kalite kontrol listesi ve ilerleme kayıtları.
- [Faz 7 — Hazırlık Planı](docs/FAZ-7-HAZIRLIK-PLANI.md): 7A altyapı/güvenlik çalışmaları ve 7B arayüz görevleri.
- [Faz 7A — Devlog](docs/DEVLOG-FAZ-7A.md): başlangıç ölçümleri, uygulanan düzeltmeler, test sonuçları ve kalan riskler.
- [Faz 7B — Devlog](docs/DEVLOG-FAZ-7B.md): arayüz etkileşimleri, görev ilerlemesi, doğrulama sonuçları ve kalan işler.
- [Faz 8 — Devlog](docs/DEVLOG-FAZ-8.md): içerik ve pazarlama kapsamı, görev 71–90 ve ilerleme kayıtları.
- [Faz 8 — İçerik stratejisi](docs/FAZ-8-ICERIK-STRATEJISI.md): hedef kitleler, içerik kümeleri, editoryal backlog ve yayın ritmi.
- [Faz 9 — Kızıl.dev'e özgü deneyimler](docs/FAZ-9-KAPSAM-PLANI.md): Developer Mode, interaktif teknoloji duvarı, marka deneyimleri ve kalite kapsamı.
- [Faz 9 — Devlog](docs/DEVLOG-FAZ-9.md): görev durumu, uygulama grupları, test sonuçları ve ilerleme kayıtları.

## Demo davranışı ve güvenlik notu
Giriş, `sessionStorage` üzerinde yalnızca arayüz önizlemesi için oturum işareti tutar. Gerçek kimlik doğrulama, yetkilendirme, veri tabanı, e-posta gönderimi, dosya depolama veya ödeme entegrasyonu yoktur. İstemci tarafındaki yönlendirme güvenlik sınırı değildir. Canlı kullanımdan önce sunucu tarafında güvenli kimlik doğrulama ve yetkilendirme uygulanmalıdır.

İletişim formu gönderimi tarayıcı içinde simüle edilir; gerçek e-posta göndermez. Paneldeki örnek kayıtlar temsili verilerdir. Dosyalar alanındaki indirmeler, gerçek müşteri belgeleri değil, indirilebilir metin örnekleridir.

## Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Mevcut GitHub deposundaki dosyaları bu proje içeriğiyle değiştirip commit ettiğinizde Cloudflare Pages yeni sürümü derleyebilir.

Resmî kızıl.dev logosu: `public/kizil-dev-logo.png` (şeffaf PNG). Navbar ve footer marka işareti olarak; açılış ekranında ise animasyonlu orbit çekirdeğinin içinde kullanılır.


## Kurumsal tanıtım dokümanları
- `/dokumanlar` — HTML ve Markdown formatlarında indirilebilir kurumsal tanıtım materyalleri.
- HTML sürümü yazdırma düzenine sahiptir; tarayıcıdan PDF olarak kaydedilebilir.

- `/demo-randevu` — hafta içi tarih/saat seçimi ve görüşme özeti içeren frontend demo rezervasyon arayüzü; gerçek takvim kaydı oluşturmaz.


## Teknik SEO
- `robots.txt` ve `sitemap.xml` üretim derlemesinden önce `scripts/generate-seo-assets.mjs` ile güncellenir.
- Sitemap yalnızca `https://kizil.dev` canonical adreslerini ve bilinen public içerik rotalarını içerir; giriş ve özel panel rotaları hariç tutulur.

- `/blog/kategori/:slug` ve `/blog/etiket/:slug` — arama, kategori/etiket filtreleri ve ilişkili içerik bağlantılarıyla blog keşif arşivleri.
