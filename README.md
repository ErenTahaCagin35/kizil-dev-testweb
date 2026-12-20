# Kızıl.dev — Frontend

Kızıl.dev kurumsal web sitesi ve etkileşimli arayüz demosu. React + Vite ile hazırlanmıştır.

## Gereksinimler
- Node.js 18 veya üzeri
- npm

## Kurulum ve çalıştırma

```bash
npm install
npm run dev
```

Terminalde görünen yerel adresi tarayıcıda açın (genellikle http://localhost:5173).

## Yayına hazırlama

```bash
npm run build
npm run preview
```

Derleme çıktısı `dist/` klasörüne oluşturulur. Cloudflare Pages / Netlify gibi statik hosting servislerinde build komutu `npm run build`, çıktı klasörü `dist` olmalıdır.

## Sayfalar
- `/` — Ana sayfa, animasyonlu hero, ürün vitrinleri ve hizmetler
- `/cozumler` — Çözüm alanları ve etkileşimli proje kapsamı aracı
- `/projeler` — Filtrelenebilir ürün/proje vitrini
- `/hakkimizda` — Marka anlatısı ve değerler
- `/iletisim` — Etkileşimli demo iletişim formu
- `/panel` — Örnek verilerle interaktif müşteri paneli

## Önemli notlar
- Bu paket frontend demosudur. Form gönderimi, panel verileri, görevler ve filtreler tarayıcı içinde demo olarak çalışır; sunucuya veri göndermez ve kalıcı kayıt yapmaz.
- Logo, kullanıcı tarafından sağlanan şeffaf PNG dosyasından `public/kizil-logo.png` olarak eklenmiştir.
- Animasyonlar Framer Motion ve CSS ile hazırlanmıştır. `prefers-reduced-motion` tercihi desteklenir.
