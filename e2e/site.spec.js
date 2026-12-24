import {test,expect} from '@playwright/test'

async function waitForLoader(page) {
  await expect(page.locator('.site-loader')).toHaveCount(0,{timeout:10000})
}

test('homepage renders without uncaught errors or CSP violations', async ({page}) => {
  const errors=[]
  const cspViolations=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',message=>{
    if(message.type()==='error'&&/content security policy|refused to/i.test(message.text()))cspViolations.push(message.text())
  })
  await page.goto('/')
  await expect(page.locator('h1').first()).toContainText('İşinizi geleceğe')
  await expect(page.locator('#main-content')).toBeVisible()
  await expect(page.locator('a.skip-link')).toHaveAttribute('href','#main-content')
  expect(errors).toEqual([])
  expect(cspViolations).toEqual([])
})

test('public route and not-found page render', async ({page}) => {
  await page.goto('/hizmetler')
  await expect(page.locator('h1').first()).toBeVisible()
  await page.goto('/phase-7a-e2e-not-found')
  await expect(page.getByRole('heading',{name:'Bu sayfayı bulamadık.'})).toBeVisible()
})

test('admin portal requires a demo session and demo login opens it', async ({page}) => {
  await page.goto('/admin')
  await waitForLoader(page)
  await expect(page).toHaveURL(/\/admin-giris$/)
  await expect(page.getByRole('heading',{name:'Yönetici önizlemesi'})).toBeVisible()
  await page.locator('input[name="email"]').fill('demo@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(page.getByText('Yönetim merkezi').first()).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex,nofollow')
})

test('customer demo login opens the workspace', async ({page}) => {
  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)
  await expect(page.getByText('Müşteri Portalı').first()).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex,nofollow')
})

test('mobile navigation opens and navigates to a public route', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  await waitForLoader(page)
  const menu=page.getByRole('button',{name:'Menüyü aç'})
  await menu.click()
  const nav=page.locator('#primary-navigation')
  await expect(nav).toBeVisible()
  await nav.getByRole('link',{name:'Hizmetler'}).click()
  await expect(page).toHaveURL(/\/hizmetler$/)
  await expect(page.locator('#primary-navigation')).not.toHaveClass(/nav-open/)
})

test('mobile navigation traps keyboard focus, locks background scroll and restores focus on Escape', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  await waitForLoader(page)

  const trigger=page.getByRole('button',{name:'Menüyü aç'})
  await trigger.click()
  const nav=page.locator('#primary-navigation')
  const first=nav.getByRole('link',{name:'Çözümler'})
  const last=nav.getByRole('link').last()
  await expect(nav).toBeVisible()
  await expect(first).toBeFocused()
  expect(await page.locator('body').evaluate(element=>element.style.overflow)).toBe('hidden')

  await page.keyboard.press('Shift+Tab')
  await expect(last).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(first).toBeFocused()
  await page.keyboard.press('Escape')

  await expect(nav).not.toHaveClass(/nav-open/)
  await expect(trigger).toBeFocused()
  expect(await page.locator('body').evaluate(element=>element.style.overflow)).toBe('')
})

test('customer demo cannot open administrator routes', async ({page}) => {
  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin-giris$/)
  await expect(page.getByRole('heading',{name:'Yönetici önizlemesi'})).toBeVisible()
})

test('administrator demo cannot open customer routes', async ({page}) => {
  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL(/\/admin$/)
  await page.goto('/panel')
  await expect(page).toHaveURL(/\/giris$/)
  await expect(page.getByRole('heading',{name:'Müşteri paneli önizlemesi'})).toBeVisible()
})

test('demo login validates email format and required password', async ({page}) => {
  await page.goto('/admin-giris')
  await waitForLoader(page)
  const email=page.locator('input[name="email"]')
  const password=page.locator('input[name="password"]')
  const submit=page.getByRole('button',{name:'Yönetici demosunu aç'})

  await email.fill('not-an-email')
  await password.fill('demo-only')
  await submit.click()
  await expect(page).toHaveURL(/\/admin-giris$/)
  expect(await email.evaluate(input=>input.validity.typeMismatch)).toBe(true)

  await email.fill('demo@kizil.dev')
  await password.fill('')
  await submit.click()
  await expect(page).toHaveURL(/\/admin-giris$/)
  expect(await password.evaluate(input=>input.validity.valueMissing)).toBe(true)
})

