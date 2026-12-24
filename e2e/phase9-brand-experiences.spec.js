import {test,expect} from '@playwright/test'

async function waitForPage(page){
 await expect(page.locator('#main-content h1').first()).toBeVisible({timeout:15000})
}

const routes=[
 ['/developer-mode',/Merak edenler için/],
 ['/teknoloji-duvari',/Doğru araç/],
 ['/how-we-build',/Fikirden ürüne/],
 ['/manifesto',/Gelecek beklenmez/],
 ['/marka-hikayemiz',/Bir fikirden doğdu/],
 ['/urun-ekosistemi',/Farklı ürünler/],
 ['/tasarim-sistemi',/Tutarlı bir dil/]
]

test('Faz 9 public experiences render with metadata and no runtime errors',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 for(const [path,heading] of routes){
  await page.goto(path)
  await waitForPage(page)
  await expect(page.locator('#main-content h1').first()).toContainText(heading)
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content','')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new RegExp(path.replaceAll('/','\\/')))
  await expect(page.getByRole('main')).toBeVisible()
 }
 expect(errors).toEqual([])
})

test('Developer Mode tabs and technology wall filters update selected details',async({page})=>{
 await page.goto('/developer-mode');await waitForPage(page)
 await page.getByRole('button',{name:'ARCHITECTURE'}).click()
 await expect(page.getByRole('heading',{name:'Arayüz nasıl organize ediliyor?'})).toBeVisible()
 await expect(page.getByText('src/PublicRoutes.jsx').first()).toBeVisible()
 await page.getByRole('button',{name:'ENGINEERING'}).click()
 await expect(page.getByRole('heading',{name:'Geliştirme ilkelerimiz'})).toBeVisible()
 await expect(page.getByText('Mobile first')).toBeVisible()
 await page.goto('/teknoloji-duvari');await waitForPage(page)
 await page.getByRole('group',{name:'Teknoloji kategorileri'}).getByRole('button',{name:'Backend'}).click()
 await expect(page.getByRole('heading',{name:'Laravel'})).toBeVisible()
 await page.getByRole('button',{name:/PHP/}).click()
 await expect(page.getByRole('heading',{name:'PHP'})).toBeVisible()
})

test('How We Build stage selection updates output and accessible progress',async({page})=>{
 await page.goto('/how-we-build');await waitForPage(page)
 const stages=[
  ['Keşif','1','İhtiyaç özeti · Kapsam · Öncelikler'],
  ['Strateji','2','Ürün yönü · Yol haritası · Teknik kararlar'],
  ['Deneyim tasarımı','3','Akışlar · Arayüz sistemi · Prototip'],
  ['Mühendislik','4','Çalışan ürün parçaları · Kod incelemesi'],
  ['Doğrulama','5','Test sonuçları · Düzeltmeler · Kabul kontrolü'],
  ['Yayın','6','Yayın planı · Geri bildirim · İyileştirme listesi']
 ]
 for(const [name,progress,output] of stages){
  const stage=page.getByRole('button',{name:new RegExp(name)})
  await stage.click()
  await expect(stage).toHaveAttribute('aria-pressed','true')
  await expect(page.getByRole('progressbar',{name:'Aşama ilerlemesi'})).toHaveAttribute('aria-valuenow',progress)
  await expect(page.locator('.phase9-stage-output b')).toHaveText(output)
 }

})

test('manifesto and brand story preserve values and distinguish future intent',async({page})=>{
 await page.goto('/manifesto');await waitForPage(page)
 for(const value of ['Yaratıcılık','Güven','Yenilik','Sadelik','Sürdürülebilirlik'])
  await expect(page.getByRole('heading',{name:value})).toBeVisible()
 await expect(page.getByText('OUR MISSION')).toBeVisible()
 await expect(page.getByText('OUR VISION')).toBeVisible()
 await page.goto('/marka-hikayemiz');await waitForPage(page)
 await expect(page.getByRole('region',{name:'Kızıl.dev marka hikâyesi'})).toBeVisible()
 await expect(page.getByText('NEXT CHAPTER',{exact:true})).toBeVisible()
 await expect(page.getByText(/takvim tarihi veya tamamlanmış başarı iddiası değil/)).toBeVisible()
})

