import {test,expect} from '@playwright/test'

async function waitForLoader(page){
 // Assert the routed page is ready instead of depending on decorative loader teardown.
 await expect(page.locator('#main-content h1').first()).toBeVisible({timeout:15000})
}

test('Faz 9 public brand experiences render with correct route metadata',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 const routes=[
  ['/developer-mode',/Merak edenler için/],
  ['/teknoloji-duvari',/Doğru araç/],
  ['/how-we-build',/Fikirden ürüne/],
  ['/manifesto',/Gelecek beklenmez/],
  ['/marka-hikayemiz',/Bir fikirden doğdu/],
  ['/urun-ekosistemi',/Farklı ürünler/],
  ['/tasarim-sistemi',/Tutarlı bir dil/]
 ]
 for(const [path,heading] of routes){
  await page.goto(path)
  await waitForLoader(page)
  await expect(page.locator('#main-content h1').first()).toContainText(heading)
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content','')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new RegExp(path.replaceAll('/','\\/')))
 }
 expect(errors).toEqual([])
})

test('Developer Mode tabs and technology wall filters update the selected detail',async({page})=>{
 await page.goto('/developer-mode')
 await waitForLoader(page)
 await page.getByRole('button',{name:'ARCHITECTURE'}).click()
 await expect(page.getByRole('heading',{name:'Arayüz nasıl organize ediliyor?'})).toBeVisible()
 await expect(page.getByText('src/PublicRoutes.jsx').first()).toBeVisible()

 await page.goto('/teknoloji-duvari')
 await waitForLoader(page)
 await page.getByRole('group',{name:'Teknoloji kategorileri'}).getByRole('button',{name:'Backend'}).click()
 await expect(page.getByRole('heading',{name:'Laravel'})).toBeVisible()
 await page.getByRole('button',{name:/PHP/}).click()
 await expect(page.getByRole('heading',{name:'PHP'})).toBeVisible()
})

test('How We Build stage selection updates output and accessible progress',async({page})=>{
 await page.goto('/how-we-build')
 await waitForLoader(page)
 const stage=page.getByRole('button',{name:/Mühendislik/})
 await stage.click()
 await expect(stage).toHaveAttribute('aria-pressed','true')
 await expect(page.getByRole('heading',{name:'Mühendislik'})).toBeVisible()
 await expect(page.getByRole('progressbar',{name:'Aşama ilerlemesi'})).toHaveAttribute('aria-valuenow','4')
 await expect(page.getByText('Çalışan ürün parçaları · Kod incelemesi')).toBeVisible()
})

test('manifesto and brand story preserve clear values and distinguish future intent',async({page})=>{
 await page.goto('/manifesto')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{name:'Yaratıcılık'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Güven'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Yenilik'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Sadelik'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Sürdürülebilirlik'})).toBeVisible()

 await page.goto('/marka-hikayemiz')
 await waitForLoader(page)
 await expect(page.getByRole('region',{name:'Kızıl.dev marka hikâyesi'})).toBeVisible()
 await expect(page.getByText('NEXT CHAPTER',{exact:true})).toBeVisible()
 await expect(page.getByText(/takvim tarihi veya tamamlanmış başarı iddiası değil/)).toBeVisible()
})

test('product universe keeps product visual identities separate and RENEK as sub-brand',async({page})=>{
 await page.goto('/urun-ekosistemi')
 await waitForLoader(page)
 const identities=page.getByRole('group',{name:'Ürün kimlikleri'})
 await expect(identities.getByRole('button',{name:/SahaLink/})).toBeVisible()
 await identities.getByRole('button',{name:/RENEK/}).click()
 await expect(page.getByRole('heading',{name:'Kendine ait bir ürün dili.'})).toBeVisible()
 await expect(page.getByText('#F59E0B')).toBeVisible()
 await expect(page.getByText(/RENEK, kızıl.dev altında konumlanan bir alt markadır/)).toBeVisible()
 await identities.getByRole('button',{name:/Kızıl Intelligence/}).click()
 await expect(page.getByRole('heading',{name:'Bilgiye daha yakın, işlere daha hazır.'})).toBeVisible()
})

test('design system explorer switches palettes and motion preference control is usable',async({page})=>{
 await page.goto('/tasarim-sistemi')
 await waitForLoader(page)
 await page.getByRole('group',{name:'Tasarım sistemi markaları'}).getByRole('button',{name:'RENEK'}).click()
 await expect(page.getByText('#F59E0B')).toBeVisible()
 await expect(page.getByRole('heading',{name:'Tipografi sistemi'})).toBeVisible()
 const motion=page.getByRole('button',{name:/Animasyonlar açık|Azaltılmış hareket/})
 await expect(motion).toBeVisible()
 const before=await motion.getAttribute('aria-pressed')
 await motion.click()
 await expect(motion).toHaveAttribute('aria-pressed',before==='true'?'false':'true')
 await expect(page.locator('html')).toHaveAttribute('data-motion-preference',before==='true'?'full':'reduced')
})

test('slash shortcut opens global search and navigates to Design System Explorer',async({page})=>{
 await page.goto('/')
 await waitForLoader(page)
 await page.keyboard.press('/')
 const dialog=page.getByRole('dialog',{name:'Nereye gitmek istersiniz?'})
 await expect(dialog).toBeVisible()
 await dialog.getByRole('textbox',{name:'Sayfa ara'}).fill('Design System')
 await dialog.getByRole('option',{name:/Design System Explorer/}).click()
 await expect(page).toHaveURL(/\/tasarim-sistemi$/)
 await expect(page.locator('#main-content h1')).toContainText('Tutarlı bir dil')
})

test('Phase 9 public experiences have no horizontal overflow or page errors at 320px mobile width',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.setViewportSize({width:320,height:720})
 const routes=['/developer-mode','/teknoloji-duvari','/how-we-build','/manifesto','/marka-hikayemiz','/urun-ekosistemi','/tasarim-sistemi']
 for(const path of routes){
  await page.goto(path)
  await waitForLoader(page)
  await expect(page.locator('#main-content h1').first()).toBeVisible()
  const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
  expect(dimensions.document,dimensions.document+'px document width must fit '+dimensions.viewport+'px viewport on '+path).toBeLessThanOrEqual(dimensions.viewport+1)
 }
 expect(errors).toEqual([])
})
