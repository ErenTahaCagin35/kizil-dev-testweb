# kızıl.dev — Faz 7A Devlog

## Altyapı, güvenlik ve kod kalitesi

**Çalışma dalı:** `phase-7a-hardening`  
**Ana dal başlangıç noktası:** `main` — `df5db9359276add857399450691c013fdc3149a2`  
**Başlangıç tarihi:** 2026-12-21  
**Genel durum:** Devam ediyor. Altyapı/CI güvenlik kontrolleri büyük ölçüde tamamlandı; üretim alan adı doğrulaması ve gerçek cihaz manuel kontrolü açık. Faz 7A kabul kriterleri tamamlanmadan Faz 7B'ye geçilmeyecek. `main` dalına birleştirme için kullanıcı onayı zorunludur.

## Kapsam sınırı

Bu faz yalnızca mevcut React 18 + Vite frontend prototipinin paket yönetimi, test/kalite altyapısı, statik hosting güvenliği, kod sürdürülebilirliği ve dağıtım doğrulamasını kapsar. Backend, API, SQL/veritabanı, gerçek kimlik doğrulama/yetkilendirme veya harici servis entegrasyonu yapılmayacaktır.

## Başlangıç ölçümü ve inceleme

- [x] GitHub deposuna erişim ve ana dal başlangıç SHA'sının doğrulanması.
- [x] `phase-7a-hardening` çalışma dalının `main` üzerinden oluşturulması.
- [x] Ana dalın son CI çalışmasının incelenmesi: run #222 başarılı; kurulum, audit, mevcut kalite betiği ve production build adımları geçti.
- [x] Başlangıç dependency audit sonucu: 0 bilinen güvenlik açığı.
- [x] Eksik `package-lock.json` tespiti; ilk durumda `npm ci` kullanılamıyordu.
- [x] CI Node.js 20 ve `npm install` kullanıyordu; loglarda Node 20 Actions ve Node `punycode` deprecation uyarıları gözlendi.
- [x] Kaynak boyutları: `src/App.jsx` yaklaşık 232 KB; `src/styles.css` yaklaşık 200 KB; `src/admin-operations.css` yaklaşık 84 KB.
- [x] Ana uygulama, müşteri çalışma alanı ve faz modüllerinde hedefli tehlikeli DOM/dinamik kod taraması: `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function`, `document.write` eşleşmesi bulunmadı.
- [x] Tarama yapılan UI modüllerinde `target="_blank"` kullanımı bulunmadı.
- [x] CSS tekrar taraması çok sayıda yinelenen selector gösterdi. Son ölçüm: 115 tekrar eden selector/context grubu, 0 birebir aynı grup ve 109 `!important` bildirimi. Responsive/kademeli override olasılığı nedeniyle otomatik silme yapılmayacak; her refaktör görsel/işlevsel regresyon kanıtıyla yürütülecek.
- [x] jscpd ölçümünde 0 kod klonu bulundu (eşik: en az 5 satır / 80 token).
- [x] İki catch-all rota tanımı bulundu; farklı portal ve genel site route ağaçlarında oldukları için gereksiz tekrar sayılmadı.

## Uygulanan iyileştirmeler

### Paket yönetimi ve CI
- [x] CI Node.js 24'e taşındı; `actions/checkout@v5` ve `actions/setup-node@v6` kullanılıyor.
- [x] `package-lock.json` lockfile v3 ile üretildi ve depoya eklendi; Playwright ve ESLint dahil 201 paket girdisi bulunuyor; ESLint 10.17.0 kullanılıyor.
- [x] CI kurulumu `npm ci` kullanıyor. Temiz kurulum son CI'da başarılı. npm 11 `allowScripts` allowlist'inde yalnızca gerekli `esbuild` postinstall script'i onaylandı.
- [x] Node.js 24'e geçişten sonra önceki Node 20 ve `punycode` deprecation uyarıları tekrarlanmadı.
- [x] Dependency audit CI'da sıfır bulgu hedefiyle çalışıyor; herhangi bir önem derecesinde bulgu oluşursa job başarısız olacak.