test('product identities expose separate palettes, typography and visual motifs',async({page})=>{
 await page.goto('/urun-ekosistemi');await waitForPage(page)
 const identities=page.getByRole('group',{name:'Ürün kimlikleri'})
 await identities.getByRole('button',{name:/SahaLink/}).click()
 await expect(page.getByText(/Nötr grotesk/)).toBeVisible()
 await expect(page.locator('.phase9-product-detail')).toHaveClass(/identity-type-sahalink/)
 await expect(page.getByText(/Saha koordinatları/)).toBeVisible()
 await identities.getByRole('button',{name:/RENEK/}).click()
 await expect(page.getByRole('heading',{name:'Kendine ait bir ürün dili.'})).toBeVisible()
 await expect(page.getByText('#F59E0B')).toBeVisible()
 await expect(page.getByText(/RENEK, kızıl.dev altında konumlanan bir alt markadır/)).toBeVisible()
 await expect(page.getByText(/Geometrik sans/)).toBeVisible()
 await expect(page.getByText(/Asimetrik geometrik sembol/)).toBeVisible()
 await expect(page.locator('.phase9-product-detail')).toHaveClass(/identity-type-renek/)
 await identities.getByRole('button',{name:/Kızıl Intelligence/}).click()
 await expect(page.getByRole('heading',{name:'Bilgiye daha yakın, işlere daha hazır.'})).toBeVisible()
 await expect(page.getByText(/Katmanlı sinyal halkaları/)).toBeVisible()
 await expect(page.locator('.phase9-product-detail')).toHaveClass(/identity-type-intelligence/)
})