test('service detail and private portals expose the correct page metadata', async ({page}) => {
  await page.goto('/hizmetler/ozel-yazilim')
  await expect(page).toHaveTitle('Hizmet detayları — kızıl.dev')

  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)
  await expect(page).toHaveTitle('Müşteri çalışma alanı — kızıl.dev')

  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(page).toHaveTitle('Yönetim merkezi — kızıl.dev')
})


test('unknown service slug renders a not-found state instead of another service', async ({page}) => {
  await page.goto('/hizmetler/olmayan-hizmet')
  await expect(page.getByRole('heading',{name:'Hizmet bulunamadı.'})).toBeVisible()
  await expect(page.getByRole('link',{name:'Tüm hizmetleri görüntüle'})).toHaveAttribute('href','/hizmetler')
  await expect(page).toHaveTitle('Sayfa bulunamadı — kızıl.dev')
})


test('admin task, event and timeline workflows remain functional on mobile', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL('/admin')

  await page.goto('/admin/gorevler')
  await expect(page.getByRole('heading',{name:'Görev yönetimi'})).toBeVisible()
  await page.getByPlaceholder('Görev başlığı').fill('E2E görev kontrolü')
  await page.getByRole('button',{name:'Görev oluştur'}).click()
  const taskRow=page.getByRole('row').filter({hasText:'E2E görev kontrolü'})
  await expect(taskRow).toBeVisible()
  await taskRow.getByRole('button',{name:'Sil'}).click()
  await expect(page.getByRole('alertdialog')).toBeVisible()
  await page.getByRole('button',{name:'Evet, sil'}).click()
  await expect(taskRow).toHaveCount(0)

  await page.goto('/admin/etkinlikler')
  await expect(page.getByRole('heading',{name:'Etkinlik ve toplantılar'})).toBeVisible()
  await page.getByPlaceholder('Toplantı başlığı').fill('E2E mobil toplantı')
  await page.getByRole('button',{name:'Takvime ekle'}).click()
  await expect(page.locator('.admin-event-cards article').filter({hasText:'E2E mobil toplantı'})).toBeVisible()
  await expect(page.locator('.admin-event-table')).toBeHidden()

  await page.goto('/admin/cizelge')
  await expect(page.getByRole('heading',{name:'Proje çizelgesi'})).toBeVisible()
  await expect(page.getByLabel('Aşama adı').first()).toHaveValue('Keşif ve analiz')
  await expect(page.getByLabel('Aşama adı').nth(4)).toHaveValue('Teslim ve yayın')
})


test('admin dialogs trap keyboard focus, close with Escape and restore the trigger', async ({page}) => {
  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('demo@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page.locator('#main-content')).toBeVisible()
  await page.goto('/admin/ayarlar')
  await page.getByRole('button',{name:'Ekip'}).click()
  const trigger=page.getByRole('button',{name:'Üye ekle'})
  await trigger.click()
  const dialog=page.getByRole('dialog',{name:'Ekip üyesi ekle'})
  await expect(dialog).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(dialog.getByRole('button',{name:'Ekle'})).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button',{name:'Pencereyi kapat'})).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await page.goto('/admin/gorevler')
  await page.getByPlaceholder('Görev başlığı').fill('E2E erişilebilir silme')
  await page.getByRole('button',{name:'Görev oluştur'}).click()
  const row=page.getByRole('row').filter({hasText:'E2E erişilebilir silme'})
  await row.getByRole('button',{name:'Sil'}).click()
  const alert=page.getByRole('alertdialog',{name:'Kaydı silmek istiyor musunuz?'})
  await expect(alert).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(alert).toHaveCount(0)
})


test('skip link transfers keyboard focus to the main landmark', async ({page}) => {
  await page.goto('/')
  await waitForLoader(page)
  const skipLink=page.locator('a.skip-link')
  await skipLink.focus()
  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()
})

test('reduced-motion preference disables smooth document scrolling', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await waitForLoader(page)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior','auto')
})


test('customer and admin portals expose keyboard skip navigation and named landmarks', async ({page}) => {
  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('navigation',{name:'Müşteri paneli menüsü'})).toBeVisible()
  const customerSkip=page.locator('a.skip-link')
  await customerSkip.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()

  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('navigation',{name:'Yönetim menüsü'})).toBeVisible()
  const adminSkip=page.locator('a.skip-link')
  await adminSkip.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()
})


