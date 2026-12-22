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