### Test ve statik analiz
- [x] Node.js yerleşik test koşucusu eklendi; güvenli tarayıcı depolama adaptörü için 4 birim testi.
- [x] Playwright + Chromium ile 7 tarayıcı smoke/E2E senaryosu: ana sayfa, 404, admin/müşteri demo girişi, özel rota noindex, mobil navigasyon ve admin/müşteri portal rol izolasyonu.
- [x] ESLint 10.17.0 flat config ve `npm run lint` eklendi. Undefined değişken ve erişilemeyen kod kontrolleri uygulanıyor; yeni yardımcı modüller, testler ve scriptlerde kullanılmayan değişken kontrolü de etkin.
- [x] Mevcut `quality:check` regresyon betiği korundu ve güvenlik kontrolleriyle genişletildi.
- [x] `jscpd` tekrar taraması CI'a eklendi; mevcut eşiklerde JavaScript/JSX/CSS için 0 clone bulundu.
- [x] Kaynak kodda tehlikeli HTML/dinamik kod kalıpları, doğrudan browser storage erişimi ve statik hosting güvenlik başlıkları için otomatik guard eklendi.
- [x] `scripts/security-scan.mjs` ile yüksek güvenli özel anahtar/token desenleri taranıyor; `.env`, `.env.*`, `.pem`, `.key` ve `.crt` dosyaları da kapsama alındı.
- [x] `jscpd` tekrar taraması CI'a eklendi; eşiklerde JavaScript/JSX/CSS için 0 clone bulundu.
- [x] `scripts/security-scan.mjs` ile özel anahtar/token benzeri yüksek güvenli desenler taranıyor; `.env`, `.env.*`, `.pem`, `.key` ve `.crt` dosyaları da kapsama alındı.

### Güvenli depolama ve hosting başlıkları
- [x] App ve müşteri çalışma alanındaki doğrudan `localStorage` / `sessionStorage` çağrıları merkezi, hata toleranslı adaptöre taşındı.
- [x] Bozuk JSON, engellenmiş depolama, quota/yazma hataları ve eksik anahtarlar için güvenli varsayılanlar ve birim testleri eklendi.
- [x] Demo profil kaydı, depolama başarısız olduğunda başarı bildirimi göstermeyecek şekilde düzeltildi.
- [x] Cloudflare Pages `public/_headers` dosyasına tam CSP, `Referrer-Policy`, kısıtlayıcı `Permissions-Policy`, `X-Frame-Options: DENY` ve `nosniff` eklendi.
- [x] Cloudflare Pages preview HTTP yanıtında beş güvenlik başlığı doğrulandı; HTML `no-store`, fingerprint'li JS dosyaları `max-age=31536000, immutable` dönüyor. Ana sayfa E2E kontrolünde CSP ihlali veya console hatası görülmedi.
- [ ] Özel production alan adının HTTP yanıtı ayrıca doğrulanmalı; preview doğrulaması production doğrulamasının yerine geçmez.

### Performans ve bundle ölçümü
- [x] Production bundle raporu ve gzip bütçeleri eklendi.
- [x] Ölçülen değerler: toplam JavaScript 142.99 KB gzip, toplam CSS 54.75 KB gzip, ana JavaScript chunk 79.64 KB gzip.
- [x] CI bütçeleri: toplam JS 170 KB, toplam CSS 65 KB, ana JS chunk 95 KB gzip. Son doğrulamada tüm bütçeler geçti.

## Son CI doğrulaması