test('admin order list preserves contract layout at mobile and tablet widths', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL('/admin')

  await page.goto('/admin/teklifler')
  await page.getByRole('button',{name:'TKL-2026-016 detaylarını aç'}).click()
  await page.getByRole('button',{name:'Siparişe dönüştür'}).click()
  const order=page.locator('.admin-order-list article').filter({hasText:'SIP-'})
  await expect(order).toBeVisible()
  await expect(order.locator('.admin-order-contract')).toBeVisible()
  await expect(order).toHaveCSS('grid-template-columns',/ /)
  const mobileLayout=await order.evaluate(element=>({columns:getComputedStyle(element).gridTemplateColumns.split(' ').length,contractColumn:getComputedStyle(element.querySelector('.admin-order-contract')).gridColumnStart,contractRow:getComputedStyle(element.querySelector('.admin-order-contract')).gridRowStart,contractEnd:getComputedStyle(element.querySelector('.admin-order-contract')).gridColumnEnd}))
  expect(mobileLayout.columns).toBe(2)
  expect(mobileLayout.contractColumn).toBe('1')
  expect(mobileLayout.contractEnd).toBe('-1')

  await page.setViewportSize({width:900,height:900})
  const tabletLayout=await order.evaluate(element=>({columns:getComputedStyle(element).gridTemplateColumns.split(' ').length,contractColumn:getComputedStyle(element.querySelector('.admin-order-contract')).gridColumnStart,contractRow:getComputedStyle(element.querySelector('.admin-order-contract')).gridRow}))
  expect(tabletLayout.columns).toBe(3)
  expect(tabletLayout.contractColumn).toBe('3')
  expect(tabletLayout.contractRow).toBe('1 / 4')
})


test('customer and admin side navigation supports sequential keyboard focus and active-page semantics', async ({page}) => {
  await page.setViewportSize({width:1280,height:800})
  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)
  const customerNav=page.getByRole('navigation',{name:'Müşteri paneli menüsü'})
  const customerLinks=customerNav.locator('a.side-link')
  await expect(customerLinks.first()).toHaveAttribute('aria-current','page')
  await customerLinks.first().focus()
  await page.keyboard.press('Tab')
  await expect(customerLinks.nth(1)).toBeFocused()

  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL(/\/admin$/)
  const adminNav=page.getByRole('navigation',{name:'Yönetim menüsü'})
  const adminLinks=adminNav.locator('a.side-link')
  await expect(adminLinks.first()).toHaveAttribute('aria-current','page')
  await adminLinks.first().focus()
  await page.keyboard.press('Tab')
  await expect(adminLinks.nth(1)).toBeFocused()
})

test('customer support ticket selection, conversation reply and new ticket flow work', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)

  await page.getByRole('navigation',{name:'Müşteri paneli menüsü'}).getByRole('link',{name:'Destek talepleri'}).click()
  await expect(page).toHaveURL(/\/panel\/destek$/)
  const existingTicket=page.getByRole('button',{name:/SahaLink erişim desteği/})
  await existingTicket.click()
  const chat=page.locator('.cw-chat-panel')
  await expect(chat).toBeVisible()
  await expect(chat.getByText('Tarayıcı önbelleğini temizleyip tekrar denemenizi rica ederiz.')).toBeVisible()

  await chat.getByRole('textbox',{name:'Mesajınız'}).fill('Destek yanıtını aldım, teşekkür ederim.')
  await chat.getByRole('button',{name:'Gönder'}).click()
  await expect(chat.getByText('Destek yanıtını aldım, teşekkür ederim.')).toBeVisible()
  await expect(chat.getByText('Yanıtınız iletildi')).toBeVisible()

  await page.getByRole('button',{name:/Yeni talep/}).click()
  const dialog=page.getByRole('dialog',{name:'Yeni destek talebi'})
  await dialog.getByLabel('Konu').fill('Mobil görünüm kontrolü')
  await dialog.getByLabel('Talep açıklaması').fill('Müşteri portalındaki mobil destek ekranını kontrol etmek istiyorum.')
  await dialog.getByRole('button',{name:'Talebi oluştur'}).click()
  await expect(page.getByRole('button',{name:/Mobil görünüm kontrolü/})).toBeVisible()
  await expect(page.locator('.cw-chat-panel')).toBeVisible()
  await expect(page.locator('.cw-chat-panel')).toContainText('Müşteri portalındaki mobil destek ekranını kontrol etmek istiyorum.')
})