test('design system explorer includes palette, typography, spacing, states and reusable micro-actions',async({page})=>{
 await page.context().grantPermissions(['clipboard-read','clipboard-write'])
 await page.goto('/tasarim-sistemi');await waitForPage(page)
 await page.getByRole('group',{name:'Tasarım sistemi markaları'}).getByRole('button',{name:'RENEK'}).click()
 await expect(page.getByText('#F59E0B')).toBeVisible()
 await page.getByRole('button',{name:'Amber rengini kopyala'}).click()
 await expect(page.getByText('Renk kodu panoya kopyalandı.')).toBeVisible()
 await expect(page.getByRole('heading',{name:'Tipografi sistemi'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Boşluk ve durum sistemi'})).toBeVisible()
 await expect(page.getByText('SPACE / 64')).toBeVisible()
 const primaryMicroAction=page.locator('.phase9-micro-action').filter({hasText:'Projenizi konuşalım'})
 const secondaryMicroAction=page.locator('.phase9-micro-action').filter({hasText:'Süreci inceleyin'})
 await expect(primaryMicroAction).toBeVisible()
 await expect(primaryMicroAction).toHaveAttribute('href','/iletisim')
 await expect(secondaryMicroAction).toBeVisible()
 await expect(secondaryMicroAction).toHaveAttribute('href','/how-we-build')
 const motion=page.getByRole('button',{name:/Animasyonlar açık|Azaltılmış hareket/})
 await expect(motion).toBeVisible()
 const before=await motion.getAttribute('aria-pressed')
 await motion.click()
 await expect(motion).toHaveAttribute('aria-pressed',before==='true'?'false':'true')
 await expect(page.locator('html')).toHaveAttribute('data-motion-preference',before==='true'?'full':'reduced')
})

test('keyboard shortcuts support slash, Ctrl or Command K, help dialog and Escape',async({page})=>{
 await page.goto('/');await waitForPage(page)
 await page.keyboard.press('/')
 const dialog=page.getByRole('dialog',{name:'Nereye gitmek istersiniz?'})
 await expect(dialog).toBeVisible()
 const searchInput=dialog.getByRole('textbox',{name:'Sayfa ara'})
 await searchInput.fill('Design System')
 await page.keyboard.press('Control+k')
 await expect(searchInput).toHaveValue('Design System')
 await dialog.getByRole('option',{name:/Design System Explorer/}).click()
 await expect(page).toHaveURL(/\/tasarim-sistemi$/)
 await page.keyboard.press('Control+k')
 await expect(dialog).toBeVisible()
 await page.keyboard.press('Shift+Tab')
 await expect(dialog.getByRole('button',{name:'Aramayı kapat'})).toBeFocused()
 await page.keyboard.press('Shift+Tab')
 await expect(dialog.getByRole('option').last()).toBeFocused()
 await page.keyboard.press('Escape')
 await expect(dialog).toHaveCount(0)
 await page.keyboard.press('Meta+k')
 await expect(dialog).toBeVisible()
 await page.keyboard.press('Escape')
 await expect(dialog).toHaveCount(0)
 await page.keyboard.press('?')
 await expect(page.getByRole('dialog',{name:'Klavye kısayolları'})).toBeVisible()
 await page.keyboard.press('Escape')
 await expect(page.getByRole('dialog',{name:'Klavye kısayolları'})).toHaveCount(0)
})

test('system reduced-motion preference takes priority and saved choice persists',async({browser})=>{
 const context=await browser.newContext({reducedMotion:'reduce'})
 const page=await context.newPage()
 await page.goto('/tasarim-sistemi');await waitForPage(page)
 await expect(page.locator('html')).toHaveAttribute('data-motion-preference','reduced')
 await expect(page.getByRole('button',{name:/Sistem tercihi: hareket azaltıldı/})).toBeDisabled()
 await page.evaluate(()=>localStorage.setItem('kizil.motion-preference','full'))
 await page.reload();await waitForPage(page)
 await expect(page.locator('html')).toHaveAttribute('data-motion-preference','reduced')
 await context.close()
 const normal=await browser.newContext({reducedMotion:'no-preference'})
 const normalPage=await normal.newPage()
 await normalPage.goto('/tasarim-sistemi');await waitForPage(normalPage)
 const toggle=normalPage.getByRole('button',{name:/Animasyonlar açık|Azaltılmış hareket/})
 await expect(normalPage.locator('html')).toHaveAttribute('data-motion-preference','full')
 await normalPage.emulateMedia({reducedMotion:'reduce'})
 await expect(normalPage.locator('html')).toHaveAttribute('data-motion-preference','reduced')
 await expect(normalPage.getByRole('button',{name:/Sistem tercihi: hareket azaltıldı/})).toBeDisabled()
 await normalPage.emulateMedia({reducedMotion:'no-preference'})
 await expect(toggle).toBeEnabled()
 await toggle.click()
 await expect(normalPage.locator('html')).toHaveAttribute('data-motion-preference','full')
 await toggle.click()
 await expect(normalPage.locator('html')).toHaveAttribute('data-motion-preference','reduced')
 await normalPage.reload();await waitForPage(normalPage)
 await expect(normalPage.locator('html')).toHaveAttribute('data-motion-preference','reduced')
 await normal.close()
})

test('all Phase 9 routes fit mobile, tablet and desktop viewports without horizontal overflow',async({page})=>{
 test.setTimeout(90000)
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 for(const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:900})
  for(const [path] of routes){
   await page.goto(path);await waitForPage(page)
   const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
   expect(dimensions.document,dimensions.document+'px document width must fit '+dimensions.viewport+'px viewport on '+path+' at '+width+'px').toBeLessThanOrEqual(dimensions.viewport+1)
  }
 }
 expect(errors).toEqual([])
})

test('Phase 9 public pages keep named interactive controls and an H1/main landmark',async({page})=>{
 for(const [path] of routes){
  await page.goto(path);await waitForPage(page)
  await expect(page.getByRole('main')).toBeVisible()
  await expect(page.getByRole('heading',{level:1}).first()).toBeVisible()
  const unnamed=await page.locator('button').evaluateAll(buttons=>buttons.filter(button=>!((button.innerText||'').trim()||button.getAttribute('aria-label')||button.getAttribute('title'))).length)
  expect(unnamed,'Unnamed buttons on '+path).toBe(0)
 }
})

test('animated footer closure keeps the CTA, navigation and motion control available',async({page})=>{
 await page.goto('/manifesto');await waitForPage(page)
 const footer=page.getByRole('contentinfo')
 await expect(footer).toBeVisible()
 await expect(footer.getByRole('heading',{name:/Bir sonraki fikriniz/})).toBeVisible()
 await expect(footer.getByRole('link',{name:'Developer Mode'})).toBeVisible()
 await expect(footer.getByRole('button',{name:/Animasyonlar açık|Azaltılmış hareket/})).toBeVisible()
})

test('homepage slogan respects the site-level reduced-motion preference',async({page})=>{
 await page.goto('/');await waitForPage(page)
 const motion=page.getByRole('button',{name:/Animasyonlar açık|Azaltılmış hareket/})
 await motion.click()
 await expect(page.locator('.typewriter-text')).toHaveText('dijital sistemler.')
})

test('Phase 9 route JavaScript and CSS transfer remains within the acceptance budget',async({page})=>{
 await page.goto('/urun-ekosistemi');await waitForPage(page)
 const bytes=await page.evaluate(()=>performance.getEntriesByType('resource').filter(item=>/\.(?:js|css)(?:\?|$)/.test(item.name)).reduce((total,item)=>total+(item.transferSize||item.encodedBodySize||0),0))
 expect(bytes,'Transferred JS and CSS bytes').toBeLessThan(1500000)
})
