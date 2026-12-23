

## 2026-12-22 — Klavye gezinimi testi lint düzeltmesi

- [x] İlk CI, yeni E2E senaryosundaki iki URL regex'inde fazla kaçış karakteri nedeniyle ESLint parse hatası yakaladı; yalnızca bu iki yeni assertion düzeltildi, daha önce geçen regex'lere dokunulmadı.
- [ ] Düzeltme sonrası Push/PR CI ve 17/17 E2E sonucu bekleniyor.


## 2026-12-22 — Portal klavye gezinimi erişilebilirlik regresyonu

- [x] Yeni Chromium E2E senaryosu, müşteri ve yönetici portallarında adlandırılmış gezinme alanlarını doğruluyor.
- [x] Her iki portalda aktif sayfa bağlantısının `aria-current="page"` semantiği ve ilk iki menü öğesi arasında doğal Tab sıralaması doğrulanıyor.
- [ ] Push/PR CI sonuçları commit sonrasında işlenecek; fiziksel cihaz ve ekran okuyucu testleri ayrıca manuel kabul gerektirir.


## 2026-12-22 — Responsive sipariş kartı ve CSS sadeleştirme CI sonucu

- [x] Teklif/sipariş ekranındaki iki etkisiz responsive `grid-template-columns` bildirimi kaldırıldı; 900px ve 600px medya sorgularındaki geçerli son kurallar ve kalan satır/kolon yerleşimleri korundu.
- [x] Playwright E2E, kabul edilmiş `TKL-2026-016` demo teklifini siparişe dönüştürerek sipariş kartının 390px mobil ve 900px tablet yerleşimini gerçek tarayıcıda doğruladı.
- [x] Push CI [#51166085061](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51166085061) ve PR CI [#51166097745](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51166097745) başarılı.
- [x] Her iki CI'da 108/108 birim testi ve 16/16 Chromium E2E başarılı; smoke, secret/security scan, dependency kontrolü/audit, ESLint, CSS audit, duplicate audit, quality guard, production build, bundle bütçeleri ve Cloudflare Pages preview HTTP güvenlik/cache başlıkları kontrolleri geçti.
- [x] Bundle: toplam JS 143.54 KB gzip, toplam CSS 52.45 KB gzip, ana JS chunk 80.19 KB gzip.
- [x] Preview HTML için CSP, Permissions-Policy, Referrer-Policy, X-Content-Type-Options, X-Frame-Options ve no-cache politikası; fingerprinted JS asset için bir yıllık immutable cache doğrulandı.
- [ ] Fiziksel iPhone Safari ve gerçek ekran okuyucu/VoiceOver testleri manuel kullanıcı kabulü gerektirir.
- [ ] Production ana alan adı güvenlik başlıkları, main dağıtımı sonrasında ayrıca doğrulanmalı; PR taslak ve merge edilmemiş durumda.


## 2026-12-22 — Teklif/sipariş responsive CSS override sadeleştirmesi

- [x] Teklif/sipariş CSS'inde aynı medya eşiklerinde daha sonra tekrar tanımlanıp etkisiz kalan iki `grid-template-columns` bildirimi kaldırıldı. Grid satırı/kolon yerleşimini belirleyen diğer kurallar korundu.
- [x] Yeni Chromium E2E senaryosu, kabul edilmiş demo teklifini siparişe dönüştürerek gerçek sipariş kartını 390px mobil ve 900px tablet genişliğinde doğruluyor; mobilde iki sütunlu akış ve sözleşme alanının tam satır davranışı, tablette üç sütun ve sözleşme alanının üçüncü sütundaki konumu denetleniyor.
- [ ] Bu değişikliğin Push/PR CI, production build, CSS audit ve 15+ E2E kapsamındaki sonuçları commit sonrasında işlenecek.
- [ ] Fiziksel iPhone Safari, gerçek ekran okuyucu ve production ana alan adı güvenlik başlıkları için manuel/dağıtım sonrası kabul gereksinimleri devam ediyor.
# kızıl.dev — Faz 7A Devlog

## Altyapı, güvenlik ve kod kalitesi

**Çalışma dalı:** `phase-7a-hardening`  
**Ana dal başlangıç noktası:** `main` — `df5db9359276add857399450691c013fdc3149a2`  
**Başlangıç tarihi:** 2026-12-21  
**Genel durum:** Devam ediyor. 2026-12-23 tarihli son doğrulanmış head `682e8be51b8db08396c427c667af550c73e7f08b` üzerinde Push ve PR CI başarılı; birim testleri, kalite guard, production build, Chromium E2E ve Cloudflare Pages preview güvenlik başlıkları kontrolleri geçti. App kabuğu 36 satıra indirildi; portal ve public route ağaçları ayrı modüllerde. 163/163 birim testi ve 18/18 Chromium E2E başarılı. Admin settings/customers/support/dashboard yardımcı mantıkları ayrıştırıldı. Gerçek cihaz/ekran okuyucu ve kapsamlı manuel kabul, CSS override incelemesi ve production ana alan adı doğrulaması açık. Kullanıcı mobil regresyon önizlemesini kontrol edip şimdilik sorun görmediğini bildirdi. Kapsamlı manuel erişilebilirlik/regresyon ve production ana alan adı doğrulaması açık. Faz 7B henüz başlatılmadı. `main` dalına birleştirme için kullanıcı onayı zorunludur.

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
- [x] Tüm kaynak modüllerinde hedefli tehlikeli DOM/dinamik kod taraması: `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function`, `document.write`, `window.open`, `document.cookie`, `postMessage` eşleşmesi bulunmadı.
- [x] Tarama yapılan UI modüllerinde `target="_blank"` ve `javascript:` URL kullanımı bulunmadı.
- [x] CSS tekrar taraması: 115 farklı selector/context override grubu; birebir aynı kural kalmadı. 109 `!important` bildirimi bulundu.
- [x] jscpd: 13 JS/JSX/CSS dosyası, 68.691 token, 80 token/5 satır eşiğinde 0 clone.
- [x] Knip bağımlılık kontrolünde kullanılmayan dependency raporlanmadı.
- [x] İki catch-all rota tanımı farklı portal ve genel site route ağaçlarında; gereksiz tekrar olarak değerlendirilmedi.

## Uygulanan iyileştirmeler

### Modülerleştirme
- [x] Ortak ana sayfa içerikleri, hizmet tanımları, ürünler ve başlangıç proje verileri `src/lib/siteContent.js` modülüne çıkarıldı.
- [x] React `useTypewriter` hook'u React uygulama modülünde bırakıldı; veri modülüne hook taşınmasından kaynaklanan lint hatası tespit edilip düzeltildi.
- [x] Route bazlı SEO başlık/açıklama haritası `src/lib/routeMetadata.js` modülüne çıkarıldı; bilinmeyen sayfa fallback'i `getRouteMetadata()` içinde merkezileştirildi. CI lint, build ve 9/9 E2E doğrulamasından geçti.
- [ ] `App.jsx` içindeki portal, yönetim ve sayfa bileşenlerinin daha geniş ayrıştırılması.

### Paket yönetimi ve CI
- [x] CI Node.js 24'e taşındı; `actions/checkout@v5` ve `actions/setup-node@v6` kullanılıyor.
- [x] `.nvmrc` ile yerel Node ana sürümü 24 olarak sabitlendi.
- [x] `package-lock.json` lockfile v3 ile üretildi ve depoya eklendi; Playwright, ESLint, jscpd ve Knip dahil 347 paket girdisi bulunuyor.
- [x] CI kurulumu `npm ci` kullanıyor. Son temiz kurulum, lockfile commit edildikten sonra bootstrap adımı olmadan başarılı.
- [x] npm 11 `allowScripts` allowlist'inde yalnızca gerekli `esbuild` postinstall script'i onaylandı.
- [x] Node.js 24'e geçişten sonra önceki Node 20 ve `punycode` deprecation uyarıları tekrarlanmadı; son CI logunda npm install/deprecation uyarısı görülmedi.
- [x] Knip `--dependencies` ile kullanılmayan bağımlılık kontrolü CI'a eklendi; bulgu yok.
- [x] Dependency audit CI'da sıfır bulgu hedefiyle çalışıyor; herhangi bir önem derecesinde bulgu oluşursa job başarısız olacak.

### Test ve statik analiz
- [x] Node.js yerleşik test koşucusu eklendi; güvenli tarayıcı depolama adaptörü için 4, route metadata için 5 olmak üzere toplam 9 birim testi.
- [x] Playwright 1.66.1 + Chromium ile 8 tarayıcı E2E/smoke senaryosu: ana sayfa/CSP ihlali, 404, admin ve müşteri demo girişleri, rol izolasyonu, form doğrulama ve mobil navigasyon.
- [x] ESLint 10.17.0 flat config ve `npm run lint` eklendi. Undefined değişken ve erişilemeyen kod kontrolleri uygulanıyor; yeni yardımcı modüller, testler ve scriptlerde kullanılmayan değişken kontrolü etkin.
- [x] `quality:check` regresyon betiği korundu; unsafe HTML/dynamic code, popup/cookie/postMessage, javascript URL, target blank rel, doğrudan storage ve CSP/header kontrolleri eklendi.
- [x] PostCSS tabanlı CSS selector/override raporu eklendi; otomatik CSS silme yapmıyor.
- [x] jscpd kod tekrarı raporu eklendi; son raporda 0 clone.
- [x] 31 metin dosyasında yüksek güvenilirlikli gizli anahtar/token kalıpları tarandı; bulgu yok.
- [x] GitHub Actions içinde dev smoke, secret scan, Knip, audit, lint, CSS audit, jscpd, birim testleri, quality check, production build, bundle raporu, E2E ve preview HTTP header kontrolleri sıralandı.

### Güvenli depolama ve hosting başlıkları
- [x] App ve müşteri çalışma alanındaki doğrudan `localStorage` / `sessionStorage` çağrıları merkezi, hata toleranslı adaptöre taşındı.
- [x] Bozuk JSON, engellenmiş depolama, quota/yazma hataları ve eksik anahtarlar için güvenli varsayılanlar ve birim testleri eklendi.
- [x] Demo profil kaydı, depolama başarısız olduğunda başarı bildirimi göstermeyecek şekilde düzeltildi.
- [x] `public/_headers` içinde tam CSP: `default-src 'self'`, yalnızca gerekli Google Fonts stylesheet/font kaynakları, self/data/blob görseller, self bağlantılar, `frame-src 'none'`, `object-src 'none'`, `base-uri`, `form-action` ve `frame-ancestors`.
- [x] `Referrer-Policy`, kısıtlayıcı `Permissions-Policy`, `X-Frame-Options: DENY` ve `X-Content-Type-Options: nosniff` eklendi.
- [x] Gerçek Cloudflare Pages branch preview HTTP yanıtında CSP ve güvenlik başlıkları doğrulandı; Playwright ana sayfa testinde CSP ihlali görülmedi.
- [x] HTML yanıtında `Cache-Control: no-cache, no-store, must-revalidate`; fingerprinted JS asset'lerde `public, max-age=31536000, immutable` doğrulandı.
- [x] Global no-store politikasının asset cache başlığıyla birleşip çakıştığı HTTP yanıtından tespit edildi; Cloudflare Pages `! Cache-Control` detach kuralıyla düzeltildi.
- [ ] Production ana alan adı (main branch) güvenlik başlıklarının merge sonrası doğrulanması bekleniyor; main'e henüz merge yapılmadı.

### Performans ve bundle ölçümü
- [x] Production bundle raporu ve gzip bütçeleri eklendi.
- [x] Son temiz doğrulama ölçümü: toplam JavaScript 143.32 KB gzip, toplam CSS 52.50 KB gzip, ana JavaScript chunk 79.97 KB gzip.
- [x] CI bütçeleri: toplam JS 170 KB, toplam CSS 65 KB, ana JS chunk 95 KB gzip. Son doğrulamada tüm bütçeler geçti.
- [x] Son production build süresi 1.44 saniye.
- [x] Vite geliştirme sunucusu smoke testi: ana sayfa, SPA derin rota fallback'i ve dönüştürülmüş entry modülünün MIME türü doğrulandı.

## Son tam CI doğrulaması

Son tam temiz CI (route metadata düzeltmeleri ve yeni testler dahil): [run #50870949141](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50870949141)

- [x] `npm ci` (esbuild allowlist ile)- [x] Vite dev-server smoke
- [x] Secret scan: 31 dosya, 0 bulgu
- [x] Knip dependency audit: kullanılmayan paket raporlanmadı
- [x] npm audit: info/low/moderate/high/critical toplam 0
- [x] ESLint 10.17.0
- [x] CSS audit: 113 override grubu, 0 birebir duplicate, 105 `!important`
- [x] jscpd: 0 clone
- [x] 9 birim testi
- [x] `quality:check`
- [x] Production build (1.80 saniye)
- [x] Bundle gzip bütçeleri (142.99 KB JS / 54.75 KB CSS / 79.64 KB ana JS)
- [x] Chromium E2E: 9/9 başarılı
- [x] Cloudflare Pages preview HTTP başlıkları ve immutable asset cache

## Devam eden işler

- [ ] Büyük `App.jsx` dosyasını route/layout/component bazında kontrollü modülerleştirme; toplu yeniden yazımdan kaçınma.
- [ ] CSS'teki 115 farklı override grubunu selector ve media-query bağlamıyla tek tek inceleme; yalnızca doğrulanmış tekrarları birleştirme.
- [ ] `!important` kullanımını tek tek değerlendirme; responsive ve tema override'larını görsel doğrulama olmadan kaldırmama.
- [ ] Ortak toast, modal, form ve tablo bileşenlerinin tekrar kullanımını artırma.
- [ ] Form/state dönüşümleri ve React bileşenleri için daha geniş component test kapsamı ekleme.
- [ ] Tüm Faz 6 sayfalarında kapsamlı masaüstü/mobil regresyon ve gerçek iPhone manuel kontrolü.
- [ ] Gerçek production ana alan adı header kontrolü; main'e merge öncesi yalnızca preview doğrulaması mevcut.
- [ ] Erişilebilirlik (klavye, odak, kontrast, reduced-motion) için kapsamlı manuel kontrol.
- [ ] Kalan kabul kriterleri, riskler ve kanıtları kapatma.


- [x] Route metadata kapsamı genişletildi: hizmet detayları, müşteri portalı ve admin alt rotaları artık yanlış 404 metadata'sı almıyor.
- [x] Route metadata için 5 birim testi eklendi; toplam birim test sayısı 9 oldu.
- [x] Kullanılmayan ServiceEcosystem/GlowLine React bileşenleri ve ilişkili CSS bölümü, kullanım araması sonrası kaldırıldı.
- [x] Son CI #50870949141: 9/9 birim testi, 9/9 Chromium E2E, dependency audit 0 açık, secret scan 34 dosyada 0 bulgu, bundle bütçeleri ve Cloudflare preview header kontrolleri başarılı.

## Bilinen sınırlamalar

- Çalışma ortamında GitHub'a doğrudan ağ bağlantısı bulunmadığından yerel clone ve yerel npm komutları çalıştırılamadı; derleme/test doğrulamaları GitHub Actions üzerinden yapılıyor.
- Cloudflare Pages branch preview gerçek HTTP ile doğrulandı. Production ana alanı main'e merge yapılmadığı için henüz bu değişiklikleri içermiyor.
- Playwright CI tarayıcı testleri sağlıyor; kullanıcının gerçek iPhone cihazında manuel E2E kontrolünün yerini tutmuyor.
- CSS'te kalan selector tekrarları farklı değer/override bağlamlarına sahip; otomatik silme yapılmadı.
- `main` dalına hiçbir değişiklik aktarılmadı.

## Değişiklik geçmişi

| Tarih | Değişiklik | Doğrulama |
|---|---|---|
| 2026-12-21 | Faz 7A çalışma dalı açıldı; başlangıç repo/CI/kod taraması yapıldı. | Ana dal CI #222 başarılı; audit 0 açık |
| 2026-12-21 | CI Node.js 24'e taşındı; lockfile ve `npm ci` eklendi. | Temiz kurulum başarılı |
| 2026-12-21 | Güvenli storage adaptörü ve birim testleri eklendi. | 4/4 birim testi |
| 2026-12-21 | Playwright, ESLint, Knip, jscpd, CSS audit ve secret scan eklendi. | 9/9 E2E; 0 audit; 0 jscpd clone; kullanılmayan bağımlılık yok |
| 2026-12-21 | CSP ve Cloudflare Pages header/cache davranışı düzeltildi. | Branch preview HTTP: security headers ve asset cache başarılı |
| 2026-12-21 | Bundle gzip bütçeleri ve dev-server smoke eklendi. | Son CI #50870949141: tüm adımlar başarılı |

- [x] Playwright'a hizmet detayları, müşteri portalı ve yönetim merkezi sayfa başlıklarını gerçek tarayıcıda doğrulayan senaryo eklendi; E2E toplamı 9'a çıktı.
- [x] Son tam CI #50870949141: 9/9 birim testi, 9/9 Chromium E2E, build 1.44 sn, dependency audit 0 açık, secret scan 34 dosyada 0 bulgu, bundle bütçeleri ve Cloudflare preview header/cache kontrolleri başarılı.


## 2026-12-21 — PR ve güncel doğrulama kaydı

- Faz 7A değişiklikleri `phase-7a-hardening` dalında korundu; inceleme için [Draft PR #26](https://github.com/ErenTahaCagin35/kizil-dev-testweb/pull/26) açıldı. `main` dalına merge yapılmadı.
- PR head: `8e21c4513b612d65bdb973b77671d3870cd382ca`.
- Güncel GitHub Actions doğrulaması: [Build run #369](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50871251367) — başarılı.
- `npm ci` ve dev-server smoke başarılı; dependency audit `0 vulnerabilities`; secret scan 34 metin dosyasında yüksek güvenilirlikli credential bulgusu üretmedi.
- ESLint, Knip dependency kontrolü, `quality:check`, CSS audit ve jscpd başarılı; kod tekrarı taramasında 0 clone. CSS envanteri: 113 selector/context grubu, 0 birebir aynı grup, 105 `!important` bildirimi.
- Node testleri ve Chromium E2E başarılı; E2E `9/9` geçti.
- Production build `1.36s`; bundle gzip: JS `143.32 KB`, CSS `52.50 KB`, ana JS chunk `79.97 KB`; tanımlı bütçelerin tümü geçti.
- Cloudflare Pages branch preview HTTP `200` döndürdü. CSP, Referrer-Policy, Permissions-Policy, X-Frame-Options, X-Content-Type-Options, HTML `no-store` ve fingerprinted asset `immutable` cache başlıkları doğrulandı.
- Bu CI koşusu otomatik doğrulamayı teyit eder; gerçek iPhone/masaüstü manuel testinin, tam sayfa erişilebilirlik incelemesinin ve production ana alan adı kontrolünün yerine geçmez. Bu kabul kriterleri açık kalır.

## 2026-12-21 — Hizmet rotası regresyonu ve CI doğrulaması

- Geçersiz `/hizmetler/:slug` rotasının ilk hizmetin detayını göstermesi düzeltildi; bilinmeyen slug artık açık bir bulunamadı durumu gösteriyor.
- SEO metadata yalnızca kayıtlı altı hizmet slug'ı için hizmet detay metadata'sı üretiyor; bilinmeyen slug genel bulunamadı metadata'sı alıyor.
- Bu davranış için birim testi ve Playwright Chromium E2E regresyon senaryosu eklendi.
- Güncel head: `09fc2e02ec8a7804d36d60efd76c5bb430d59810`.
- Push CI [run #50875679292](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50875679292) ve PR CI [run #50875693982](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50875693982) başarılı tamamlandı.
- Her iki çalışmada da `npm ci`, dev smoke, secret scan, Knip, dependency audit, ESLint, CSS audit, jscpd, birim testleri, quality check, production build, bundle raporu, Chromium E2E ve Cloudflare Pages preview güvenlik/cache başlık doğrulaması başarılı.
- Bu CI koşusunda Playwright E2E ve preview header adımları da dahil olmak üzere tüm job adımları başarılı sonuçlandı.
- PR #26 taslak ve açık durumda; merge yapılmadı. Faz 7B başlatılmadı.

## 2026-12-21 — Ortak UI ve hook modülerleştirmesi
- `Brand`, `Button`, `Orb` ve `SectionHead` ortak sunum bileşenleri `src/components/SitePrimitives.jsx` dosyasına taşındı.
- Ana sayfa typewriter animasyonu `src/hooks/useTypewriter.js` modülüne ayrıldı; hareket azaltma tercihi, metin yazma/silme ritmi ve zamanlayıcı temizliği mevcut davranışı korunarak taşındı.
- `App.jsx` yeni modülleri import ediyor; ilgili JSX tanımları ana dosyadan çıkarıldı.
- Önceki refaktör head'i `6b7c8c984fb4493aed3871361b3bd3d20d902256` için push CI #382 ve PR CI #383 başarılı tamamlandı. Birim testleri, production build, Chromium E2E ve Cloudflare preview güvenlik/cache başlık doğrulaması dahil tüm job adımları geçti.
- Bu bölümdeki yeni modülerleştirme commit'leri: `758674ffb61eb73373d52502f0bdc12bf5d63e21` ve `3ad6e6c537206dbbf3a3e1cfc1ad7419c35431af`. Bu yeni head için CI sonuçları bekleniyor; henüz doğrulanmış sayılmıyor.


## 2026-12-21 — Hook export düzeltmesi ve son CI doğrulaması

- `useTypewriter` modülündeki named export eksikliği ilk CI denemelerinde yakalandı; `f7d3de1c4d2870c206d20a5abe51c8f8f448d55d` commit'inde `export` eklendi. Önceki başarısız denemeler kayıt altında tutuldu; hata gizlenmedi.
- Güncel doğrulanmış head: `f7d3de1c4d2870c206d20a5abe51c8f8f448d55d`.
- Push CI [run #50883677756](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50883677756) ve PR CI [run #50883685105](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50883685105) başarıyla tamamlandı.
- Her iki çalıştırmada da GitHub Actions `build` işi başarılı; `npm test`, production build ve Chromium E2E dahil iş adımları başarılı sonuçlandı.
- PR #26 açık ve taslak durumda. `main` dalına merge yapılmadı; Faz 7B başlatılmadı.

## 2026-12-21 — Admin seed modülerleştirmesi ve çift CI doğrulaması

- Yönetim merkezi başlangıç verileri `src/lib/adminSeeds.js` modülüne taşındı; `App.jsx` içindeki tanımlar ayrıştırıldı.
- `tests/adminSeeds.test.js` eklendi: müşteri portalı rotalarının benzersizliği/geçerliliği, seed koleksiyonlarında benzersiz ID'ler, proje-müşteri ilişkileri ve güvenli varsayılan yönetim ayarları doğrulanıyor.
- İlk CI denemelerinde eksik seed aktarımı ve `projectCustomer` import'u yakalandı; düzeltmeler yapıldı. Ara başarısız denemeler geçmişte korunmuştur.
- Güncel head: `0bee2449041d6c52eb4aa75fa097115899d36602`.
- Push CI [run #411](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50886390036) ve PR CI [run #412](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50886396602) başarıyla tamamlandı.
- Her iki CI koşusunda da temiz `npm ci`, dev smoke, secret scan, Knip, dependency audit, ESLint, CSS audit, jscpd, birim testleri, `quality:check`, production build, bundle raporu, Chromium E2E ve Cloudflare Pages preview güvenlik başlıkları adımları başarılı.
- Cloudflare Pages, bu head için branch preview dağıtımını da başarılı olarak raporladı.
- PR #26 açık ve taslak; `main` değişmedi. Faz 7B henüz başlatılmadı.
- Otomatik CI ve preview doğrulaması başarılı olsa da gerçek iPhone/masaüstü manuel regresyonu, kapsamlı erişilebilirlik incelemesi ve production ana alan adı kontrolü açık kabul kriterleridir.
## 2026-12-21 — Admin operasyon seed modülerleştirmesi

- `AdminOperations` içindeki görev, takvim etkinliği ve proje çizelgesi başlangıç verileri `src/lib/adminOperationSeeds.js` modülüne taşındı; bileşen bu verileri import ederek kullanıyor.
- `tests/adminSeeds.test.js` genişletildi: görev ve etkinlik kimliklerinin benzersizliği, görevlerin müşteri/proje kapsamı, etkinliklerin müşteri referansları ve çizelge/aşama ilerleme değerleri doğrulanıyor.
- Güncel head: `19db4ba7b79fe34a0e36899e49c517956f2b2a66`.
- Push CI [run #418](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50887656437) ve PR CI [run #419](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50887669326) başarıyla tamamlandı.
- Her iki CI kanalında temiz kurulum, smoke, secret/dependency taramaları, lint, CSS/duplication audit, birim testleri, quality check, production build, bundle raporu, Chromium E2E ve Cloudflare Pages preview güvenlik/cache header doğrulaması başarılı.
- PR #26 açık ve taslak; `main` değişmedi. Faz 7B başlatılmadı.

## 2026-12-21 — Admin bildirim yardımcıları ve çift CI doğrulaması

- Bildirim ve aktivite kayıtlarının oluşturulması, benzersiz kayıt kimliği üretimi ve yinelenen kayıtların sınırlandırılması `src/lib/adminNotifications.js` modülüne ayrıldı.
- `tests/adminNotifications.test.js` ile bildirim şeması, aktivite şeması, deterministik ID üretimi, yinelenen kayıt engelleme/kayıt limiti ve hatalı koleksiyon davranışı için 5 test eklendi.
- Modül ayrıştırmasına bağlı regresyon kalite kontrolü `scripts/quality-check.mjs` içinde yeni yardımcı fonksiyonları doğrulayacak şekilde güncellendi. Önceki CI denemesinde eski inline kodu arayan kontrolün başarısız olması tespit edildi ve düzeltildi; başarısız deneme geçmişte korunmuştur.
- Doğrulanmış head: `d8bd049522ade10e03951bacb0dc7ea1e3ebfad5`.
- Push CI [run #50889680970](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50889680970) ve PR CI [run #50889692369](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50889692369) başarılı tamamlandı.
- Her iki CI'da temiz kurulum, dev smoke, secret scan, dependency kontrolleri, ESLint, CSS/duplication audit, birim testleri, quality check, production build, bundle bütçeleri, Chromium E2E ve Cloudflare Pages preview güvenlik/cache header kontrolleri başarılı.
- Cloudflare Pages branch preview dağıtımı da `d8bd049` commit'i için başarılı olarak raporlandı.
- PR #26 açık ve taslak; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — Ortak sayfa kabuğu ve süreç bileşenleri

- `PageShell` ve `Process` ortak sunum bileşenleri `src/components/SitePrimitives.jsx` modülüne taşındı; `App.jsx` bu modülden import ediyor.
- JSX yapısı, sınıf adları ve içerik korunarak yalnızca bileşen konumu değiştirildi; görsel/işlevsel değişiklik hedeflenmedi.
- Güncel head: `a85193d000814cd421985b531c7f62a22dbf70cb`.
- Push CI [run #50891388465](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50891388465) ve PR CI [run #50891395460](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50891395460) başarılı tamamlandı; her iki job'daki 22/22 adım geçti.
- E2E dahil testler, production build, güvenlik/bağımlılık taramaları ve preview kontrollerinde başarısız adım yok.
- PR #26 taslak ve açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — PageSkeleton bileşeninin ayrıştırılması

- Sayfa yükleme iskeleti `src/App.jsx` içinden `src/components/PageSkeleton.js` modülüne taşındı; mevcut CSS sınıfları, erişilebilir durum rolü ve Türkçe ekran okuyucu metni korundu.
- `tests/pageSkeleton.test.js` ile sunucu tarafı HTML çıktısı, erişilebilir durum etiketi ve placeholder yapısı için iki test eklendi.
- `scripts/quality-check.mjs` içine modülün App tarafından kullanıldığını ve erişilebilirlik/markup sözleşmesini doğrulayan kontroller eklendi.
- İlk kalite kontrol denemesinde yeni statik kontrolün aria-label yazımı yanlış eşleşti; kontrol düzeltilerek yeniden doğrulandı. İlk başarısız deneme CI geçmişinde korunuyor.
- Düzeltme commit'i: `12c37164786261ff560edefb191e657dae0385e3`.
- Push CI [run #50893517755](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50893517755) ve PR CI [run #50893527980](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50893527980) başarılı tamamlandı; her ikisinde 22/22 adım geçti.
- Birim testleri 25/25; lint, kalite kontrolü, production build, güvenlik/bağımlılık denetimleri ve Playwright E2E başarılı.
- PR #26 taslak ve açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — NotFound bileşeninin ayrıştırılması

- 404 sayfası `src/App.jsx` içinden `src/components/NotFound.jsx` modülüne taşındı.
- Mevcut 404 metni, semantik bölüm yapısı, dekoratif 404 işaretlemesi, ana sayfa bağlantısı ve ok ikonu korundu.
- `tests/notFound.test.js` ile bileşenin metinsel/semantik kaynak sözleşmesi doğrulanıyor; `scripts/quality-check.mjs` App importunu ve bileşenin temel işaretlemesini denetliyor.
- İlk test taslağı JSX'i Node test ortamında doğrudan render etmeye çalışıyordu; JSX'i derlemeden kullanan bu yaklaşım kaldırıldı ve test kaynak sözleşmesi üzerinden yeniden düzenlendi. Bu ara deneme CI geçmişinde korunuyor.
- Push CI [run #50894040536](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50894040536) ve PR CI [run #50894045916](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50894045916) başarılı tamamlandı; her ikisinde 22/22 adım geçti.
- PR #26 taslak ve açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — Ortak dashboard Stat bileşeninin ayrıştırılması

- Yönetim paneli ve müşteri panelinin ortak istatistik kartı `src/components/Stat.jsx` modülüne taşındı; mevcut `stat-card`, `stat-top`, `stat-change` sınıfları, ikon boyutu ve veri alanları korundu.
- `tests/statComponent.test.js` ile bileşenin veri/ikon/stil sözleşmesi test ediliyor; statik kalite kontrolü App importunu ve modülün temel işaretlemesini denetliyor.
- Dosyalar GitHub içerik API'siyle ayrı commit'ler halinde yazılırken, bileşen dosyası eklenmeden önce App importunu içeren ara commit CI #461'de `depcheck` tarafından çözümlenemeyen import nedeniyle başarısız oldu. Bu bir ara commit sıralama hatasıydı; başarısız CI kaydı korunuyor. Tam dosya seti branch'e ulaştıktan sonraki son commit doğrulaması başarılıdır.
- Son commit: `0acfda8e427fd5312a97cc6758fd1a58f678ee1f`.
- Push CI [run #50894647608](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50894647608) ve PR CI [run #50894656141](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50894656141) başarılı tamamlandı; her ikisinde 22/22 adım geçti.
- Önceki NotFound değişikliğinin push CI [run #50894546556](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50894546556) de 22/22 adımla başarılıdır.
- PR #26 taslak ve açık; `main` değişmedi. Faz 7B başlatılmadı.

## 2026-12-21 — SiteLoader bileşeninin ayrıştırılması ve çift CI doğrulaması

- Açılış/yükleme animasyonu `src/App.jsx` içinden `src/components/SiteLoader.jsx` modülüne taşındı; mevcut animasyon aşamaları, gecikmeler, çıkış davranışı ve erişilebilir durum metinleri korundu.
- `tests/siteLoader.test.js` ile bileşenin export'u, `role="status"`, `aria-label`, `aria-live`, aşama işaretleri, zamanlama ve timeout temizliği kaynak sözleşmesi üzerinden doğrulanıyor.
- `scripts/quality-check.mjs` App importunu, eski inline tanımın kaldırılmasını ve loader'ın erişilebilirlik/markup sözleşmesini denetliyor.
- İlk ara CI denemelerinde modülün named export eksikliği yakalandı; export düzeltildi. Ara başarısız denemeler GitHub Actions geçmişinde korunuyor.
- Doğrulanmış head: `4eb94c6aba5050f57eb148ab9d960d2ff327d4ba`.
- Push CI [run #50895582008](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50895582008) ve PR CI [run #50895592016](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50895592016) başarılı tamamlandı; her iki job'daki 22/22 adım geçti.
- Chromium kurulumu, Playwright E2E, production build, güvenlik/bağımlılık denetimleri ve Cloudflare Pages preview header/cache doğrulamasında başarısız adım yok.
- PR #26 taslak ve açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — GlobalCommandMenu bileşeninin ayrıştırılması ve çift CI doğrulaması

- Global komut/arama menüsü ve komut rota kataloğu `src/App.jsx` içinden `src/components/GlobalCommandMenu.jsx` modülüne taşındı.
- `App.jsx` yeni bileşeni import ediyor; inline `commandItems` ve `GlobalCommandMenu` tanımları kaldırıldı. Menü rotaları, Ctrl/Meta+K kısayolu, `kizil:open-search` olayı, Escape ile kapatma, odak yönetimi ve dialog/listbox erişilebilirlik işaretlemesi korundu.
- `tests/globalCommandMenu.test.js` ile dokuz navigasyon hedefi, klavye/özel olay davranışları ve erişilebilirlik/odak sözleşmesi denetleniyor. `scripts/quality-check.mjs` App importunu ve modül sözleşmesini de kontrol ediyor.
- Doğrulanmış head: `e840f7e43a8b9cb6106ef0455ce9eae656e28a00`.
- Push CI [run #50896529077](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50896529077) ve PR CI [run #50896544511](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50896544511) başarılı tamamlandı; her iki job'daki 22/22 adım geçti.
- Her iki koşuda da birim testleri, production build, Chromium E2E, güvenlik/bağımlılık denetimleri ve Cloudflare Pages preview kontrollerinde başarısız adım yok.
- PR #26 taslak ve açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — BackToTop bileşeninin ayrıştırılması ve CI doğrulaması

- Yukarı çıkma kontrolü `src/App.jsx` içinden `src/components/BackToTop.jsx` modülüne taşındı; App yeni modülü import ediyor ve eski inline tanım kaldırıldı.
- 650 px görünürlük eşiği, pasif scroll listener, unmount sırasında listener temizliği, smooth scroll davranışı ve erişilebilir Türkçe aria-label korundu.
- `tests/backToTop.test.js` ile modül bağlantısı ve scroll davranışı için regresyon kontrolleri eklendi; `scripts/quality-check.mjs` aynı mimari sözleşmeyi doğruluyor.
- Doğrulanan commit: `a280ab0503363732a3108823ae398e1d8f745eae`.
- Push CI [run #50897187295](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50897187295) ve PR CI [run #50897192567](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50897192567) başarıyla tamamlandı; her iki job 22/22 adımı geçti.
- PR #26 taslak/açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — CustomCursor bileşeninin ayrıştırılması ve çift CI doğrulaması

- Özel imleç `src/App.jsx` içinden `src/components/CustomCursor.jsx` modülüne taşındı; App modülü import ediyor ve eski inline fonksiyon kaldırıldı.
- Fine-pointer ve reduced-motion tercihleri, requestAnimationFrame ile hareket güncellemesi, pointerleave davranışı, frame/listener temizliği ve aria-hidden işaretlemesi korundu.
- `tests/customCursor.test.js` iki regresyon testi içeriyor; `scripts/quality-check.mjs` modül bağlantısı ve hareket tercihi sözleşmesini denetliyor.
- Doğrulanan head: `59064bb52decc60ea3a89943cbe11ef417894821`.
- Push CI [run #50897662832](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50897662832) ve PR CI [run #50897659294](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50897659294) başarılı tamamlandı; her iki job 22/22 adımı geçti.
- PR #26 taslak/açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — MediaLightbox bileşeninin ayrıştırılması ve çift CI doğrulaması

- Görsel önizleme/lightbox bileşeni `src/App.jsx` içinden `src/components/MediaLightbox.jsx` modülüne taşındı; App yeni modülü import edip render ediyor.
- Görsel tıklama istisnaları (bağlantı/buton içindeki görseller, marka/footer işaretleri ve site loader), Escape ile kapatma, modal erişilebilirlik işaretlemesi, odak yönetimi, Tab odağı ve body scroll kilidinin temizliği korundu.
- `tests/mediaLightbox.test.js` içinde modül bağlantısı, tıklama istisnaları, dialog semantiği, klavye/odak ve scroll cleanup için 3 regresyon testi eklendi.
- Push CI [run #50898232953](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50898232953) ve PR CI [run #50898236635](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50898236635) başarılı tamamlandı; her iki job 22/22 adımı geçti.

## 2026-12-21 — ScrollProgress bileşeninin ayrıştırılması ve çift CI doğrulaması

- Sayfa ilerleme çubuğu ve bölüm göstergesi `src/App.jsx` içinden `src/components/ScrollProgress.jsx` modülüne taşındı; mevcut progress hesaplaması, bölüm keşfi ve aktif bölüm davranışı korundu.
- Pasif scroll dinleyicileri, resize güncellemesi, dinamik içerik için `MutationObserver`, observer disconnect ve tüm olay dinleyicilerinin unmount temizliği korundu.
- Progressbar ve bölüm navigasyonu için erişilebilir etiket/değerler doğrulandı.
- `tests/scrollProgress.test.js` içinde App bağlantısı, progress semantiği, bölüm keşfi ve observer yaşam döngüsü için 3 regresyon testi eklendi; kalite kontrolüne statik mimari/erişilebilirlik guard'ları eklendi.
- Push CI [run #50898353314](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50898353314) ve PR CI [run #50898358898](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50898358898) başarılı tamamlandı; her iki job 22/22 adımı geçti.

## 2026-12-21 — AppErrorBoundary bileşeninin ayrıştırılması ve hata kurtarma doğrulaması

- Uygulama hata sınırı `src/App.jsx` içinden `src/components/AppErrorBoundary.jsx` modülüne taşındı; rota içeriğini sarmalayan App bağlantısı korundu.
- React hata yakalama, kısa teknik hata ayrıntısı, erişilebilir alert durumu, sayfayı yenileme ve ana sayfaya dönme seçenekleri korundu.
- `tests/appErrorBoundary.test.js` ile bileşen bağlantısı, hata yakalama ve kurtarma arayüzü için 2 regresyon testi eklendi; `quality:check` modül sözleşmesini doğruluyor.
- İlk kalite guard denemeleri başarısız oldu: testler 43/43 geçmesine rağmen eski kalite kontrolü hata ayrıntısını doğrudan `src/App.jsx` içinde arıyordu. Kontrol, çıkarılmış `src/components/AppErrorBoundary.jsx` modülünü okuyacak şekilde düzeltildi; başarısız CI geçmişi korunmuştur.
- Son doğrulanmış head: `04ba5fcb3ff93222d163d537011baa72525d0269`.
- Push CI [run #50898670396](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50898670396) ve PR CI [run #50898678422](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50898678422) başarılı tamamlandı; her iki job 22/22 adımı geçti.
- PR #26 taslak/açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — Ortak portal Modal bileşeninin ayrıştırılması ve çift CI doğrulaması

- Yönetim/müşteri çalışma alanlarında kullanılan ortak modal `src/App.jsx` içinden `src/components/Modal.jsx` modülüne taşındı; tüm mevcut çağrı noktaları aynı bileşeni kullanıyor.
- Escape ile kapatma, arka plan tıklaması, otomatik odaklanan kapatma düğmesi ve dialog erişilebilirlik işaretlemesi korundu.
- `tests/modal.test.js` içinde modül bağlantısı, dialog semantiği, kapatma davranışları ve listener temizliği için 2 regresyon testi eklendi; `quality:check` statik mimari guard'ı eklendi.
- Push CI [run #50899517596](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50899517596) ve PR CI [run #50899527367](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50899527367) başarılı tamamlandı; her iki job 22/22 adımı geçti.

## 2026-12-21 — Support ve Legal sayfalarının modülerleştirilmesi

- Destek/SSS sayfası `src/components/Support.jsx`, gizlilik/KVKK/çerezler/kullanım koşulları sayfaları `src/components/Legal.jsx` modüllerine taşındı.
- Destek SSS aç/kapat etkileşimi, iletişim ve müşteri paneli bağlantıları; dört hukuki belge varyantı, mevcut metinler ve belgelerin yayına hazırlık taslağı olduğu uyarısı korundu.
- `tests/supportPage.test.js` ve `tests/legalPage.test.js` ile rota bağlantıları, SSS davranışı, belge türleri ve taslak açıklaması için 4 regresyon testi eklendi. `quality:check` modül ve rota guard'larıyla genişletildi.
- Doğrulanmış head: `e003a333304ca08155b8dccda2e6eb4d20e96d6a`.
- Push CI [run #50899830259](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50899830259) ve PR CI [run #50899845743](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50899845743) başarılı tamamlandı; her iki job 22/22 adımı geçti.
- PR #26 taslak/açık; `main` değişmedi. Faz 7B başlatılmadı.


## 2026-12-21 — Müşteri SettingsPage bileşeninin ayrıştırılması ve çift CI doğrulaması

- Müşteri çalışma alanındaki profil/güvenlik ayarları `src/App.jsx` içinden `src/components/SettingsPage.jsx` modülüne taşındı.
- Demo profilinin yalnızca güvenli `sessionStore` adaptörü üzerinden okunup yazılması, kaydetme geri bildirimi ve backend gerektiren şifre işlemlerinin devre dışı olduğu açıklaması korundu.
- `tests/settingsPage.test.js` içinde App bağlantısı, oturum depolama adaptörü ve demo sınırları için 2 regresyon testi eklendi; `quality:check` statik guard'ı eklendi.
- Doğrulanmış head: `0caee697282993a41ad41dbec32f6b6f28d20251`.
- Push CI [run #50900132491](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50900132491) ve PR CI [run #50900144587](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50900144587) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Ana sayfa ScrollStory ve ProductCard modülerleştirmesi

- Ana sayfadaki üç aşamalı süreç anlatımı `src/components/ScrollStory.jsx`, ürün kartı `src/components/ProductCard.jsx` modüllerine taşındı.
- Süreç adımları, başlıklar, etiketler ve ilerleme görseli; ürün durumu, görsel alanı, açıklama, özellik listesi ve ürün rotası korundu.
- `tests/scrollStory.test.js` ve `tests/productCard.test.js` ile toplam 4 regresyon testi eklendi; `quality:check` App bağlantısı ve içerik sözleşmelerini denetliyor.
- Doğrulanmış head: `31ecb74f41097bd4c8c42847944806f9267787ec`.
- Push CI [run #50900395854](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50900395854) ve PR CI [run #50900403995](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50900403995) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Ana sayfa ProductPreview bileşeninin ayrıştırılması ve çift CI doğrulaması

- SahaLink ürün deneyimi önizlemesi `src/App.jsx` içinden `src/components/ProductPreview.jsx` modülüne taşındı.
- Dashboard maketi, operasyon metrikleri, haftalık performans grafiği, son aktiviteler ve ürün önizleme etiketleri korundu.
- `tests/productPreview.test.js` ile App bağlantısı ve ana görsel/içerik sözleşmesi için 2 regresyon testi eklendi; `quality:check` statik guard'ı güncellendi.
- Doğrulanmış head: `f067078530613a75b0a7b91752f6861564c50964`.
- Push CI [run #50900685158](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50900685158) ve PR CI [run #50900696374](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50900696374) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Ana sayfa rotasının bağımsız modüle taşınması

- Ana sayfa bileşeni `src/App.jsx` içinden `src/pages/Home.jsx` modülüne taşındı; kök rota yeni modülü render ediyor.
- Hero, manifesto, hizmet ekosistemi, ürün vitrini ve daha önce ayrıştırılmış `ScrollStory`, `ProductPreview`, `ProductCard` bileşenleri aynı sayfa akışında korundu.
- `tests/homePage.test.js` ile kök rota ve ana sayfa içerik sözleşmesi eklendi. Parent sayfa taşındıktan sonra üç eski çocuk testi render çağrısını yanlışlıkla `App.jsx` içinde aradığı için ilk CI denemesi `npm test` aşamasında başarısız oldu; kontroller doğru sahip modül olan `src/pages/Home.jsx` dosyasına taşındı. Başarısız denemeler CI geçmişinde korunmuştur.
- App'ten Home'a taşınan hook ve içerik importları temizlendi. Bu temizlik sonrası Push CI [run #50901335180](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50901335180) ve PR CI [run #50901343135](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50901343135) başarılı tamamlandı.

## 2026-12-21 — Services sayfasının ayrıştırılması ve React import düzeltmesi

- Hizmetler sayfası `src/App.jsx` içinden `src/pages/Services.jsx` modülüne taşındı; hizmet seçici, detay içerikleri, süreç bölümü ve mevcut rota korundu.
- `tests/servicesPage.test.js` ile sayfa bağlantısı, aktif hizmet seçimi ve süreç içeriği için 2 regresyon testi eklendi; `quality:check` mimari/etkileşim guard'larıyla güncellendi.
- İlk lint koşusu yeni modüldeki `React.createElement` kullanımının React import'u olmadan kalmasını yakaladı. Düzeltmede React import'u eklendi ve artık App'te kullanılmayan `services` içeriği import'u temizlendi. Bu ara başarısız CI denemeleri korunmuştur.
- Son doğrulanmış head: `858b051ca3241640a0b3f787efc42f79c4f0e9cd`.
- Push CI [run #50901683016](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50901683016) ve PR CI [run #50901691135](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50901691135) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Solutions sayfasının ayrıştırılması ve çift CI doğrulaması

- Çözüm senaryoları sayfası `src/App.jsx` içinden `src/pages/Solutions.jsx` modülüne taşındı.
- Dört iş senaryosu (saha operasyonları, yönetim/raporlama, yapay zekâ/otomasyon ve müşteri deneyimi), aktif senaryo seçimi, problem/çözüm anlatımı ve iletişim çağrıları korundu.
- `tests/solutionsPage.test.js` ile rota bağlantısı, senaryo seçenekleri ve etkileşim için 2 regresyon testi eklendi; `quality:check` guard'ları güncellendi.
- Push CI [run #50902227764](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50902227764) ve PR CI [run #50902237008](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50902237008) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Products sayfasının ayrıştırılması ve çift CI doğrulaması

- SahaLink ürün sayfası `src/App.jsx` içinden `src/pages/Products.jsx` modülüne taşındı.
- Ürün hero alanı, ürün görseli/arayüz maketi, operasyon kabiliyetleri, SahaLink Intelligence metni ve iletişim çağrıları korundu.
- `tests/productsPage.test.js` ile rota bağlantısı, SahaLink sunumu ve kabiliyet içeriği için 2 regresyon testi eklendi; `quality:check` sayfa sözleşmesiyle güncellendi.
- App'ten taşınan ürün verisi ve ikon importları temizlendi.
- Push CI [run #50902369763](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50902369763) ve PR CI [run #50902526069](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50902526069) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — About sayfasının ayrıştırılması ve çift CI doğrulaması

- Hakkımızda/yaklaşım sayfası `src/App.jsx` içinden `src/pages/About.jsx` modülüne taşındı.
- Stüdyo manifestosu, dört çalışma ilkesi, küçük/odaklı çalışma modeli ve strateji-tasarım-mühendislik anlatımı korundu.
- `tests/aboutPage.test.js` ile rota bağlantısı, dört ilke ve sayfa içerik sözleşmesi için 2 regresyon testi eklendi; `quality:check` guard'ları güncellendi.
- App'ten About'a taşınan ikon importları temizlendi.
- Push CI [run #50902930560](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50902930560) ve PR CI [run #50902940423](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50902940423) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Contact sayfasının ayrıştırılması ve form regresyon kontrolleri

- İletişim sayfası `src/App.jsx` içinden `src/pages/Contact.jsx` modülüne taşındı.
- Form doğrulaması, zorunlu alanlar ve uzunluk sınırları, KVKK/gizlilik bağlantıları, gönderim sonrası prototip uyarısı ve form sıfırlama davranışı korundu.
- `tests/contactPage.test.js` ile rota, HTML doğrulama kuralları, gizlilik bağlantıları ve frontend-only gönderim açıklaması için 2 regresyon testi eklendi; `quality:check` form güvenliği guard'larıyla genişletildi.
- Push CI [run #50903117084](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50903117084) ve PR CI [run #50903125972](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50903125972) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Auth demo sayfalarının ayrıştırılması ve kalite guard düzeltmesi

- Müşteri ve yönetici demo giriş ekranları `src/App.jsx` içinden `src/pages/Auth.jsx` modülüne taşındı; her iki rota ve `onAuthorized` geri çağrısı korundu.
- Oturum tabanlı demo işareti, App içindeki bellek yedeği, parola görünürlüğü, form doğrulaması ve gerçek kimlik doğrulaması olmadığına ilişkin açıklamalar korundu.
- `tests/authPage.test.js` ile iki demo rotası, güvenli oturum saklama ve kullanıcı bilgilendirmeleri için 2 regresyon testi eklendi.
- İlk CI denemesinde App'ten `useNavigate` import'u kaldırılmıştı; PortalLayout bu hook'u hâlâ kullandığı için import geri eklendi. Sonraki kalite kontrol denemesi `onAuthorized` geri çağrısını eski konum olan App içinde arıyordu; guard yeni `Auth.jsx` modülünü denetleyecek şekilde düzeltildi. Ara başarısız CI kayıtları korunmuştur.
- Doğrulanmış head: `54d46707d3a75d9b9191ce6c7790ca778b056bc8`.
- Push CI [run #50903749324](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50903749324) ve PR CI [run #50903761326](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50903761326) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-21 — Demo ContentManager bileşeninin ayrıştırılması ve çift CI doğrulaması

- Yönetim panelindeki örnek site içerik listesi ve ekle/düzenle modalı `src/App.jsx` içinden `src/components/ContentManager.jsx` modülüne taşındı.
- İçeriklerin yalnızca demo oturumunda tutulduğu uyarısı, başlık/açıklama zorunlu alan doğrulaması, taslak/yayında durumu ve mevcut ortak Modal bileşeni korundu.
- `tests/contentManager.test.js` ile App bağlantısı, demo sınırı ve form doğrulaması için 2 regresyon testi eklendi; `quality:check` guard'ı güncellendi.
- Push CI [run #50904261458](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50904261458) ve PR CI [run #50904273697](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/50904273697) başarılı tamamlandı; her iki job 22/22 adımı geçti.


## 2026-12-22 — PortalLayout bileşeninin ayrıştırılması

- Müşteri ve yönetici portalının ortak kabuk bileşeni `src/App.jsx` içinden `src/components/PortalLayout.jsx` modülüne taşındı.
- Yönetici/müşteri navigasyon listeleri, daraltılabilir kenar çubuğu, demo bildirim menüsü, profil menüsü, oturum kapatma yönlendirmeleri ve demo çalışma alanı uyarısı korundu.
- `tests/portalLayout.test.js` ile modül bağlantısı, iki rolün yönlendirme/oturum anahtarları ve erişilebilir menü durumları için 3 regresyon testi eklendi; `quality:check` mimari guard'ı güncellendi.
- Bu değişiklik yalnızca Faz 7A modülerleştirme kapsamındadır; arayüz tasarımı veya demo işlevleri değiştirilmedi. CI sonucu tamamlanmadan başarılı kabul edilmeyecektir.


### PortalLayout CI düzeltme kaydı

- İlk Push CI [run #51126740892](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51126740892), `quality:check` içindeki mobil portal başlığı guard'ının metni artık App yerine ayrıştırılan `PortalLayout.jsx` içinde araması nedeniyle başarısız oldu. Birim testleri 76/76 geçti; hata ürün kodu derlemesinden değil, taşınan bileşeni eski dosyada arayan statik guard'dan kaynaklandı.
- Guard yeni modül konumuna taşındı. Ayrıştırma sonrası kullanılmayan App import'ları da temizlendi. Başarılı sonuç için düzeltme commit'inin Push ve PR CI doğrulaması bekleniyor.


- İkinci düzeltme CI [run #51126994030](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51126994030) ve PR CI [run #51127008254](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51127008254) içinde lint aşamasında durdu: guard taşınırken artık kullanılmayan `appSource` değişkeni kalmıştı. Ürün kodu lint hatası değildi; kullanılmayan değişken kaldırıldı. Bu ara başarısızlıklar geçmiş CI kaydı olarak tutuluyor.


- Üçüncü Push CI [run #51127244600](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51127244600) içinde 15 adıma kadar ilerledi; bu kez Faz 6 yönetim navigasyonu guard'ı admin menü yollarını yalnızca `App.jsx` içinde aradığı için başarısız oldu. Navigasyon artık `PortalLayout.jsx` içinde bulunduğundan Faz 6 rota guard'ı iki modülü birlikte tarayacak şekilde düzeltildi. Bu da taşınan kodun işlev hatası değil, statik doğrulamanın eski dosya varsayımıdır; CI yeniden çalıştırılacaktır.


## 2026-12-22 — PortalLayout ayrıştırmasının CI doğrulaması

- PortalLayout kod head'i için düzeltmelerden sonraki Push CI [run #51127470814](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51127470814) ve PR CI [run #51127475553](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51127475553) başarılı tamamlandı; iki job da 22/22 adımı geçti.
- Son doğrulamada 76/76 birim testi, quality check, ESLint, secret/dependency audit, production build, bundle gzip bütçeleri, Chromium E2E ve Cloudflare Pages preview security/cache header kontrolleri başarılı.
- Doğrulanmış kod/kalite guard head'i: `d92ba0c1b3c628b3c405096fb8770b68bbda8734`.

## 2026-12-22 — AdminActivityCenter bileşeninin ayrıştırılması

- Yönetim merkezindeki bildirim listesi, okundu/okunmadı filtreleri, toplu okundu işaretleme, bildirim kuralları ve aktivite akışı `src/App.jsx` içinden `src/components/AdminActivityCenter.jsx` modülüne taşındı.
- Ortak demo storage bağlantısı, arama/kategori filtreleri, boş durumlar ve bildirimlerin müşteri/proje/destek/teklif akışlarıyla ilişkisi korundu.
- `tests/adminActivityCenter.test.js` ile rota bağlantısı, paylaşılan veri kaynakları, filtreler ve erişilebilir boş durumlar için 3 regresyon testi eklendi; ilgili Faz 6 kalite guard'ları yeni modül yoluna göre güncellendi.
- Bu değişiklik arayüz tasarımını veya demo davranışını değiştirmeyi hedeflemez. CI sonuçları tamamlanmadan başarılı kabul edilmeyecektir.


- AdminActivityCenter ilk PR CI [run #51128142510](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51128142510) lint aşamasında yeni test dosyasındaki regex'te gereksiz `<` kaçışı nedeniyle durdu. Rota kontrolü regex yerine doğrudan metin eşleşmesine çevrildi. Bu ara başarısız CI kaydı korunuyor; düzeltme sonrası iki CI tekrar çalıştırılacak.


## 2026-12-22 — AdminMediaLibrary bileşeninin ayrıştırılması

- Yönetim merkezinin medya kütüphanesi `src/App.jsx` içinden `src/components/AdminMediaLibrary.jsx` modülüne taşındı.
- Klasör/tür/kullanım filtreleri, arama, yerel görsel önizlemesi, 800 KB demo yükleme sınırı, dosya ayrıntıları ve silme onayı korundu.
- Proje veya blog içeriği tarafından kullanılan medya varlıklarının silinmesini engelleyen çapraz modül kontrolü korundu.
- `tests/adminMediaLibrary.test.js` ile modül/rota bağlantısı, yükleme sınırları, ortak demo veri kaynakları ve bağlı varlık koruması için 3 regresyon testi eklendi.
- Kalite guard'ları yeni modül yoluna taşındı; yönetim rota ve ekip/medya yönetişimi kontrolleri yeni bileşeni de tarayacak şekilde güncellendi. CI tamamlanmadan başarılı kabul edilmeyecek.


- İlk AdminMediaLibrary Push CI [run #51130145045](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51130145045) lint aşamasında yeni regresyon testinde iki aria-label sabitinin JavaScript string tırnaklarının çakışması nedeniyle durdu. Test beklentileri tek tırnaklı dış stringlerle düzeltildi. Bu test yazımı kaynaklı ara CI hatası devlog'da tutuluyor; yeni Push/PR CI sonucu bekleniyor.


## 2026-12-22 — AdminContentStudio bileşeninin ayrıştırılması

- Blog ve içerik editörü `src/App.jsx` içinden `src/components/AdminContentStudio.jsx` modülüne taşındı.
- İçerik oluşturma/düzenleme, slug normalizasyonu ve benzersizlik kontrolü, ileri tarihli zamanlama doğrulaması, SEO alanları, biçimlendirme kontrolleri ve önizleme korundu.
- Medya kütüphanesiyle ortak kapak görseli seçimi ve aynı demo depodaki içerik kayıtları korundu.
- `tests/adminContentStudio.test.js` ile rota/modül bağlantısı, slug ve zamanlama kuralları, SEO, önizleme ve medya seçimi için 3 regresyon testi eklendi.
- Faz 6 editör ve rota kalite guard'ları yeni modül konumuna güncellendi. CI sonuçları gelmeden değişiklik başarılı sayılmayacak.


- İlk AdminContentStudio Push CI [run #51131042701](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51131042701) içinde 85 testten 84'ü geçti. Tek başarısızlık yeni regresyon testinin yeni içerik kaydını listenin başına ekleyen gerçek `...list` ifadesini beklememesiydi. Ürün kodunda hata bulunmadı; test beklentisi gerçek ekleme davranışıyla hizalandı. Bu ara CI kaydı korunuyor.


## 2026-12-22 — AdminCatalog bileşeninin ayrıştırılması

- Hizmet ve ürün kataloğu `src/App.jsx` içinden `src/components/AdminCatalog.jsx` modülüne taşındı.
- Katalog oluşturma/düzenleme/silme, arama, tür ve yayın durumu filtreleri, taslak/yayında geçişi ve paylaşılan demo veri deposu korundu.
- Paket seçenekleri için çok satırlı veri ayrıştırma, fiyat/kolon doğrulaması, özellik listeleri ve kart fiyat gösterimi korundu; teklif editörünün okuyacağı katalog veri sözleşmesi değiştirilmedi.
- `tests/adminCatalog.test.js` ile rota bağlantısı, CRUD/yayın akışı ve paket fiyatlandırması için 3 regresyon testi eklendi.
- Kalite guard'ları yeni modül yoluna taşındı; katalogdan teklif kalemi seçme akışı mevcut AdminOffers modülünde doğrulanmaya devam edecek. CI tamamlanmadan başarılı kabul edilmeyecek.


- İlk AdminCatalog Push CI [run #51140814031](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51140814031) ve PR CI [run #51140825389](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51140825389) yeni test dosyasındaki iki aria-label sabitinin dış/iç tırnak çakışması nedeniyle lint aşamasında durdu. Test beklentilerinin string literal yazımı düzeltildi; ürün modülünde lint kaynaklı hata saptanmadı. Bu ara başarısız CI kayıtları korunuyor.


## 2026-12-22 — AdminOffers bileşeninin ayrıştırılması

- Teklif, sipariş ve sözleşme yönetimi `src/App.jsx` içinden `src/components/AdminOffers.jsx` modülüne taşındı.
- Teklif oluşturma/düzenleme, katalog ve paket seçimi, müşteri/proje/sipariş bağlantılarını eşitleme, durum takibi ve sözleşme yaşam döngüsü korundu.
- Kabul edilen tekliflerin deterministik kimliklerle siparişe/projeye dönüştürülmesi, tekrarlı dönüşümlerin engellenmesi, müşteri proje listesinin güncellenmesi ve aktivite/bildirim üretimi korundu. Bildirim işleyicisi route üzerinden prop olarak geçirildi; mevcut kural ve kayıt mantığı değiştirilmedi.
- Yazdırılabilir demo teklif belgesi ve resmî belge olmadığına ilişkin uyarı korundu.
- `tests/adminOffers.test.js` ile modül/rota/notify bağlantısı, ilişkili kayıt eşitleme ve idempotent dönüşüm/sözleşme akışı için 3 regresyon testi eklendi.
- Faz 6 ticari akış, dönüşüm, route ve katalogdan teklif seçimi kalite guard'ları yeni modül konumuna güncellendi. CI sonuçları tamamlanmadan başarılı kabul edilmeyecek.


- İlk AdminOffers PR CI [run #51141832181](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51141832181) yeni testteki Teklif ara aria-label sabitinin tırnak çakışması ve kalite guard'ındaki artık kullanılmayan ara değişken nedeniyle lint aşamasında durdu. Test literal'i düzeltildi ve guard değişkeni gerçekten kullanılacak şekilde bağlandı. Bu ara CI hatası devlog'da tutuluyor.


- AdminOffers düzeltme denemesinin ilk Push CI [run #51142256503](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51142256503) kalite guard aşamasında durdu: teklif bildirimi artık route üzerinden verilen `notify` prop'u ile tetiklendiğinden, bildirim regresyon guard'ı eski doğrudan fonksiyon çağrısını arıyordu. Guard yeni prop çağrısını da doğrulayacak şekilde güncellendi. Bu ara CI başarısızlığı devlog'da tutuluyor.


- AdminOffers kalite guard'ının ikinci turu Push CI [run #51142502335](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51142502335) içinde arşivlenmiş müşteriye yeni teklif oluşturmayı engelleyen kuralın eski `App.jsx` konumunda aranması nedeniyle durdu. Guard, kuralın yeni `AdminOffers.jsx` modülünde de taranacağı şekilde güncellendi. Bu ara başarısız CI kaydı korunuyor.


## 2026-12-22 — AdminProjects bileşeninin ayrıştırılması

- Proje yönetim panosu ve detay çalışma alanı `src/App.jsx` içinden `src/components/AdminProjects.jsx` modülüne taşındı.
- Proje oluşturma/düzenleme, müşteri-proje ilişkilerinin eşitlenmesi, durum panosu, arama/filtreler, arşivleme ve yeniden etkinleştirme akışları korundu.
- Projeye bağlı dosya yükleme (800 KB demo sınırı), görsel yerel önizlemesi, dosya kaldırma ve yalnızca ilgili projeye ait aktivite geçmişi korundu.
- Bildirim üretimi route üzerinden verilen `notify` prop'u ile sürdürülerek mevcut kural tabanlı bildirim altyapısı korundu.
- `tests/adminProjects.test.js` ile rota/notify bağlantısı, müşteri ilişkisi ve arşiv yaşam döngüsü, dosya sınırları ve proje kapsamlı aktivite için 3 regresyon testi eklendi.
- Proje, route ve arşivlenmiş müşteri kalite guard'ları yeni modül konumuna güncellendi. CI sonuçları tamamlanmadan başarılı kabul edilmeyecek.


- AdminProjects ilk Push CI [run #51143340394](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51143340394) içinde bildirim guard'ının proje güncelleme olayını eski doğrudan `addAdminNotification` çağrısı olarak araması nedeniyle durdu. Proje ve teklif bildirimleri route üzerinden `notify` prop'u kullandığından, guard iki modülün prop çağrılarını doğrulayacak şekilde genişletildi. Bu ara CI başarısızlığı devlog'da tutuluyor.


## 2026-12-22 — AdminSettingsCenter bileşeninin ayrıştırılması

- Yönetici profil, ekip üyeleri, rol/yetki matrisi, sistem tercihleri, güvenlik tercihleri ve işlem kayıtları ekranı `src/App.jsx` içinden `src/components/AdminSettingsCenter.jsx` modülüne taşındı.
- Ortak demo veri deposu, profil güncelleme, yinelenen e-posta kontrolü, ekip üyesi ekleme/düzenleme/kaldırma, yetki matrisi ve audit kayıtları korundu.
- `tests/adminSettingsCenter.test.js` ile rota/modül bağlantısı, veri sözleşmesi, ekip/yetki/audit akışları ve demo güvenlik sınırları için 3 regresyon testi eklendi.
- Faz 6 yönetim ayarları ve rota kalite guard'ları yeni modül konumuna güncellendi. Push/PR CI sonuçları tamamlanmadan değişiklik başarılı kabul edilmeyecek.


- AdminSettingsCenter ayrıştırması sonrası ilk Push CI [run #51144804091](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51144804091) tüm lint ve birim test aşamalarını geçti; `quality:check` içindeki eski governance guard'ı ayarlar bileşenini artık App.jsx içinde aradığı için durdu. Guard yeni `AdminSettingsCenter.jsx` modülünü okuyacak şekilde güncellendi. Bu CI sonucu modül davranışı hatası değil, taşınan bileşenin eski dosya konumuna bağlı statik kontrol varsayımıdır.


- Settings modülünün App.jsx dışına alınmasından sonraki ilk düzeltme CI'ları [Push #51145022936](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51145022936) ve [PR #51145034877](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51145034877) lint aşamasında durdu. Taşınan ayar ekranına ait `X`, `Lock` ve kullanılmayan görsel/klasör ikon importları App.jsx'te kalmıştı; yalnızca artık kullanılmayan importlar temizlendi. Ürün davranışı değiştirilmedi.


- İkinci lint doğrulamasında Push [#51145195916](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51145195916) ve PR [#51145211890](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51145211890) kontrolleri, App.jsx'te artık başka yerde kullanılmayan `mediaSeed`, `postSeed` ve `catalogSeed` importlarını yakaladı. Bu seed importları daha önce ayrıştırılmış medya/içerik/katalog modüllerinde kullanıldığından App.jsx'ten temizleniyor.


- Push CI [#51145356055](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51145356055) logları, lint aşamasında governance guard'ı yeniden düzenlenirken artık kullanılmayan `governanceApp` değişkeninin kaldığını gösterdi. Değişken kaldırılıyor; medya ve ayarlar modülleri zaten doğrudan okunuyor. Diğer önceki kontroller (smoke, secret scan, dependency audit) başarılıydı.


- Settings modülü için sonraki kalite çalıştırmasında 97/97 birim testi geçti; quality guard, mobil rol/yetki matrisi markup'ını hâlâ `AdminOffers` ve `App.jsx` kaynaklarında aradığı için durdu. İlgili guard artık ayrıştırılmış `AdminSettingsCenter.jsx` dosyasını da tarayacak. Bu, taşınan ayar arayüzüne ait eski dosya-bağımlı doğrulama kuralının güncellenmesidir.


## 2026-12-22 — AdminCustomers ve AdminSupport bileşenlerinin ayrıştırılması

- Müşteri CRM ekranı `src/components/AdminCustomers.jsx` modülüne taşındı. Müşteri arama/segment/durum filtreleri, sıralama, sayfalama, profil, teklif-sipariş-destek geçmişi, düzenleme, arşivleme ve yeniden aktifleştirme akışları korundu.
- Destek merkezi `src/components/AdminSupport.jsx` modülüne taşındı. Paylaşılan demo konuşmaları, müşteri/proje ilişkisi, arama/filtreler, yanıt, atama, öncelik, kapatma/yeniden açma ve yeni talep akışları korundu.
- Bildirimler mevcut kural tabanlı `addAdminNotification` işleyicisinden prop olarak aktarılıyor; backend veya kimlik doğrulama katmanına dokunulmadı.
- Her modül için regresyon testleri ve kalite scriptinde modül konumuna duyarlı guard güncellemeleri eklendi. CI sonuçları tamamlanmadan bu ayrıştırma başarılı kabul edilmeyecek.


- İlk modül ayrıştırma CI'si öncesi ek kalite taramasında eski müşteri portalı guard'larından birinin `AdminSupport` fonksiyonunu yalnızca App.jsx içinde aradığı görüldü. Bu guard da yeni destek modülünü okuyacak şekilde güncellendi; davranış kodu değişmedi.


- İlk PR CI lint aşamasında destek talebi oluşturma yolundaki ikinci bildirim çağrısının prop adına dönüştürülmediği belirlendi. Bu çağrı da `notify` prop'una bağlandı; diğer bildirim ve destek işlevleri değişmedi.


- Güncel kalite çalıştırmasında tüm 97 birim testi geçti; bir eski portal guard'ı `AdminSupport` bileşenini hâlâ `function AdminSupport()` imzasıyla arıyordu. Guard, yeni `export function AdminSupport({notify})` imzasını doğrulayacak şekilde düzeltildi.


- Sonraki quality guard taramasında müşteri rotasının eski `<AdminCustomers/>` kullanımını beklediği görüldü. Rota artık bildirim işleyicisini prop olarak aldığı için guard bu bağlantıyı doğrulayacak şekilde güncellendi.


- Bir başka eski route guard'ı destek merkezinin bildirimsiz JSX kullanımını bekliyordu. Bu kontrol de güncel `notify` prop bağlantısına göre düzenlendi.


- Regresyon guard'larında modül dosyası ile App.jsx birlikte tarandığı için export edilmiş fonksiyon imzası yanlışlıkla inline tanım kabul ediliyordu. Kontroller, App.jsx'te inline tanım bulunmadığını ve ayrı modülde export'un mevcut olduğunu ayrı ayrı doğrulayacak şekilde düzeltildi.


- Bildirim kalite guard'ı müşteri ve destek işlemlerini hâlâ App.jsx içindeki doğrudan bildirim çağrıları olarak arıyordu. Ayrıştırılan iki modül de kontrol kapsamına eklendi ve tüm modüllerin `notify` prop sözleşmesi doğrulanacak şekilde güncellendi.


- Tekliften proje/sipariş dönüşüm guard'ında destek talebi oluşturma akışının aktif müşteri projesiyle ilişkilendirilmesi kontrolü de eski App.jsx konumuna bağlı kalmıştı. Destek modülü kalite taramasına eklendi.


## 2026-12-22 — AdminDashboard bileşeninin ayrıştırılması

- Yönetim kontrol merkezi `src/components/AdminDashboard.jsx` modülüne taşındı.
- Müşteri/proje/destek/teklif/aktivite ortak demo kayıtlarından beslenen KPI kartları, dönem seçimi, proje arama ve filtreleme, aktivite akışı, öncelikli operasyon uyarıları ve hızlı erişim bağlantıları korundu.
- Dashboard için bağımsız regresyon testleri ve quality-check modül konumu guard güncellemeleri eklendi. Backend veya ana dal değişikliği yapılmadı.


## Admin operasyon ekranlarının ayrıştırılması — 22 Aralık 2026
- Görev yönetimi, etkinlik/toplantı yönetimi ve proje zaman çizelgesi `src/components/AdminOperations.jsx` modülüne taşındı; `App.jsx` yalnızca modülü yönlendiriyor.
- Müşteri kapsamı, ortak demo depolama, müşteri portalıyla görev/takvim/zaman çizelgesi senkronizasyonu ve silme onayı davranışları korundu.
- `tests/adminOperations.test.js` ile modül bağlantısı, müşteri kapsamı, zaman çizelgesi başlangıç verisi ve yıkıcı işlem onayı için regresyon kontrolleri eklendi.
- `quality:check` artık çıkarılmış modülün kendisini doğruluyor; eski inline bileşen varsayımı kaldırıldı.

- İlk ayrıştırma CI turunda `quality:check` içindeki görev/takvim senkronizasyon guard'ının eski `App.jsx` konumunu aradığı görüldü; guard yeni `AdminOperations.jsx` modülünü kontrol edecek şekilde düzeltildi. Bu, uygulama regresyonu değil, taşınma sonrası güncellenmemiş test varsayımıydı.
- İkinci CI turunda destek rotası bağlantısını doğrulayan guard'ın da `App.jsx` kaynak metnini kapsaması gerektiği görüldü; denetim artık uygulama yönlendirmesi ile iki ayrıştırılmış modülü birlikte kontrol ediyor.
- CI kaynaklı üçüncü eski konum varsayımı da düzeltildi: zaman çizelgesi başlangıç verisi kontrolü artık `AdminOperations.jsx` modülünü doğruluyor.

- Son CI turunda görev, etkinlik ve zaman çizelgesi modülünün otomatik tarayıcı kapsamı da genişletildi: mobil viewport'ta görev oluşturma/silme onayı, etkinlik oluşturma/kart görünümü ve zaman çizelgesi aşamaları E2E ile doğrulanıyor.
- Yeni mobil E2E senaryosunda zaman çizelgesi alanlarının değerleri input kontrolünde tutulduğu için `row.hasText` seçicisinin input değerlerini yakalamadığı belirlendi. Test, erişilebilir `Aşama adı` etiketleri ve beklenen değerler üzerinden doğrulama yapacak şekilde düzeltildi; uygulama davranışında hata tespit edilmedi.

- Erişilebilirlik sertleştirmesi: ortak Modal bileşenine Escape ile kapatma, klavye odağı tuzağı, başlangıç odağı ve kapanışta tetikleyiciye odak iadesi eklendi. Admin silme onayı aynı erişilebilir Modal altyapısını kullanıyor. Portal ana içeriğine `main-content` hedefi eklendi; skip-link yönetim ve müşteri panellerinde de çalışıyor. Klavye odak döngüsü, Escape ve odak iadesi Playwright E2E kapsamına alındı.
- Ortak modal kalite guard'ları da güncellendi; odak tuzağı, başlangıç odağı, Escape ve kapanışta odağın tetikleyiciye dönmesi statik regresyon denetimine eklendi. Silme onayı için görsel stiller yeni ortak Modal yapısına taşındı.
- Modal odağı başlangıçta dialog kabına yerleştirildi; kullanıcı ilk tuş olarak Shift+Tab kullansa da odak son eyleme sarılıyor. Bu kenar durum E2E testine eklendi.

- `DataPage` ve demo dosya indirme yardımcı fonksiyonu `src/components/DataPage.jsx` içine ayrıştırıldı. Müşteri/proje/talep/fatura/lead tabloları, arama, detay ve yeni kayıt pencereleri, demo dosya indirme ve içerik yöneticisi yönlendirmesi korundu. App.jsx artık yalnızca çıkarılmış modülü rotalara bağlıyor; regresyon ve kalite guard'ları eklendi. Güncel Push/PR CI doğrulaması 6ec2b1d commit'inde başarılı.


## 2026-12-22 — DataPage ayrıştırması ve tam CI doğrulaması

- [x] `DataPage` ve demo dosya indirme yardımcısı `src/components/DataPage.jsx` modülüne ayrıştırıldı; içerik yöneticisi import yolu yeni modül yapısına göre doğrulandı.
- [x] Eski `quality-check` varsayımı düzeltildi: ContentManager artık App.jsx yerine DataPage.jsx üzerinden doğrulanıyor. Ürün kodunda davranış değişikliği yapılmadı.
- [x] Push CI [#51156878201](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51156878201) başarılı.
- [x] PR CI [#51156889124](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51156889124) başarılı.
- [x] Her iki CI da aynı head SHA `6ec2b1d1b694e3fee4389f2f13ef979fb4ba21ab` üzerinde tamamlandı: temiz kurulum, dev smoke, secret/security scan, dependency kontrolü/audit, ESLint, CSS ve duplicate audit, birim testleri, quality guard, production build, bundle bütçeleri, Chromium kurulumu, E2E ve Cloudflare Pages preview güvenlik/cache başlıkları başarılı.
- [x] Birim testleri: 108/108 başarılı.
- [x] Cloudflare Pages branch preview deploy: başarılı; CI preview HTTP header ve fingerprinted asset cache kontrolleri geçti.
- [ ] Fiziksel iPhone Safari ve gerçek ekran okuyucu testi hâlâ kullanıcı cihazında manuel kabul gerektirir.
- [ ] Production ana alan adı güvenlik başlıkları yalnızca main dağıtımından sonra doğrulanabilir; PR henüz merge edilmedi.
- [ ] CSS override gruplarının görsel regresyonla kontrollü sadeleştirilmesi ve kalan modülerleştirme devam edecek.



## 2026-12-22 — Legacy dashboard wrapper temizliği ve CI tekrar doğrulaması

- [x] App.jsx içindeki eski `Dashboard` wrapper kaldırıldı. Bu wrapper yalnızca eski, sabit verili müşteri dashboard varyantını içeriyordu; müşteri portalının gerçek ekranı zaten `CustomerWorkspace`, admin dashboard ise `AdminDashboard` modülündeydi.
- [x] `/admin` rotası doğrudan `AdminDashboard` bileşenine bağlandı. Dashboard iş mantığı, KPI hesaplamaları, filtreler ve uyarı sistemi değiştirilmedi.
- [x] Artık kullanılmayan `Button`, `Stat`, `siteContent.projects`, dashboard ikonları ve React Router `Link` importları App.jsx'ten temizlendi. `Stat.jsx` ortak bileşen olarak korundu; mevcut regresyon testi devam ediyor.
- [x] App.jsx kaynak boyutu 15.220 karakterden 11.429 karaktere indirildi (yaklaşık %24,9 azalma).
- [x] Admin dashboard rota testi ve quality guard, doğrudan modül rotasını ve eski wrapper/importların bulunmadığını doğrulayacak şekilde güncellendi.
- [x] Push CI [#51157783998](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51157783998) başarılı.
- [x] PR CI [#51157805833](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51157805833) başarılı; ikisi de head `24ef02a5b38584d55ea6a5dec74e7f9d88f8f108` üzerinde tamamlandı.
- [x] 108/108 birim testi ve 12/12 Chromium E2E senaryosu başarılı; lint, security/dependency audit, CSS/duplication audit, quality guard, production build ve preview HTTP security/cache headers kontrolleri geçti.
- [x] Production bundle: toplam JS 143.54 KB gzip, CSS 52.46 KB gzip, ana JS chunk 80.19 KB gzip; tanımlı bütçelerin altında.
- [ ] Fiziksel iPhone Safari, gerçek ekran okuyucu ve kapsamlı manuel kontrast/klavye kabulü kullanıcı cihazında tamamlanmalı.
- [ ] Production ana alan adı HTTP güvenlik başlıkları main dağıtımından sonra doğrulanmalı.



## 2026-12-22 — Klavye erişimi ve reduced-motion E2E kapsamı

- [x] Skip-link davranışı için Chromium E2E senaryosu eklendi: klavye odağı bağlantıya veriliyor, Enter ile ana içerik landmark'ına aktarım doğrulanıyor.
- [x] Kullanıcının işletim sistemi azaltılmış hareket tercihi için E2E senaryosu eklendi: `prefers-reduced-motion: reduce` altında belge kaydırmasının `auto` olduğu doğrulanıyor.
- [ ] Bu iki yeni E2E senaryosunun Push ve PR CI doğrulaması commit sonrasında bekleniyor.
- [ ] Bu otomatik kontroller fiziksel iPhone Safari, gerçek ekran okuyucu veya görsel kontrast incelemesinin yerine geçmez.


## 2026-12-22 — Portal klavye navigasyonu ve landmark doğrulaması

- [x] Müşteri ve yönetici portallarında skip-link üzerinden ana içerik alanına klavye odağı aktarımı için ayrı ayrı doğrulama eklendi.
- [x] Her iki portalın tek bir ana içerik landmark'ı sunduğu ve yan menülerinin erişilebilir isim taşıdığı E2E ile kontrol ediliyor.
- [ ] Yeni portal E2E senaryosunun Push ve PR CI doğrulaması commit sonrasında bekleniyor.
- [x] Önceki commit `a4ec73a` Push CI [#51160077207](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51160077207) ve PR CI [#51160093883](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51160093883) üzerinde başarılı: 108 birim testi, 14 Chromium E2E, lint, security/dependency audit, CSS/duplicate audit, quality guard, production build, bundle raporu ve preview HTTP security/cache başlıkları geçti.
- [ ] Otomatik landmark/klavye kontrolleri fiziksel cihaz, VoiceOver/NVDA veya gerçek kullanıcı testi değildir; manuel kabul gereksinimi devam eder.


- CI düzeltme notu: Portal landmark E2E senaryosunda URL regex literal'ındaki fazla kaçış karakteri ESLint tarafından yakalandı; yalnızca test ifadesi düzeltildi. Uygulama kodunda değişiklik yok. Düzeltme sonrası CI yeniden çalıştırılacak.


## 2026-12-22 — Portal landmark testleri ve CI sonucu

- [x] Müşteri ve yönetici panellerinde klavye ile skip-link kullanımını, ana içerik landmark'ını ve isimlendirilmiş navigasyon landmark'larını doğrulayan Chromium E2E senaryosu eklendi.
- [x] İlk test yazımında URL regex kaçış hatası ESLint tarafından yakalandı; test ifadesi düzeltildi ve devlog'a düzeltme notu işlendi. Uygulama kaynak kodu etkilenmedi.
- [x] Düzeltme commit'i `2ee42e4` için Push CI [#51161438466](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51161438466) başarılı.
- [x] PR CI [#51161451196](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51161451196) başarılı.
- [x] 108/108 birim testi ve 15/15 Chromium E2E senaryosu başarılı; smoke, security scan, dependency audit, ESLint, CSS audit, duplicate audit, quality guard, production build, bundle bütçeleri ve preview HTTP security/cache header kontrolleri geçti.
- [x] Bundle ölçümleri: JS 143.54 KB gzip, CSS 52.46 KB gzip, ana JS chunk 80.19 KB gzip.
- [ ] Fiziksel iPhone Safari, VoiceOver/gerçek ekran okuyucu ve kapsamlı görsel kontrast/klavye kabulü manuel kullanıcı testi gerektirir.
- [ ] Production ana alan adı HTTP güvenlik başlıkları main dağıtımı sonrasında doğrulanabilir.


## 2026-12-22 — Admin bildirim servisinin App.jsx dışına ayrıştırılması

- [x] Bildirim kuralı okuma, bildirim/aktivite kaydı oluşturma, kararlı event ID ile tekilleştirme ve güvenli storage hata izolasyonu `src/lib/adminNotificationService.js` modülüne taşındı.
- [x] `App.jsx` yalnızca servis fonksiyonunu import edip mevcut `notify` çağrı noktalarına aktarıyor; müşteri, proje, teklif ve destek iş akışlarının davranışı korunuyor.
- [x] `tests/adminNotificationService.test.js` içinde etkin/kapalı bildirim tercihleri, proje aktivite tekilleştirmesi, yinelenen event ID'leri ve storage hatası izolasyonu için 5 test eklendi.
- [x] `scripts/quality-check.mjs` mimari guard'ları yeni servis modülüne taşındı; eski inline fonksiyon bağımlılığı kaldırıldı.
- [x] İlk CI doğrulamasında quality guard'ın eski fonksiyon imzasını beklediği görüldü; guard yeni servis imzasına göre düzeltildi. İlk başarısız CI denemesi geçmişte korunuyor.
- [ ] Düzeltme sonrası Push CI ve PR CI son adımları (Chromium E2E ve preview kontrolleri) tamamlanıyor.
- [x] `main` dalına merge yapılmadı; Faz 7B başlatılmadı.


## 2026-12-23 — Route metadata hook ayrıştırması

- [x] Sayfa başlığı, description/Open Graph alanları, canonical URL ve private portal `noindex,nofollow` kuralı `src/hooks/useRouteMetadata.js` modülüne taşındı.
- [x] `App.jsx` artık route değişiminde tek hook çağrısıyla metadata senkronizasyonunu yürütüyor; route metadata verisi ve public/private davranışı korunuyor.
- [x] `tests/useRouteMetadata.test.js` ile public/private index politikası, canonical üretimi ve Open Graph metadata için 3 birim testi eklendi.
- [x] `quality:check` eski dosya-konumu varsayımı yerine hook importunu ve private-route SEO kuralını yeni modülde doğrulayacak şekilde güncellendi.
- [ ] Bu değişikliğin Push/PR CI, Chromium E2E ve preview header doğrulamaları bekleniyor.
- [x] Backend'e dokunulmadı; main'e merge yapılmadı; Faz 7B başlatılmadı.


## 2026-12-23 — Global sayfa efektleri hook ayrıştırması

- [x] Route değişiminde sayfayı en üste alma, IntersectionObserver tabanlı reveal animasyonları ve kart glow koordinatları `src/hooks/usePageEffects.js` modülüne taşındı.
- [x] IntersectionObserver bulunmayan tarayıcılardaki görünür içerik fallback'i, stagger gecikmeleri ve observer/pointer listener cleanup davranışları korundu.
- [x] `tests/usePageEffects.test.js` ile fallback, observer görünürlük akışı, glow koordinatları ve cleanup için 3 birim testi eklendi.
- [x] `App.jsx` artık global görsel efektleri tek hook çağrısıyla bağlıyor; `quality:check` yeni modülün cleanup sözleşmesini doğruluyor.
- [ ] Push/PR CI, Chromium E2E ve Cloudflare preview başlık doğrulamaları bekleniyor.
- [x] Backend'e dokunulmadı; main'e merge yapılmadı; Faz 7B başlatılmadı.


## 2026-12-23 — Site loader yaşam döngüsünün hook'a ayrıştırılması

- [x] Açılış loader'ının görünür kalma ve çıkış animasyonu zamanlamaları (`3900ms` / `4550ms`) `src/hooks/useSiteLoader.js` modülüne taşındı.
- [x] `App.jsx` artık yalnızca `useSiteLoader()` ile `loading` ve `exiting` durumlarını alıyor; zamanlayıcı kurulumu ve cleanup sorumluluğu hook içinde.
- [x] `tests/useSiteLoader.test.js` ile iki zamanlayıcının sırası/süreleri ve unmount cleanup davranışı için 2 test eklendi.
- [x] `quality:check`, App bağlantısını, eski inline timer bloğunun kaldırılmasını ve iki timer'ın cleanup sözleşmesini doğrulayacak şekilde genişletildi.
- [x] Push ve PR CI başarılı: birim testleri, kalite kontrolü, production build, Chromium E2E ve Cloudflare preview güvenlik başlıkları geçti.
- [x] Backend'e dokunulmadı; main'e merge yapılmadı; Faz 7B başlatılmadı.


## 2026-12-23 — Portal erişim durumunun hook'a ayrıştırılması

- [x] Admin/müşteri portal route tespiti, rol bazlı demo session kontrolü ve storage erişimi hata verdiğinde güvenli fallback davranışı `src/hooks/usePortalAccess.js` modülüne taşındı.
- [x] Demo giriş ekranlarının başarı callback'leri hook'un `authorizeDemo` fonksiyonuna bağlandı; App.jsx içindeki `useState`, demo fallback ve doğrudan session storage bağımlılığı kaldırıldı.
- [x] `tests/usePortalAccess.test.js` ile portal route sınırları, rol anahtarı izolasyonu, in-memory fallback, public route reddi ve storage hata davranışı için 5 test eklendi.
- [x] `quality:check`, App-hook bağlantısını, eski App içi session/state kodunun kaldırılmasını ve rol anahtarlarını doğrulayacak şekilde genişletildi.
- [ ] Yeni commit'in Push/PR CI, Chromium E2E ve Cloudflare preview güvenlik başlıkları doğrulamaları bekleniyor.
- [x] Backend'e dokunulmadı; main'e merge yapılmadı; Faz 7B başlatılmadı.


## 2026-12-23 — Portal route ağacının App.jsx dışına ayrıştırılması

- [x] Müşteri ve yönetici portal route tanımları `src/PortalRoutes.jsx` bileşenine taşındı; App kabuğu yalnızca portal erişim durumunu ve route ağacını bağlıyor.
- [x] Admin sayfalarının importları, yönetici bildirim callback'i ve admin operasyon stilleri yeni route modülünde toplandı; route yolları ve mevcut sayfa bileşenleri değiştirilmedi.
- [x] `tests/portalRoutes.test.js` ile müşteri/yönetici route kapsamı, App-shell ayrımı, bildirim bağlantısı ve 404 fallback'i için 3 regresyon testi eklendi.
- [ ] Yeni commit için Push/PR CI, birim testleri, Chromium E2E ve Cloudflare preview kontrolleri bekleniyor.
- [x] Backend'e dokunulmadı; main'e merge yapılmadı; Faz 7B başlatılmadı.


## 2026-12-23 — Portal route extraction kalite guard uyarlaması

- [x] Portal route ağacı App.jsx dışına alındığı için mevcut Faz 6 regresyon guard'larının route/import kontrolleri yeni `src/PortalRoutes.jsx` konumuna yönlendirildi; uygulama davranışı veya route tanımları değiştirilmedi.
- [x] Admin dashboard, CRM, teklifler, destek, katalog, içerik, medya, aktivite, ayarlar ve DataPage route kontrolleri yeni modülde doğrulanacak şekilde güncellendi.
- [ ] Güncel commit'in Push/PR CI, birim testleri, Chromium E2E, production build ve preview kontrolleri bekleniyor.


## 2026-12-23 — Route extraction sonrası bileşen testlerinin taşınması

- [x] 11 admin/DataPage test dosyasının route sahipliği kontrolleri `App.jsx` yerine yeni `PortalRoutes.jsx` modülünü doğrulayacak şekilde güncellendi.
- [x] Admin bileşenlerinin import, route eşlemesi ve bildirim callback kontrolleri korunuyor; App kabuğuna ait bağlantı ayrıca `portalRoutes.test.js` ile test ediliyor.
- [ ] Yeni commit için Push/PR CI ve tüm otomatik doğrulamalar bekleniyor.


## 2026-12-23 — Aktivite Merkezi testinin route modülüne taşınması

- [x] Son CI birim testlerinde kalan tek eski route-import varsayımı tespit edildi: Aktivite Merkezi testi hâlâ AdminActivityCenter importunu App.jsx içinde arıyordu.
- [x] Test, diğer admin modülleriyle aynı şekilde PortalRoutes.jsx dosyasını doğrulayacak şekilde güncellendi; aktivite ve bildirim veri davranışları değişmedi.
- [ ] Düzeltme commit'inin Push/PR CI, birim testleri, kalite guard, build, E2E ve preview kontrolleri bekleniyor.


## 2026-12-23 — Portal eager-loading guard düzeltmesi

- [x] CI, CustomerWorkspace modülünün artık App.jsx yerine PortalRoutes.jsx tarafından eager import edildiğini doğruladı; eski kalite guard yanlış dosyada arama yapıyordu.
- [x] Eager-loading regresyon kontrolü yeni route modülüne taşındı. Lazy-loading yasağı ve görünür hata teşhisi kontrolleri korundu.
- [ ] Güncel düzeltme commit'inin tam CI doğrulaması bekleniyor.


## 2026-12-23 — Admin operations route guard düzeltmesi

- [x] Birim testleri başarıyla tamamlandı; kalite guard'ında kalan admin görev/etkinlik/zaman çizelgesi route kontrolünün eski App.jsx konumuna bağlı olduğu belirlendi.
- [x] Üç route kontrolü PortalRoutes.jsx dosyasına yönlendirildi. AdminOperations bileşeninin export ve veri senkronizasyon kontrolleri korundu.
- [ ] Son düzeltme commit'i için tam CI doğrulaması bekleniyor.


## 2026-12-23 — Admin dashboard route guard düzeltmesi

- [x] CI birim testleri geçti; kalite guard'ında AdminDashboard ana route kontrolünün App.jsx içinde aranması nedeniyle hata verdiği belirlendi.
- [x] Ana admin route kontrolü PortalRoutes.jsx dosyasına taşındı. App.jsx'teki eski dashboard wrapper ve kullanılmayan Stat importu kontrolleri aynı dosyada bırakıldı.
- [ ] Bu commit için Push/PR CI, build, E2E ve Cloudflare preview sonuçları bekleniyor.


## 2026-12-23 — Portal route ayrıştırması sonrası tam CI doğrulaması

- [x] Son düzeltme commit'i `fc12860d75bdd8cbf4524e856b11daa9840e43cc` için Push CI [#51181596585](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51181596585) başarılı.
- [x] Aynı commit için PR CI [#51181607135](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51181607135) başarılı.
- [x] Her iki CI kanalında temiz `npm ci`, Vite dev smoke, secret scan (134 metin dosyası, bulgu yok), Knip dependency kontrolü, npm audit (0 açık), ESLint, CSS audit, duplicate-code audit, birim testleri, quality guard ve production build geçti.
- [x] Her iki CI kanalında Chromium kurulumunun ardından 17/17 Playwright E2E testi geçti.
- [x] Cloudflare Pages preview HTTP doğrulaması geçti: HTML için CSP ve güvenlik başlıkları ile no-store cache politikası; fingerprinted JS asset için bir yıllık immutable cache politikası doğrulandı.
- [x] PR #26 açık ve taslak durumda; `main` dalına merge yapılmadı. Faz 7B başlatılmadı.
- [ ] Fiziksel iPhone Safari/VoiceOver, gerçek ekran okuyucu ve kapsamlı manuel erişilebilirlik-regresyon kabulü.
- [ ] Production ana alan adı HTTP güvenlik başlıklarının `main` dağıtımı sonrasında doğrulanması.


## 2026-12-23 — Müşteri destek sohbeti E2E kapsamı

- [x] Müşteri portalında destek sayfasına geçiş, mevcut talep seçimi ve sohbet panelinin görünmesi için mobil Chromium E2E senaryosu eklendi.
- [x] Mevcut görüşmeye yanıt gönderme ve yanıtın konuşma geçmişinde/durum etiketinde görünmesi doğrulanıyor.
- [x] Yeni destek talebi oluşturma, listenin güncellenmesi ve yeni talebin sohbet panelinin açılması doğrulanıyor.
- [x] Test 390px mobil viewport üzerinde çalışacak şekilde tanımlandı; müşteri destek akışının daha önce yalnızca kaynak-kod seviyesinde kontrol edilen davranışları tarayıcı E2E kapsamına alındı.
- [ ] Yeni commit için Push CI ve PR CI, birim testleri, Chromium E2E, production build ve Cloudflare preview header kontrolleri bekleniyor.
- [x] Yalnızca frontend test kapsamı genişletildi; backend'e dokunulmadı. `main` dalına merge yapılmadı ve Faz 7B başlatılmadı.


## 2026-12-23 — Müşteri destek sohbeti E2E ve tam CI doğrulaması

- [x] Son commit: `80a1756b03790684b021efd4fe0ccdba89fbc09c`; destek akışı E2E senaryosunda müşteri paneli gezinme alanı ve bağlantısı erişilebilir isimleriyle kapsamlandırıldı.
- [x] Push CI [#51359894179](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51359894179) başarılı.
- [x] PR CI [#51359911088](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51359911088) başarılı.
- [x] Her iki CI kanalında temiz kurulum, dev smoke, secret scan, dependency kontrolü/audit, ESLint, CSS audit, duplicate-code audit, birim testleri, quality guard, production build ve bundle raporu adımları başarılı.
- [x] Chromium E2E: 18/18 başarılı. Müşteri destek akışında mevcut talep seçimi, sohbet panelinin açılması, yanıt gönderimi ve yeni talep oluşturulması 390px mobil viewport'ta doğrulandı.
- [x] Cloudflare Pages branch preview HTTP 200 döndürdü; CSP, Referrer-Policy, Permissions-Policy, X-Frame-Options, X-Content-Type-Options, HTML no-store ve fingerprinted JS için bir yıllık immutable cache başlıkları doğrulandı.
- [x] Bu doğrulama yalnızca `phase-7a-hardening` branch preview kapsamındadır; production ana alan adı henüz doğrulanmadı.
- [x] PR #26 açık/taslak; `main` dalına merge yapılmadı. Faz 7B başlatılmadı.
- [ ] Gerçek iPhone Safari/VoiceOver ve kapsamlı manuel erişilebilirlik-regresyon kabulü açık.


## 2026-12-23 — Public route ağacı ayrıştırması ve tam CI doğrulaması

- [x] Genel site route ağacı `src/PublicRoutes.jsx` modülüne taşındı; `App.jsx` uygulama kabuğu, global hook'lar ve route ağacı bağlantısına indirildi (36 satır).
- [x] Public sayfalar, auth/demo girişleri, destek ve yasal sayfaların route kapsamı `tests/publicRoutes.test.js` ile doğrulanıyor.
- [x] Public route ayrıştırması sonrası sayfa bazlı testler ve kalite guard'ları yeni modül sahipliğine göre güncellendi.
- [x] Push CI [#51369416975](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51369416975) başarılı.
- [x] PR CI [#51369435780](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51369435780) başarılı.
- [x] Her iki CI'da temiz kurulum, dev smoke, secret scan, dependency kontrolü/audit, ESLint, CSS audit, duplicate audit, birim testleri, quality guard, production build, bundle raporu, Chromium E2E ve Cloudflare Pages preview güvenlik/cache başlıkları adımları geçti.
- [x] PR #26 açık/taslak; `main` dalına merge yapılmadı. Faz 7B başlatılmadı.
- [ ] Gerçek iPhone Safari/VoiceOver ve kapsamlı manuel erişilebilirlik-regresyon kabulü.
- [ ] CSS override ve `!important` envanterinin görsel regresyonla kontrollü incelenmesi; gereksiz tekrarların doğrulanarak sadeleştirilmesi.
- [ ] Ortak UI bileşenleri ve form/state dönüşümleri için kalan component test kapsamının değerlendirilmesi.
- [ ] Production ana alan adı HTTP güvenlik başlıklarının main dağıtımı sonrasında doğrulanması.


## 2026-12-23 — CSS audit doğruluğu ve site shell test kapsamı

- [x] CSS audit kaynağı artık yalnızca `src` kökünü değil, `src/components` ve `src/hooks` dahil tüm alt klasörleri recursive tarıyor.
- [x] CSS sınıfı eşleşmesi alt dizge kontrolünden tam token sınırı kontrolüne geçirildi; benzer isimli sınıfların yanlış eşleşmesi engellendi.
- [x] `tests/cssAudit.test.js` ile recursive kaynak taraması ve sınıf token eşleşmesi için 3 test eklendi.
- [x] `tests/siteShell.test.js` ile mobil navigasyon erişilebilirliği, klavye odak döngüsü, global arama bağlantısı, footer/legal bağlantıları ve ortak Button/Brand/PageShell sözleşmeleri için 5 test eklendi.
- [x] Push ve PR CI'da lint, CSS audit, duplicate-code audit, birim testleri, quality guard, production build ve bundle raporu adımları başarılı.
- [ ] Güncel commit `c4139f1` için Chromium E2E ve Cloudflare Pages preview güvenlik/cache başlıklarının tamamlanması bekleniyor.
- [ ] CSS envanterinde 102 `!important` bildirimi ve 119 tekrarlanan selector/context grubu raporlandı. Bunlar otomatik silinmedi; responsive ve state override'ları görsel regresyonla doğrulanmadan temizlenmeyecek.
- [ ] Masaüstü/Faz 6 ekranları genel regresyonu, gerçek cihaz Safari/VoiceOver ve manuel erişilebilirlik kabulü devam ediyor.
- [ ] Production ana alan adı HTTP güvenlik başlıkları ancak main dağıtımından sonra doğrulanabilir.
- [x] Backend'e dokunulmadı; PR #26 açık/taslak; `main` dalına merge yapılmadı ve Faz 7B başlatılmadı.


## 2026-12-23 — Admin settings logic extraction and regression coverage

- [x] `src/lib/adminSettings.js` eklendi; e-posta normalizasyonu/tekrar kontrolü, ekip üyesi güncelleme, yetki toggle ve audit geçmişi yardımcı fonksiyonları bileşenden ayrıldı.
- [x] `AdminSettingsCenter.jsx` mevcut ekran davranışı, ortak demo depolama ve backend'siz prototip sınırları korunarak yeni yardımcı fonksiyonlara bağlandı.
- [x] `tests/adminSettings.test.js` ile 8 davranış testi eklendi: e-posta normalizasyonu, yinelenen e-posta, audit fallback/limit, ekip güncelleme/no-op ve yetki ekleme/kaldırma.
- [x] `tests/adminSettingsCenter.test.js` ve `scripts/quality-check.mjs` yeni modül sahipliğine göre güncellendi.
- [x] Güncel kod commit'i `8f67c67` için PR CI [#51375068683](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51375068683) başarılı.
- [x] Birim testleri 149/149; Chromium E2E 18/18 başarılı.
- [x] PR CI'da smoke, security scan, dependency checks/audit, ESLint, CSS audit, duplicate-code audit, quality guard, production build, bundle raporu ve Cloudflare Pages preview security/cache header kontrolleri başarılı.
- [ ] CSS'teki tekrarlanan selector grupları ve `!important` kullanımları, görsel regresyon riski nedeniyle otomatik silinmedi; kontrollü sınıflandırma/temizlik devam ediyor.
- [ ] Masaüstü ve Faz 6 ekranları genel regresyonu, gerçek iPhone Safari/VoiceOver ve manuel erişilebilirlik kabulü devam ediyor.
- [ ] Production ana alan adı HTTP güvenlik başlıkları ancak main dağıtımı sonrasında doğrulanabilir.
- [x] Backend'e dokunulmadı; PR #26 açık/taslak; `main` dalına merge yapılmadı ve Faz 7B başlatılmadı.


## 2026-12-23 — Admin operasyon bileşenleri yardımcı mantık ayrıştırması

- [x] Admin müşteri yönetiminin filtreleme, sıralama/sayfalama ve form doğrulama mantıkları `src/lib/adminCustomers.js` modülüne taşındı; bileşen bağlantısı ve regresyon testleri güncellendi.
- [x] Admin destek yönetiminin bilet filtreleme, istatistik ve taslak doğrulama mantıkları `src/lib/adminSupport.js` modülüne taşındı; arşivlenmiş müşteri koruması helper kapsamına alındı ve kalite guard buna göre güncellendi.
- [x] Admin dashboard kritik uyarıları ve proje liste filtreleme/ilerleme normalizasyonu `src/lib/adminDashboard.js` modülüne taşındı; geçersiz tarih, sınır tarih, arama, liste limiti ve veri mutasyonsuzluğu test edildi.
- [x] Yeni helper testleri ve mevcut component/quality guard kontrolleri güncellendi. Son doğrulanmış toplam birim testi: 161/161.
- [x] Güncel head: `682e8be51b8db08396c427c667af550c73e7f08b`.
- [x] Push CI [#51380676290](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51380676290) ve PR CI [#51380692119](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51380692119) başarılı.
- [x] Her iki CI kanalında temiz kurulum, dev smoke, secret/security scan, dependency kontrolü ve audit, ESLint, CSS audit, duplicate-code audit, 161/161 birim testi, quality guard, production build, bundle raporu, Chromium E2E 18/18 ve Cloudflare Pages preview güvenlik/cache başlık doğrulaması geçti.
- [ ] CSS selector tekrarları ve `!important` kullanımları bağlamlarına göre sınıflandırılacak; görsel regresyon riski nedeniyle otomatik/toplu silme yapılmayacak.
- [ ] Gerçek cihaz Safari/VoiceOver ve kapsamlı masaüstü/mobil erişilebilirlik-regresyon kabulü devam ediyor.
- [ ] Production ana alan adı güvenlik başlıkları yalnızca main dağıtımı sonrasında doğrulanabilir.
- [x] Backend'e dokunulmadı; PR #26 açık/taslak; main'e merge yapılmadı ve Faz 7B başlatılmadı.


## 2026-12-23 — CSS override raporu ve güvenli admin CSS sadeleştirmesi

- [x] CSS audit artık tüm tekrarlanan selector/context gruplarını dosya, bağlam, satır, property listesi ve her kuralın declaration değerleriyle raporluyor; otomatik CSS silme yapmıyor.
- [x] `collectOverrideGroups` için fixture tabanlı test eklendi; selector/context ayrımı ve declaration ayrıntıları doğrulanıyor.
- [x] Admin operations CSS'te yalnızca aynı global selector için sonradan eklenmiş, final davranışı açıkça belirleyen kurallar birleştirildi: operasyon formu label/input sınırları, destek filtreleri ve talep kartları, proje kartı başlığı, sipariş listesi ve medya filtreleri.
- [x] Yedi admin selector için regresyon guard eklendi; birden çok aynı bağlam kuralı kalmadığı test ediliyor.
- [x] CSS envanteri 119 tekrarlanan selector/context grubundan 111'e düştü; birebir aynı kural grubu 0. `!important` bildirimi 102'den 100'e indi.
- [x] Admin operations CSS'teki tekrarlanan grup sayısı 14'ten 6'ya indi. Müşteri portalı modal/chat mobil override'ları ve responsive/print/reduced-motion kuralları görsel davranış riski nedeniyle korunuyor.
- [x] Son doğrulanmış head: `b43b8b5091a3c1fb11ab79a37db199c396ab9722`.
- [x] Push CI [#51383210529](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51383210529) ve PR CI [#51383224010](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51383224010) başarılı.
- [x] Her iki CI'da 163/163 birim testi ve 18/18 Chromium E2E geçti; lint, security/secret scan, dependency kontrolleri/audit, CSS audit, duplicate-code audit, quality guard, production build, bundle raporu ve Cloudflare Pages preview güvenlik/cache başlık kontrolleri başarılı.
- [x] Bundle gzip ölçümü: toplam JS 144.19 KB, toplam CSS 52.96 KB, ana JS chunk 80.84 KB; bütçelerin tamamı geçti.
- [ ] Gerçek masaüstü ve iPhone Safari/VoiceOver manuel regresyon ve erişilebilirlik kabulü devam ediyor.
- [ ] Production ana alan adı güvenlik başlıkları main dağıtımı sonrasında doğrulanabilir.
- [x] Backend'e dokunulmadı; PR #26 açık/taslak; main'e merge yapılmadı ve Faz 7B başlatılmadı.


## 2026-12-23 — Admin responsive override consolidation and final PR validation

- [x] Admin operasyon formunun 760px responsive kuralları tek medya sorgusunda toplandı; eski 420px tekrar kuralı ve aynı 760px bağlamındaki çakışan form/submit/label tanımları kaldırıldı. Sonuçta 760px altındaki tek sütun düzeni korunuyor.
- [x] Admin destek filtrelerinin 760px tek sütun kuralı mevcut responsive tanıma taşındı; yinelenen medya sorgusu kaldırıldı.
- [x] `tests/cssAudit.test.js`, konsolide edilen global ve 760px selector gruplarının tekrar oluşmamasını denetliyor.
- [x] Güncel CSS envanteri: 107 tekrarlanan selector/context grubu, 0 birebir aynı grup, 100 `!important` bildirimi. Admin operations CSS'te yalnızca 2 tekrar grubu kaldı; bunlar ayrı bağlamlarda korunan responsive/izin matrisi kuralları.
- [x] Son kod head: `06a627a0311fbc8a843a42919dddbc8cec620371`.
- [x] PR CI [#51384139366](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51384139366) başarılı: 163/163 birim testi, 18/18 Chromium E2E, lint, security/dependency audit, CSS/duplicate audit, quality guard, production build, bundle ve Cloudflare preview header kontrolleri geçti.
- [ ] Aynı head için Push CI [#51384128162](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51384128162) bu kayıt hazırlanırken hâlâ çalışıyordu; tamamlandığında ayrıca doğrulanmalı.
- [ ] Gerçek masaüstü ve iPhone Safari/VoiceOver manuel regresyon ve erişilebilirlik kabulü devam ediyor.
- [ ] Production ana alan adı güvenlik başlıkları main dağıtımı sonrasında doğrulanabilir.
- [x] Backend'e dokunulmadı; PR #26 açık/taslak; main'e merge yapılmadı ve Faz 7B başlatılmadı.


## 2026-12-23 — Güncel head ve tam CI doğrulaması

- [x] Güncel PR #26 head'i doğrulandı: `29f3b700b1ef0ea5b6c96aafc4b619c8095c488d` (`phase-7a-hardening` → `main`); PR açık, taslak ve merge edilmemiş durumda.
- [x] Güncel head için Push CI [#51384786309](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51384786309) ve PR CI [#51384797152](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51384797152) başarıyla tamamlandı.
- [x] Push CI adımlarının tamamı başarılı: Node 24 kurulumu, `npm ci`, dev smoke, secret scan, Knip, npm audit, ESLint, CSS audit, jscpd, birim testleri, kalite guard, production build, bundle raporu, Chromium E2E ve Cloudflare Pages preview HTTP başlık doğrulaması.
- [x] Güncel CI ölçümleri: 163/163 birim testi ve 18/18 Chromium E2E başarılı; dependency audit 0 açık; secret scan 146 metin dosyasında yüksek güvenilirlikli credential bulgusu üretmedi; jscpd 0 clone.
- [x] CSS audit: `styles.css` 98, `admin-operations.css` 2, `customer-workspace.css` 7, `phase4plus.css` 0 tekrar eden selector/context grubu; toplam 107 grup, 0 birebir aynı grup ve 100 `!important` bildirimi. Bu rapor otomatik silme yapmaz; responsive/state/component override'ları görsel kanıt olmadan kaldırılmayacak.
- [x] Production bundle gzip: toplam JavaScript 144.19 KB, toplam CSS 52.93 KB, ana JavaScript chunk 80.84 KB; tanımlı bütçeler geçti.
- [x] Cloudflare Pages branch preview için CSP ve diğer güvenlik başlıkları, HTML no-store politikası ve fingerprinted asset immutable cache kontrolü başarılı.
- [x] `src/App.jsx` 36 satırlık route composition kabuğuna indirgenmiş; public ve portal route ağaçları ayrı modüllerde. Büyük CSS dosyaları için ölçüm ve güvenli override raporlaması sürüyor.
- [ ] Gerçek ekran okuyucu/VoiceOver, kapsamlı klavye-odak ve kontrast kabulü otomatik Chromium testleriyle tam ikame edilemez; kalan gerçek cihaz/manuel kabul işleri Faz 7A kapanış raporunda listelenecek.
- [ ] Production ana alan adı güvenlik başlıkları yalnızca main dağıtımı sonrasında doğrulanabilir. PR #26 merge edilmediği için bu kontrol beklemede.
- [ ] Faz 7B başlatılmadı. `main` dalına merge için açık kullanıcı onayı gereklidir.


## 2026-12-23 — Admin mobil regresyon ve komut menüsü klavye testi

- [x] Yeni Faz 6 yönetim ekranları mobil regresyon testi eklendi: 390px viewport'ta 14 admin rotasının her birinde ana içerik/başlık görünürlüğü, sayfa düzeyi yatay taşma ve uncaught runtime hataları kontrol ediliyor.
- [x] Test commit'i `c8aef9741b82d7bc835ea53e116c1d3a95c1c3db` için Push CI #51386809129 tamamen başarılı; yeni mobil regresyon testi dahil E2E adımı başarıyla tamamlandı.
- [x] Global komut menüsü için klavye erişilebilirlik E2E testi eklendi: odak döngüsü, Shift+Tab/Tab sınırları, Escape ile kapanma ve açan kontrole odak geri yükleme doğrulanıyor.
- [x] Son kod head `fc8271a858f1d6d25c3f2b250dab749c785ee77c` için Push CI #51389696239 tamamen başarılı; 163/163 birim testi ve 20/20 Chromium E2E geçti. Smoke, secret scan, dependency audit, ESLint, CSS/duplicate audit, quality guard, production build, bundle raporu ve Cloudflare Pages preview güvenlik/cache başlıkları kontrolleri de başarılı.
- [x] PR #26 açık/taslak; `main` merge edilmedi. Faz 7B başlamadı.


## 2026-12-23 — Son CI kapanışı ve test güncellemesi

- [x] Push CI [#51389696239](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51389696239) tüm job adımlarıyla başarılı tamamlandı.
- [x] 163/163 birim testi ve 20/20 Chromium E2E testi geçti. Yeni senaryolar: 14 admin ekranında 390px mobil taşma/regresyon kontrolü ve global komut menüsünde klavye odak döngüsü/odak geri yükleme.
- [x] Branch preview HTML yanıtında CSP, Referrer-Policy, Permissions-Policy, X-Frame-Options, X-Content-Type-Options ve no-store; fingerprinted JS asset için bir yıllık immutable cache doğrulandı.
- [x] CI job'ındaki tüm adımlar başarılı: temiz kurulum, dev smoke, secret scan, dependency kontrolleri/audit, ESLint, CSS/duplicate audit, birim testleri, quality guard, production build, bundle raporu, Chromium E2E ve preview header doğrulaması.
- [x] PR #26 head `8729ad6666bdc9e5df72405cf532190b30c6c49c`; PR açık/taslak ve merge edilmemiştir. Devlog-only güncellemesi bu CI sonucunu değiştirmez; test edilen kod commit'i `fc8271a858f1d6d25c3f2b250dab749c785ee77c`'dir.
- [ ] Gerçek cihaz/VoiceOver kapsamlı erişilebilirlik kabulü ve production ana alan adı header doğrulaması merge/dağıtım koşullarına bağlıdır. Faz 7B başlatılmadı.

## 2026-12-23 — Müşteri portalı mobil regresyonu ve tam CI doğrulaması

- [x] 390px mobil viewport'ta müşteri çalışma alanının 12 rotası için E2E regresyon senaryosu eklendi: ana içerik ve sayfa başlığı görünürlüğü, document düzeyinde yatay taşma ve uncaught page error kontrolleri.
- [x] Yönetim panelinin 14 rotası için önceki mobil regresyon testi ve global komut menüsünün klavye odak döngüsü/odak geri yükleme testi korunarak birlikte çalıştırıldı.
- [x] Son kod head: `de54a0c90c495f070a29224932ad7520a9987cbb`.
- [x] Push CI [#51394276414](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51394276414) tamamen başarılı; tüm 19 iş adımı geçti.
- [x] Birim testleri 163/163, Chromium E2E 21/21 başarılı. E2E kapsamı admin 14 rota, müşteri portalı 12 rota ve komut menüsü klavye erişilebilirliği dahil 21 senaryoya ulaştı.
- [x] Secret scan 146 metin dosyasında yüksek güvenilirlikli credential bulgusu üretmedi; dependency audit tüm önem seviyelerinde 0 açık; ESLint, Knip, CSS audit, duplicate-code audit ve quality guard geçti.
- [x] CSS envanteri: 107 tekrarlanan selector/context grubu, 0 birebir aynı grup ve 100 `!important` bildirimi. Raporlama dışında otomatik toplu CSS silme yapılmadı.
- [x] Production build ve bundle bütçeleri geçti: toplam JS 144.19 KB gzip, toplam CSS 52.93 KB gzip, ana JS chunk 80.84 KB gzip.
- [x] Cloudflare Pages branch preview HTTP 200 döndürdü; CSP ve güvenlik başlıkları, HTML no-store ve fingerprinted JS asset için bir yıllık immutable cache doğrulandı.
- [x] PR #26 açık/taslak ve merge edilmemiş durumda; `main` dalına değişiklik aktarılmadı. Faz 7B başlatılmadı.
- [ ] Gerçek iPhone Safari/VoiceOver, fiziksel cihaz ve kapsamlı manuel erişilebilirlik kabulü otomatik Chromium testlerinin kapsamı dışındadır.
- [ ] Production ana alan adı güvenlik başlıkları yalnızca main dağıtımı sonrasında doğrulanabilir.

## 2026-12-23 — Mobil navigasyon odak yönetimi ve CI kapanış doğrulaması

- [x] Mobil gezinme menüsü için Chromium E2E regresyonu eklendi: menü açıldığında ilk odak hedefi, arka plan kaydırmasının kilitlenmesi, Shift+Tab/Tab ile odak döngüsü, Escape ile kapanma, açan kontrole odak dönüşü ve scroll kilidinin kaldırılması doğrulanıyor.
- [x] İlk CI denemesinde test seçicisinin CTA'yı button varsayması nedeniyle test assertion hatası tespit edildi; uygulama kodu değil test varsayımı düzeltildi. Son test gerçek semantiğe uygun bağlantı öğesini hedefliyor.
- [x] Doğrulanmış kod head: `b9ef0315d1ce96809a87a2c8659eb3c022d03f7a`.
- [x] PR CI [#51401098025](https://github.com/ErenTahaCagin35/kizil-dev-testweb/actions/runs/51401098025) tamamen başarılı; job içindeki tüm adımlar tamamlandı.
- [x] Birim testleri 163/163; Chromium E2E 22/22 başarılı.
- [x] Dev smoke, security/secret scan, dependency kontrolü ve audit, ESLint, CSS audit, duplicate-code audit, quality guard, production build ve bundle raporu başarılı.
- [x] Cloudflare Pages branch preview güvenlik başlıkları ve cache politikası doğrulaması başarılı.
- [x] PR #26 açık/taslak ve merge edilmemiş durumda; `main` dalına değişiklik aktarılmadı. Faz 7B başlatılmadı.
- [ ] Gerçek iPhone Safari/VoiceOver, fiziksel cihaz ve kapsamlı manuel erişilebilirlik kabulü otomatik Chromium testlerinin kapsamı dışındadır.
- [ ] Production ana alan adı güvenlik başlıkları yalnızca main dağıtımı sonrasında doğrulanabilir.