test('all Phase 6 admin screens remain usable without page-level horizontal overflow', async ({page}) => {
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.setViewportSize({width:390,height:844})
  await page.goto('/admin-giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('admin@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Yönetici demosunu aç'}).click()
  await expect(page).toHaveURL(/\/admin$/)

  const routes=[
    '/admin','/admin/musteriler','/admin/projeler','/admin/teklifler',
    '/admin/hizmetler','/admin/gorevler','/admin/etkinlikler','/admin/cizelge',
    '/admin/talepler','/admin/leadler','/admin/icerik','/admin/medya',
    '/admin/aktivite-merkezi','/admin/ayarlar'
  ]
  for(const route of routes){
    await page.goto(route)
    await expect(page.locator('#main-content')).toBeVisible()
    await expect(page.locator('#main-content h1').first()).toBeVisible()
    const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
    expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport on '+route).toBeLessThanOrEqual(width.viewport+1)
  }
  expect(errors).toEqual([])
})


test('global command menu supports keyboard focus cycling and restores its trigger', async ({page}) => {
  await page.goto('/')
  await waitForLoader(page)
  const trigger=page.getByRole('button',{name:'Global aramayı aç ( / veya Ctrl + / )'})
  await trigger.click()
  const dialog=page.getByRole('dialog',{name:'Nereye gitmek istersiniz?'})
  await expect(dialog).toBeVisible()
  const close=dialog.getByRole('button',{name:'Aramayı kapat'})
  await expect(dialog.getByRole('textbox',{name:'Sayfa ara'})).toBeFocused()
  await close.focus()
  await page.keyboard.press('Shift+Tab')
  const lastResult=dialog.getByRole('option').last()
  await expect(lastResult).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
})


test('all customer workspace screens remain usable without page-level horizontal overflow on mobile', async ({page}) => {
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.setViewportSize({width:390,height:844})
  await page.goto('/giris')
  await waitForLoader(page)
  await page.locator('input[name="email"]').fill('customer@kizil.dev')
  await page.locator('input[name="password"]').fill('demo-only')
  await page.getByRole('button',{name:'Müşteri demosunu aç'}).click()
  await expect(page).toHaveURL(/\/panel$/)

  const routes=[
    '/panel','/panel/zaman-cizelgesi','/panel/gorevler','/panel/dosya-merkezi',
    '/panel/destek','/panel/aktiviteler','/panel/hizmetlerim','/panel/takvim',
    '/panel/faturalar','/panel/ayarlar','/panel/projeler','/panel/dosyalar'
  ]
  for(const route of routes){
    await page.goto(route)
    await expect(page.locator('#main-content')).toBeVisible()
    await expect(page.locator('#main-content h1').first()).toBeVisible()
    const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
    expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport on '+route).toBeLessThanOrEqual(width.viewport+1)
  }
  expect(errors).toEqual([])
})


test('Phase 8 blog article detail renders editorial content and mobile reading navigation', async ({page}) => {
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.setViewportSize({width:390,height:844})
  await page.goto('/blog/dijital-urun-dogru-soruyla-baslar')
  await waitForLoader(page)
  await expect(page.locator('#main-content')).toBeVisible()
  await expect(page.getByRole('heading',{level:1,name:'İyi bir dijital ürün, doğru soruyla başlar'})).toBeVisible()
  await expect(page.getByRole('navigation',{name:'Makale içindekiler'})).toBeVisible()
  await expect(page.getByRole('heading',{name:'Önce problemi tanımlayın'})).toBeVisible()
  await page.getByRole('navigation',{name:'Makale içindekiler'}).getByRole('link',{name:/Kullanıcıyı ve bağlamı anlayın/}).click()
  await expect(page).toHaveURL(/#kullaniciyi-anla$/)
  const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
  expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport').toBeLessThanOrEqual(width.viewport+1)
  await expect(page.getByRole('link',{name:'Tüm yazılara dön'})).toBeVisible()
  expect(errors).toEqual([])
})

test('unknown blog article slug shows a helpful not-found state', async ({page}) => {
  await page.goto('/blog/this-article-does-not-exist')
  await waitForLoader(page)
  await expect(page.getByRole('heading',{level:1,name:'Bu yazıyı bulamadık.'})).toBeVisible()
  await expect(page.getByRole('link',{name:/Blog'a dön/})).toBeVisible()
})

test('technology glossary supports search, category and alphabet filtering on mobile',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.setViewportSize({width:390,height:844})
 await page.goto('/teknoloji-sozlugu')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{level:1,name:'Teknolojinin dilini çözün.'})).toBeVisible()
 await expect(page.getByRole('group',{name:'Sözlük kategorileri'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'API'})).toBeVisible()
 await page.getByRole('group',{name:'Sözlük kategorileri'}).getByRole('button',{name:'Yapay zekâ'}).click()
 await expect(page.getByRole('button',{name:/Büyük dil modeli/})).toBeVisible()
 await page.getByRole('button',{name:/Büyük dil modeli/}).click()
 await expect(page.getByRole('heading',{name:'Büyük dil modeli (LLM)'})).toBeVisible()
 await page.getByRole('group',{name:'Sözlük kategorileri'}).getByRole('button',{name:'Tümü'}).click()
 await page.getByRole('textbox',{name:'Teknoloji sözlüğünde ara'}).fill('OAuth')
 await expect(page.getByRole('button',{name:/OAuth 2.0/})).toBeVisible()
 await expect(page.getByRole('heading',{name:'OAuth 2.0'})).toBeVisible()
 const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport').toBeLessThanOrEqual(width.viewport+1)
 expect(errors).toEqual([])
})


test('Phase 8 sector solution hub and detail pages work responsively',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.setViewportSize({width:390,height:844})
 await page.goto('/sektorler')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{level:1,name:/Sektörünüzü anlayan/})).toBeVisible()
 await expect(page.getByRole('link',{name:/Perakende ve e-ticaret/})).toBeVisible()
 await page.getByRole('link',{name:/Saha hizmetleri ve operasyon/}).click()
 await expect(page).toHaveURL(/\/sektorler\/saha-hizmetleri-operasyon$/)
 await expect(page.getByRole('heading',{level:1,name:/Saha hizmetleri ve operasyon/})).toBeVisible()
 await expect(page.getByText('THE CHALLENGE')).toBeVisible()
 await expect(page.getByText('OUR APPROACH')).toBeVisible()
 await expect(page.getByRole('link',{name:/İhtiyacınızı konuşalım/})).toHaveAttribute('href','/iletisim')
 const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport').toBeLessThanOrEqual(width.viewport+1)
 await page.goto('/sektorler/unknown-sector')
 await expect(page.getByRole('heading',{name:'Bu sektör sayfasını bulamadık.'})).toBeVisible()
 expect(errors).toEqual([])
})