Son tam doğrulanan CI: [run #50863485437](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50863485437)

- [x] `npm ci` (esbuild allowlist ile, uyarısız)
- [x] Vite development server smoke testi (ana sayfa, SPA derin rota fallback'i ve modül MIME türü)
- [x] Dependency audit: 0 açık
- [x] Gizli anahtar taraması (`security:scan`) ve dependency audit: 0 açık
- [x] ESLint
- [x] CSS selector raporu: 115 override grubu, 0 birebir aynı grup
- [x] jscpd: 0 clone
- [x] 4 birim testi
- [x] `quality:check`
- [x] Production build (1.92 saniye)
- [x] Bundle gzip bütçeleri (142.99 KB JS / 54.75 KB CSS / 79.64 KB ana JS)
- [x] Chromium E2E: 7/7 başarılı; admin ve müşteri demo oturumlarının birbirinin portal rotalarına erişemediği ayrıca test edildi.
- [x] Müşteri destek sohbeti ve AI demo istemi alanlarına uzunluk sınırları ve boş gönderim koruması eklendi.

Son CI ayrıca ESLint'in yeni dosyalardaki kullanılmayan değişken kontrolünü, tüm önem seviyelerinde sıfır audit bulgusu politikasını, Vite dev-server smoke testini, güvenlik taramasını, kod tekrar analizini ve Cloudflare preview HTTP başlık/cache davranışını doğruladı. npm uyarısı/deprecation uyarısı görülmedi.

## Devam eden işler

- [x] Son ESLint/audit sıkılaştırma commit'inin tam CI doğrulaması.
- [x] Form girdileri, dış bağlantılar, demo rol sınırları ve istemci tarafı depolama için genişletilmiş statik güvenlik incelemesi; admin/müşteri rol izolasyonu için 2 ek E2E senaryosu.
- [ ] Kalan form alanlarında alan bazlı uzunluk/biçim doğrulaması ve gerçek cihaz etkileşimleri tamamlanmalı.
- [ ] CSS/JS tekrarlarını kontrollü refaktör etme; özellikle büyük `App.jsx` ve CSS dosyalarında görsel regresyon riskini gözetme.
- [ ] Gerçek iPhone/Android cihazda ve farklı masaüstü çözünürlüklerinde manuel görsel/etkileşim kontrolü.
- [x] Preview ortamında güvenlik başlıklarını ve asset cache politikasını gerçek HTTP yanıtından doğrulama.
- [ ] Production alan adında aynı doğrulamayı ayrıca yapma.
- [ ] Kalan kabul kriterleri, riskler ve kanıtları kapatma.

## Bilinen sınırlamalar

- Çalışma ortamında GitHub'a doğrudan ağ bağlantısı bulunmadığından yerel clone ve yerel npm komutları çalıştırılamadı; derleme/test doğrulamaları GitHub Actions üzerinden yapılıyor.
- Cloudflare Pages preview HTTP yanıtı CI üzerinden doğrulandı. Özel production alan adı için aynı HTTP kontrolü henüz yapılmadı.
- Playwright CI tarayıcı smoke testleri sağlıyor; kullanıcının gerçek iPhone cihazında manuel E2E kontrolünün yerini tutmuyor.
- `main` dalına hiçbir değişiklik aktarılmadı.

## Değişiklik geçmişi

| Tarih | Değişiklik | Doğrulama |
|---|---|---|
| 2026-12-21 | Faz 7A çalışma dalı açıldı; başlangıç repo/CI/kod taraması yapıldı. | Ana dal CI #222 başarılı; audit 0 açık |
| 2026-12-21 | CI Node.js 24'e taşındı; Actions sürümleri güncellendi. | Node 24 CI başarılı |
| 2026-12-21 | Statik hosting güvenlik başlıkları sertleştirildi. | Kaynak guard başarılı; production HTTP kontrolü bekliyor |
| 2026-12-21 | Lockfile ve `npm ci` eklendi; güvenli storage adaptörü ve 4 birim testi yazıldı. | npm ci, birim testleri ve build başarılı |
| 2026-12-21 | Playwright/Chromium ile 5 E2E senaryosu eklendi. | 5/5 başarılı |
| 2026-12-21 | ESLint 10.17.0, Vite dev smoke, kaynak güvenlik guard'ları ve gzip bundle bütçeleri eklendi; esbuild script allowlist'i tanımlandı. | Sonraki CI #50860170054 başarılı: npm ci, 0 audit bulgusu, lint, 4 birim, 5 E2E, build ve bundle bütçeleri geçti; npm uyarısı yok |
| 2026-12-21 | Gizli anahtar taraması, jscpd, CSS selector raporu, sohbet alanı sınırları ve admin/müşteri rol izolasyonu E2E testleri eklendi. | CI #50863485437 başarılı: 7/7 E2E, 4 birim, 0 audit bulgusu, 0 kod klonu, bundle bütçeleri ve preview HTTP güvenlik/cache başlıkları geçti |
| 2026-12-21 | Gizli anahtar taraması, jscpd, CSS selector raporu, sohbet alanı sınırları ve admin/müşteri rol izolasyonu E2E testleri eklendi. | CI #50863485437 başarılı: 7/7 E2E, 4 birim, 0 audit bulgusu, 0 kod klonu, bundle bütçeleri ve preview HTTP güvenlik/cache başlıkları geçti |