test('Phase 8 FAQ center supports category filtering, search and accessible accordion on mobile',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.setViewportSize({width:390,height:844})
 await page.goto('/sss')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{level:1,name:/Aklınızdaki sorulara/})).toBeVisible()
 const categories=page.getByRole('group',{name:'SSS kategorileri'})
 await expect(categories).toBeVisible()
 await expect(page.getByText('18 soru')).toBeVisible()
 const firstQuestion=page.getByRole('button',{name:/Hangi alanlarda hizmet veriyorsunuz/})
 await expect(firstQuestion).toHaveAttribute('aria-expanded','true')
 await firstQuestion.click()
 await expect(firstQuestion).toHaveAttribute('aria-expanded','false')
 await categories.getByRole('button',{name:'Teknik'}).click()
 await expect(page.getByText('4 soru')).toBeVisible()
 await expect(page.getByRole('button',{name:/SEO dikkate alınıyor/})).toBeVisible()
 await page.getByRole('searchbox',{name:'Sık sorulan sorularda ara'}).fill('OAuth-olmayan-aranan')
 await expect(page.getByRole('heading',{name:'Bu aramayla eşleşen bir soru bulamadık.'})).toBeVisible()
 await page.getByRole('button',{name:'Filtreleri temizle'}).click()
 await expect(page.getByText('18 soru')).toBeVisible()
 const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport').toBeLessThanOrEqual(width.viewport+1)
 expect(errors).toEqual([])
})


test('Phase 8 concept case studies disclose demo status and render details on mobile',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.setViewportSize({width:390,height:844})
 await page.goto('/referanslar')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{level:1,name:/Gerçek ihtiyaçlardan/})).toBeVisible()
 await expect(page.getByRole('note').first()).toContainText('temsili senaryolardır')
 await expect(page.locator('.case-study-card')).toHaveCount(3)
 await page.getByRole('link',{name:/Senaryoyu incele/}).first().click()
 await expect(page).toHaveURL(/\/referanslar\/perakende-operasyon-paneli$/)
 await expect(page.getByRole('note')).toContainText('Gerçek müşteri projesi')
 await expect(page.getByRole('heading',{name:'Çözüm nasıl kurgulanabilir?'})).toBeVisible()
 await expect(page.getByRole('link',{name:/Tüm konsept senaryolarına dön/})).toBeVisible()
 const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(width.document,width.document+'px document width must fit '+width.viewport+'px viewport').toBeLessThanOrEqual(width.viewport+1)
 expect(errors).toEqual([])
})


test('Phase 8 corporate documents open and download from the mobile document hub',async({page})=>{
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.setViewportSize({width:390,height:844})
 await page.goto('/dokumanlar')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{level:1,name:/Markamızı/})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Kurumsal tanıtım · Web dokümanı'})).toBeVisible()
 const popupPromise=page.waitForEvent('popup')
 await page.getByRole('link',{name:/Dokümanı aç/}).click()
 const popup=await popupPromise
 await expect(popup.getByRole('heading',{level:1,name:'Fikirden teknolojiye.'})).toBeVisible()
 await popup.close()
 const downloadPromise=page.waitForEvent('download')
 await page.getByRole('link',{name:/Dosyayı indir/}).click()
 const download=await downloadPromise
 expect(download.suggestedFilename()).toBe('kizil-dev-kurumsal-tanitim.md')
 const width=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(width.document).toBeLessThanOrEqual(width.viewport+1)
 expect(errors).toEqual([])
})


test('social sharing metadata updates for article routes',async({page})=>{
 await page.goto('/blog/dijital-urun-dogru-soruyla-baslar')
 await expect(page).toHaveTitle('İyi bir dijital ürün, doğru soruyla başlar | kızıl.dev Blog')
 await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content','İyi bir dijital ürün, doğru soruyla başlar | kızıl.dev Blog')
 await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content','article')
 await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',/kizil-dev-logo\.png/)
 await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content','summary_large_image')
 await expect(page.locator('meta[name="twitter:description"]')).not.toHaveAttribute('content','')
})


test('contact form validates required fields and announces a frontend-only preview',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/iletisim')
 await waitForLoader(page)
 const submit=page.getByRole('button',{name:/Talep önizlemesini oluştur/})
 await submit.click()
 const name=page.locator('input[name="name"]')
 await expect(name).toBeFocused()
 await name.fill('Test Kullanıcı')
 await page.locator('input[name="email"]').fill('invalid-email')
 await page.locator('select').selectOption('Özel yazılım')
 await page.locator('textarea[name="message"]').fill('Bu bir test mesajıdır, geçersiz e-posta kontrolü.')
 await submit.click()
 expect(await page.locator('input[name="email"]').evaluate(input=>input.validity.typeMismatch)).toBe(true)
 await page.locator('input[name="email"]').fill('test@example.com')
 await submit.click()
 await expect(page.getByRole('heading',{name:'Talebiniz hazır.'})).toBeVisible()
 await expect(page.getByRole('status')).toContainText('sunucuya gönderilmez')
})

test('quote configurator validates contact details and produces a demo request summary',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/teklif')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{name:/Teklif kapsamını şekillendirin/})).toBeVisible()
 const submit=page.getByRole('button',{name:/Ön talep özetini oluştur/})
 await submit.click()
 const name=page.locator('.p3-quote-form-panel input').nth(0)
 await expect(name).toBeFocused()
 await name.fill('Test Kullanıcı')
 await page.locator('.p3-quote-form-panel input[type="email"]').fill('test@example.com')
 await page.locator('.p3-quote-fields textarea').fill('İş süreçlerimiz için özel bir yönetim paneline ihtiyacımız var.')
 await submit.click()
 await expect(page.getByRole('heading',{name:'Bilgileriniz kontrol edildi.'})).toBeVisible()
 await expect(page.getByRole('status')).toContainText('sunucuya gönderilmez')
 await expect(page.locator('html')).toHaveJSProperty('scrollWidth',await page.locator('html').evaluate(el=>el.scrollWidth))
})


test('demo booking builds a date/time summary and clearly does not create a real reservation',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/demo-randevu')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{name:/Görüşme özeti/})).toBeVisible()
 await page.locator('select').selectOption('Özel yazılım')
 const date=new Date();date.setDate(date.getDate()+1);while([0,6].includes(date.getDay()))date.setDate(date.getDate()+1)
 const value=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
 await page.locator('input[type="date"]').fill(value)
 await page.getByRole('button',{name:'10:00'}).click()
 await page.getByLabel('Adınız').fill('Test Kullanıcı')
 await page.getByLabel('E-posta adresiniz').fill('invalid-email')
 await page.getByRole('button',{name:/Randevu talebi oluştur/}).click()
 await expect(page.getByRole('alert')).toContainText('Geçerli bir e-posta adresi girin')
 await page.getByLabel('E-posta adresiniz').fill('test@example.com')
 await expect(page.getByText('Özel yazılım').last()).toBeVisible()
 await page.getByRole('button',{name:/Randevu talebi oluştur/}).click()
 await expect(page.getByRole('heading',{name:'Randevu talebiniz hazır.'})).toBeVisible()
 await expect(page.getByRole('status')).toContainText('Takvime kayıt yapılmadı')
 const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport+1)
})


test('robots.txt and XML sitemap expose canonical public routes only',async({page})=>{
 const robots=await page.request.get('/robots.txt')
 expect(robots.ok()).toBe(true)
 const robotsText=await robots.text()
 expect(robotsText).toContain('Sitemap: https://kizil.dev/sitemap.xml')
 expect(robotsText).toContain('Disallow: /panel')
 const sitemap=await page.request.get('/sitemap.xml')
 expect(sitemap.ok()).toBe(true)
 const xml=await sitemap.text()
 expect(xml).toContain('https://kizil.dev/blog/dijital-urun-dogru-soruyla-baslar')
 expect(xml).toContain('https://kizil.dev/demo-randevu')
 expect(xml).not.toContain('https://kizil.dev/giris')
 expect(xml).not.toContain('https://kizil.dev/admin')
})


test('blog category and tag archives filter content and link between related topics',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/blog/kategori/yapay-zeka')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{name:/Kategori: Yapay Zekâ/})).toBeVisible()
 await expect(page.getByRole('heading',{name:'İşletmelerde yapay zekâ için doğru başlangıç noktası'})).toBeVisible()
 await page.getByLabel('Arşiv içeriklerinde ara').fill('veri')
 await expect(page.getByText('1 içerik')).toBeVisible()
 await page.goto('/blog/etiket/is-akisi')
 await waitForLoader(page)
 await expect(page.getByRole('heading',{name:'#iş akışı'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'Hangi iş süreçleri otomasyona hazır?'})).toBeVisible()
 await page.getByRole('link',{name:/Yazıyı oku/}).click()
 await expect(page).toHaveURL(/\/blog\/hangi-is-surecleri-otomasyona-hazir$/)
 await expect(page.getByRole('link',{name:'Otomasyon',exact:true})).toBeVisible()
 const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}))
 expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport+1)
})


test('article reading progress and source references are accessible on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/blog/dijital-urun-dogru-soruyla-baslar')
 await waitForLoader(page)
 const progress=page.getByRole('progressbar',{name:'Makale okuma ilerlemesi'})
 await expect(progress).toBeVisible()
 await expect(page.getByRole('heading',{name:'Kaynaklar ve ileri okuma'})).toBeVisible()
 const sources=page.locator('.blog-article-sources a')
 await expect(sources).toHaveCount(2)
 await expect(sources.first()).toHaveAttribute('target','_blank')
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight))
 await expect(progress).toHaveAttribute('aria-valuenow','100')
})


test('cookie preference center stays unobtrusive until explicitly opened',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/')
 await waitForLoader(page)
 const openPreferences=page.getByRole('button',{name:'Çerez tercihlerini aç'})
 await expect(openPreferences).toBeVisible()
 await expect(page.getByRole('dialog',{name:'Gizlilik ve çerez tercihleri'})).toHaveCount(0)
 await openPreferences.click()
 const panel=page.getByRole('dialog',{name:'Gizlilik ve çerez tercihleri'})
 await expect(panel).toBeVisible()
 await panel.getByRole('button',{name:'Yalnızca zorunlu'}).click()
 await expect(panel).toHaveCount(0)
 await expect(openPreferences).toBeVisible()
})
