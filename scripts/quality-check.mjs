import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=path=>fs.readFileSync(path,'utf8')
const dependencyMeta=JSON.parse(read('package.json'))
assert.ok(dependencyMeta.dependencies['react-router-dom'].startsWith('^7.18.'),'React Router must remain on the patched 7.18 line')
const app=read('src/App.jsx')
const publicRoutes=read('src/PublicRoutes.jsx')
const blogSource=read('src/pages/BlogHome.jsx')
const portalRoutes=read('src/PortalRoutes.jsx')
const routeMetadataHook=read('src/hooks/useRouteMetadata.js')
const pageEffectsHook=read('src/hooks/usePageEffects.js')
const portal=read('src/CustomerWorkspace.jsx')
const styles=read('src/styles.css')
const portalStyles=read('src/customer-workspace.css')
const html=read('index.html')
assert.ok(publicRoutes.includes("import {BlogHome} from './pages/BlogHome.jsx'")&&publicRoutes.includes('<Route path="/blog" element={<BlogHome/>}/>'),'Phase 8 blog must be eagerly registered as a public route')
assert.ok(blogSource.includes('aria-label="Blog kategorileri"')&&blogSource.includes('aria-label="Blog içeriklerinde ara"')&&blogSource.includes('aria-pressed={category===item}'),'Blog category filters and search must be accessible')
assert.ok(!/dangerouslySetInnerHTML|innerHTML|eval\s*\(/.test(blogSource),'Blog content must not use unsafe HTML injection or dynamic execution')
const requiredRoutes=['/panel/zaman-cizelgesi','/panel/gorevler','/panel/dosya-merkezi','/panel/destek','/panel/aktiviteler','/panel/hizmetlerim','/panel/takvim','/panel/faturalar','/panel/ayarlar']
for(const route of requiredRoutes)assert.ok(portalRoutes.includes(route),'Missing portal route: '+route)
for(const page of ['timeline','tasks','files','support','activity','services','calendar','billing','settings'])assert.ok(portal.includes(page),'Missing workspace module: '+page)
assert.ok(!app.includes('lazyNamed')&&!app.includes('React.lazy'),'Route modules must be eagerly loaded to prevent stale chunk MIME failures')
assert.ok(styles.includes('prefers-reduced-motion'),'Global reduced-motion support is required')
assert.ok(portalStyles.includes('prefers-reduced-motion'),'Portal reduced-motion support is required')
assert.ok(styles.includes('@media(max-width:720px)'),'Mobile navigation breakpoint is required')
assert.ok(portalStyles.includes('@media(max-width:680px)'),'Portal mobile layout breakpoint is required')
assert.ok(app.includes("import {useRouteMetadata} from './hooks/useRouteMetadata.js'")&&app.includes('useRouteMetadata(loc.pathname)'),'App must use the extracted route metadata hook')
assert.ok(app.includes("import {usePageEffects} from './hooks/usePageEffects.js'")&&app.includes('usePageEffects(loc.pathname)'),'App must delegate global reveal/glow effects to the page effects hook')
assert.ok(pageEffectsHook.includes('new windowRef.IntersectionObserver')&&pageEffectsHook.includes('observer.disconnect()')&&pageEffectsHook.includes("removeEventListener('pointermove',moveGlow)"),'Page effects hook must preserve observer and pointer listener cleanup')
assert.ok(routeMetadataHook.includes("pathname.startsWith('/panel')")&&routeMetadataHook.includes("pathname.startsWith('/admin')")&&routeMetadataHook.includes("'noindex,nofollow'"),'Private portal routes must be excluded from indexing by the metadata hook')
assert.ok(html.includes('rel="canonical"'),'Canonical URL metadata is required')
assert.ok(portal.includes('Gerçek tahsilat'),'Billing demo limitations must be explicit')
assert.ok(portal.includes('Gerçek dosya yükleme'),'File storage demo limitations must be explicit')
console.log('Quality guard passed: portal routes, lazy loading, responsive/reduced-motion, private SEO, eager route loading and demo disclosures.')

const securitySources=['src/pages/BlogHome.jsx','src/App.jsx','src/PublicRoutes.jsx','src/CustomerWorkspace.jsx','src/Phase3.jsx','src/Phase4.jsx','src/Phase4Plus.jsx','src/lib/demoStorage.js','src/lib/structuredData.js']
for(const path of securitySources){
 const source=read(path)
 assert.ok(!/\b(?:dangerouslySetInnerHTML|innerHTML)\b/.test(source),'Unsafe HTML injection API found in '+path)
 assert.ok(!/\beval\s*\(|new\s+Function\b|document\.write\s*\(/.test(source),'Dynamic code execution or document.write found in '+path)
 assert.ok(!/\bwindow\.open\s*\(|document\.cookie|\.postMessage\s*\(/.test(source),'Unreviewed popup, cookie or cross-window messaging API found in '+path)
 assert.ok(!/href\s*=\s*["']javascript:/i.test(source),'javascript: URL found in '+path)
 assert.ok(!/\b(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\s*\(/.test(source),'Direct browser storage access found in '+path)
 const blankLinks=source.match(/<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/g)||[]
 for(const link of blankLinks)assert.ok(/rel\s*=\s*["'][^"']*(?:noopener|noreferrer)/i.test(link),'External blank link must include noopener/noreferrer in '+path)
}
const hostingHeaders=read('public/_headers')
for(const header of ['X-Content-Type-Options: nosniff','Referrer-Policy: strict-origin-when-cross-origin','Permissions-Policy: camera=(), microphone=(), geolocation=()','X-Frame-Options: DENY',"Content-Security-Policy: default-src 'self'"])
 assert.ok(hostingHeaders.includes(header),'Missing static hosting security header: '+header)
assert.ok(hostingHeaders.includes('! Cache-Control'),'Fingerprint assets must detach the global no-store cache policy before applying immutable caching')
for(const directive of ["default-src 'self'","script-src 'self'","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com","font-src 'self' https://fonts.gstatic.com data:","img-src 'self' data: blob:","connect-src 'self'","frame-src 'none'","object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'"])
 assert.ok(hostingHeaders.includes(directive),'Missing or incomplete CSP directive: '+directive)
for(const path of ['src/App.jsx','src/CustomerWorkspace.jsx'])
 assert.ok(!/\b(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\s*\(/.test(read(path)),'Direct browser storage access must use the guarded adapter: '+path)
console.log('Frontend security guard passed: unsafe DOM/dynamic-code patterns, guarded storage and static-hosting headers.')


const authSource=read('src/App.jsx')+publicRoutes
const portalAccessSource=read('src/hooks/usePortalAccess.js')
assert.ok(!authSource.includes('sessionStore')&&portalAccessSource.includes('sessionStore')&&portalAccessSource.includes('storage.getItem')&&read('src/lib/demoStorage.js').includes('getStorage()?.getItem(key)'),'Portal session reads must use the guarded storage adapter inside the extracted access hook')
assert.ok(read('src/pages/Auth.jsx').includes('onAuthorized?.()')&&authSource.includes("authorizeDemo('client')")&&authSource.includes("authorizeDemo('admin')"),'Demo access must retain the in-memory role fallback through the access hook')
assert.ok(authSource.includes('AppErrorBoundary'),'Render failures must show a recovery screen')
console.log('iOS portal regression guard passed: extracted safe session storage, role-aware in-memory demo access and render fallback.')

const portalApp=read('src/PortalRoutes.jsx')
assert.ok(portalApp.includes("import CustomerWorkspace from './CustomerWorkspace.jsx'"),'Customer portal must be bundled eagerly')
assert.ok(!portalApp.includes("lazyNamed('./CustomerWorkspace.jsx'"),'Customer portal must not rely on a separate lazy chunk')
assert.ok(read('src/components/AppErrorBoundary.jsx').includes('errorMessage'),'Extracted error boundary must expose a concise diagnostic message')
console.log('Portal loading regression guard passed: eager workspace module and visible diagnostic.')

const portalLayoutSource=read('src/components/PortalLayout.jsx')
const stylesSource=read('src/styles.css')
assert.ok(portalLayoutSource.includes("admin?'Yönetim merkezi':'Müşteri Portalı'"),'Client portal heading must use the short mobile-safe label')
assert.ok(stylesSource.includes('MOBILE CLIENT PORTAL — viewport containment and readable navigation'),'Mobile portal viewport and navigation overrides must be present')
assert.ok(stylesSource.includes('.side-nav .side-link{display:inline-flex;flex:0 0 auto'),'Mobile portal navigation items must remain horizontally scrollable')
console.log('Mobile portal layout regression guard passed.')

const customerWorkspace=read('src/CustomerWorkspace.jsx')
assert.ok(!customerWorkspace.includes('className="cw-nav"'),'Customer portal must not render a duplicate navigation bar')
assert.ok(customerWorkspace.includes('cw-timeline-project'),'Timeline must include a project selector')
assert.ok(customerWorkspace.includes('cw-chat-panel'),'Support tickets must open a conversation panel')
assert.ok(customerWorkspace.includes('cw-file-actions'),'Document actions must use a responsive action row')
assert.ok(!customerWorkspace.includes('dataset.cwtheme'),'Customer portal must not expose the removed theme switch')
assert.ok(customerWorkspace.includes('title="Görevlerim"'),'Customer tasks must be framed as assigned tasks')
assert.ok(!customerWorkspace.includes('Etkinlik ekle'),'Customers must not create admin calendar events')
assert.ok(!customerWorkspace.includes('Görev ekle'),'Customers must not create admin tasks')
assert.ok(!read('src/customer-workspace.css').includes('data-cwtheme'),'Removed light/dark theme overrides must not remain')
console.log('Customer portal UX regression guard passed.')

const updatedApp=read('src/PublicRoutes.jsx');
assert.ok(updatedApp.includes("import {WorkShowcase,InsightsPage,ProcessPage} from './Phase4.jsx'"),'Phase 4 routes must be statically imported to prevent missing lazy-chunk MIME responses');
assert.ok(portalRoutes.includes('/admin/gorevler')&&portalRoutes.includes('/admin/etkinlikler')&&portalRoutes.includes('/admin/cizelge'),'Admin task, event and timeline routes must exist');
assert.ok(read('src/components/AdminOperations.jsx').includes('export function AdminOperations'),'Extracted admin operations UI must be available');
assert.ok(read('src/CustomerWorkspace.jsx').includes("localStore.getJSON('cw_'+key,initial)")&&read('src/hooks/useSharedAdminData.js').includes("localStore.getItem('cw_'+key)"),'Customer workspace records must share guarded demo storage with admin');
assert.ok(read('src/CustomerWorkspace.jsx').includes("store('timeline',defaults)"),'Customer timeline must read shared admin timeline data');
const adminOperationsSource=read('src/components/AdminOperations.jsx');
assert.ok(adminOperationsSource.includes("useSharedAdminData('tasks'")&&adminOperationsSource.includes("useSharedAdminData('calendar'"),'Admin operations must update the same task and calendar records as the client portal');
console.log('Phase 5 admin/client synchronization and Phase 4 route loading guards passed.');

const portalCssFoundation=read('src/customer-workspace.css');
assert.ok(portalCssFoundation.includes('Customer portal foundation: self-contained responsive layout'),'Customer portal base styles must be present in its own stylesheet')
assert.ok(portalCssFoundation.includes('.cw-root .cw-head h1'),'Customer portal headings must have explicit responsive typography')
assert.ok(portalCssFoundation.includes('@media(max-width:680px)'),'Customer portal must define a mobile layout')
const adminOperations=read('src/App.jsx')+portalRoutes+read('src/components/AdminOperations.jsx')+read('src/components/AdminSupport.jsx');
assert.ok(adminOperations.includes('Müşteri seçimi'),'Admin operations must scope records by selected customer')
assert.ok(adminOperations.includes('export function AdminSupport({notify})'),'Admin support must use an extracted conversation inbox')
assert.ok(adminOperations.includes('role="alertdialog"'),'Destructive operations must require confirmation')
assert.ok(adminOperations.includes("x==='talepler'?<AdminSupport notify={addAdminNotification}/>") ,'Admin support route must use chat inbox with notifications')
assert.ok(read('src/CustomerWorkspace.jsx').includes('activeCustomer'),'Customer portal must scope tasks, timeline and calendar by active demo customer')
console.log('Customer portal layout, customer scoping, admin confirmations and support inbox guards passed.')

// Global route-chunk MIME regression guard: every page module must be part of the initial application graph.
const routeSource=read('src/PublicRoutes.jsx');
assert.ok(routeSource.includes("import {ServiceDetail,ServiceCompare,SolutionFinder,ProjectWizard,QuoteConfigurator,EfficiencyCalculator,CRMSimulator,WorkflowBuilder,ArchitectureMap,AIAssistant,ConversionHub} from './Phase3.jsx'"),'All Phase 3 route modules must be eagerly imported to avoid stale/missing lazy chunks');
assert.ok(!routeSource.includes('React.lazy')&&!routeSource.includes('import(path)'), 'Route rendering must not request runtime JavaScript chunks that can return HTML MIME errors');
const deploymentHeaders=read('public/_headers');
assert.ok(deploymentHeaders.includes('Cache-Control: no-cache'),'HTML and fallback responses must revalidate after deployment');
assert.ok(deploymentHeaders.includes('/assets/*')&&deploymentHeaders.includes('immutable'),'Hashed build assets must use immutable caching');
console.log('Global route loading and Cloudflare cache/MIME regression guards passed.');


// Phase 6 customer management regression guards.
const phase6App=read('src/App.jsx')+portalRoutes+read('src/components/AdminCustomers.jsx')+read('src/components/AdminDashboard.jsx')+read('src/lib/adminDashboard.js')
const adminStyles=read('src/admin-operations.css')
assert.ok(portalRoutes.includes("import {AdminDashboard} from './components/AdminDashboard.jsx'")&&read('src/components/AdminDashboard.jsx').includes('export function AdminDashboard('),'Admin Control Center dashboard must be extracted and imported')
assert.ok(phase6App.includes("useSharedAdminData('customers',customerSeed)")&&phase6App.includes("useSharedAdminData('projects',projectSeed)")&&phase6App.includes("useSharedAdminData('support',[{id:'TK-1042'"),'Dashboard KPIs must read shared customer, project and support records')
assert.ok(phase6App.includes("useSharedAdminData('activity',activitySeed)")&&phase6App.includes('const activity=activities.slice(0,5).map'),'Dashboard recent activity must read the shared activity feed')
assert.ok(phase6App.includes('const activeProjects=projects.filter')&&phase6App.includes('const openTickets=tickets.filter'),'Dashboard active project and open ticket counts must be derived from records')
assert.ok(phase6App.includes('filterDashboardProjects(activeProjects,query)')&&phase6App.includes('project.dueDate||project.date'),'Dashboard project list must reflect current project records and due dates')
assert.ok(phase6App.includes("new Date().toLocaleDateString('tr-TR'"),'Dashboard hero date must not be hard-coded')
assert.ok(phase6App.includes("value:period==='7'?'₺48.200':period==='90'?'₺512.800':'₺184.500'")&&phase6App.includes("bars:period==='7'"),'Dashboard period selection must update demo revenue and trend data')
assert.ok(portalRoutes.includes("import {AdminCustomers} from './components/AdminCustomers.jsx'")&&!read('src/App.jsx').includes('function AdminCustomers(')&&read('src/components/AdminCustomers.jsx').includes('export function AdminCustomers('),'Admin customer management module must be extracted and imported')
assert.ok(phase6App.includes("x==='musteriler'?<AdminCustomers notify={addAdminNotification}/>") ,'Admin customer route must render the CRM module with notifications')
assert.ok(phase6App.includes("useSharedAdminData('customers',customerSeed')") || phase6App.includes("useSharedAdminData('customers',customerSeed)"),'Customer records must use shared demo persistence')
assert.ok(phase6App.includes('setCustomers(list=>list.map(c=>c.id===selected.id'),'Customer edit must update the selected record')
assert.ok(phase6App.includes("status:'Arşivlendi'"),'Customer archive action must preserve the record')
assert.ok(phase6App.includes('aria-label="Müşteri ara"'),'Customer search must be accessible')
assert.ok(phase6App.includes('Segment')&&phase6App.includes('Önceki')&&phase6App.includes('Sonraki'),'Customer segmentation and pagination must be available')
assert.ok(adminStyles.includes('.admin-customer-table')&&adminStyles.includes('@media(max-width:600px){.admin-customers'),'Customer management must have responsive table and mobile layouts')
assert.ok(adminStyles.includes('admin-customer-profile-actions')&&adminStyles.includes('prefers-reduced-motion'),'Customer profile actions and reduced-motion support must be styled')
console.log('Phase 6 dashboard and CRM regression guards passed.')


// Phase 6 project management regression guards.
const phase6ProjectApp=read('src/App.jsx')+portalRoutes+read('src/components/AdminProjects.jsx')
const phase6ProjectCss=read('src/admin-operations.css')
assert.ok(phase6ProjectApp.includes('export function AdminProjects({notify})'),'Project management module must exist')
assert.ok(phase6ProjectApp.includes("x==='projeler'?<AdminProjects notify={addAdminNotification}/>") ,'Admin projects route must render the project workspace with its notification handler')
assert.ok(phase6ProjectApp.includes("useSharedAdminData('projects',projectSeed)"),'Project records must persist in the shared demo store')
assert.ok(phase6ProjectApp.includes('syncCustomerProjects'),'Project create/edit must maintain customer-project relationships')
assert.ok(phase6ProjectApp.includes("status:'Arşivlendi',archivedAt:new Date().toISOString()")&&phase6ProjectApp.includes('Proje arşivlendi. Dosyalar, müşteri bağlantısı ve aktivite geçmişi korundu.'),'Project removal must archive reversibly and preserve linked records')
assert.ok(phase6ProjectApp.includes("status==='Tümü'?p.status!=='Arşivlendi':p.status===status")&&phase6ProjectApp.includes("{name:'Arşivlendi',tone:'archived'}"),'Archived projects must be hidden by default and available through a dedicated filter')
assert.ok(phase6ProjectApp.includes('const activeProjects=items.filter(p=>p.status!==\'Arşivlendi\')'),'Archived projects must not distort active portfolio metrics')
assert.ok(phase6ProjectCss.includes('.admin-project-lane-dot.archived'),'Archived project status must have a visual indicator')
assert.ok(read('src/components/AdminOperations.jsx').includes('export function AdminOperations({type})'),'Extracted task and timeline operations must remain available')
assert.ok(read('src/components/AdminOperations.jsx').includes("if(type==='timeline'&&project&&!plans[project])"),'New projects must receive a starter timeline when opened')
assert.ok(phase6ProjectApp.includes('const changeStatus=(p,next)=>{setItems'),'Project status updates must be interactive')
assert.ok(phase6ProjectCss.includes('.admin-project-board')&&phase6ProjectCss.includes('@media(max-width:600px){.admin-projects'),'Project board must support responsive horizontal mobile navigation')
assert.ok(phase6ProjectApp.includes("useSharedAdminData('media',mediaSeed)")&&phase6ProjectApp.includes("useSharedAdminData('activity',activitySeed)"),'Project detail must share the media and activity stores')
assert.ok(phase6ProjectApp.includes('const logProjectActivity=')&&phase6ProjectApp.includes('projectId:detail.id')&&phase6ProjectApp.includes('Proje dosyaları ve aktivite geçmişi'),'Projects must expose linked files and project-scoped activity history')
assert.ok(phase6ProjectCss.includes('.admin-project-files')&&phase6ProjectCss.includes('.admin-project-history')&&phase6ProjectCss.includes('@media(max-width:600px){.admin-project-detail-actions'),'Project detail files and activity must have responsive styles')
console.log('Phase 6 project management regression guards passed.')


// Phase 6 offer and order workflow regression guards.
const phase6OfferApp=read('src/App.jsx')+portalRoutes+read('src/components/AdminOffers.jsx')+read('src/components/AdminSettingsCenter.jsx')
const phase6OfferCss=read('src/admin-operations.css')
assert.ok(phase6OfferApp.includes('export function AdminOffers({notify})'),'Offers and orders management module must exist')
assert.ok(phase6OfferApp.includes("x==='teklifler'?<AdminOffers notify={addAdminNotification}/>") ,'Offers route must render the commercial workspace with its notification handler')
assert.ok(phase6OfferApp.includes("useSharedAdminData('offers',offerSeed)"),'Offers must persist in the shared demo store')
assert.ok(phase6OfferApp.includes("useSharedAdminData('orders',[])"),'Orders must persist in the shared demo store')
assert.ok(phase6OfferApp.includes('convertToOrder=')&&phase6OfferApp.includes('convertToProject='),'Accepted offers must convert to orders and projects')
assert.ok(phase6OfferApp.includes("const [projectsData,setProjects]=useSharedAdminData('projects',projectSeed)")&&phase6OfferApp.includes("const projectId='project-offer-'+o.id")&&phase6OfferApp.includes('setProjects(list=>list.some(p=>p.offerId===o.id)?list:[project,...list])'),'Accepted offer conversion must update the declared shared projects setter')
assert.ok(phase6OfferApp.includes('p.offerId===o.id')&&phase6OfferApp.includes('offerId:o.id,orderId,name:o.title'),'Project conversion must be idempotent per accepted offer')
assert.ok(phase6OfferApp.includes("setToast('Teklif sipariş kaydına dönüştürüldü.')\n  setSelected(null)")&&phase6OfferApp.includes("setToast('Teklif, sipariş ve proje kayıtları birbirine bağlandı.')\n  setSelected(null)"),'Successful offer conversions must close the detail modal so the confirmation and created records are visible')
assert.ok(phase6OfferApp.includes('Dönüştürme işlemlerini açmak için teklif durumunu önce')&&phase6OfferApp.includes('setSelected(null);return}'),'Offer conversion eligibility and completion feedback must be visible to users')
const phase6AdminCss=read('src/admin-operations.css')
assert.ok(phase6OfferApp.includes('<span>{permission}</span>')&&phase6AdminCss.includes('grid-template-columns:repeat(2,minmax(0,1fr))')&&phase6AdminCss.includes('.admin-permission-row.header{display:none}')&&phase6AdminCss.includes('.admin-permission-row label span{display:block;'),'Mobile permission matrix must become contained role cards with visible permission names and no horizontal overflow')
assert.ok(phase6OfferApp.includes('projectsData.find(p=>p.offerId===o.id)')&&phase6OfferApp.includes('orderId:p.orderId||orderId'),'Project conversion must reuse only the project explicitly linked to the source offer')
assert.ok(phase6OfferApp.includes('Teklif kalemleri')&&phase6OfferApp.includes('Birim fiyat'),'Offer editor must support line items and pricing')
assert.ok(phase6OfferApp.includes('aria-label="Teklif ara"'),'Offer search must be accessible')
assert.ok(phase6OfferCss.includes('.admin-offer-row')&&phase6OfferCss.includes('@media(max-width:600px){.admin-offers'),'Offers and orders UI must be responsive')
console.log('Phase 6 offers and orders regression guards passed.')


// Phase 6 support desk regression guards.
const phase6SupportApp=read('src/App.jsx')+portalRoutes+read('src/components/AdminSupport.jsx')
const phase6SupportCss=read('src/admin-operations.css')
assert.ok(portalRoutes.includes("import {AdminSupport} from './components/AdminSupport.jsx'")&&!read('src/App.jsx').includes('function AdminSupport(')&&read('src/components/AdminSupport.jsx').includes('export function AdminSupport('),'Admin support inbox must be extracted and imported')
assert.ok(phase6SupportApp.includes('const createTicket=e=>'),'Support desk must allow creating tickets')
assert.ok(phase6SupportApp.includes('admin-support-assignment'),'Support tickets must expose assignee and priority controls')
assert.ok(phase6SupportApp.includes('aria-label="Destek taleplerinde ara"'),'Support search must be accessible')
assert.ok(phase6SupportApp.includes("useSharedAdminData('support',seed)"),'Support tickets must share demo records with the customer portal')
assert.ok(phase6SupportCss.includes('.admin-support-stats')&&phase6SupportCss.includes('@media(max-width:600px){.admin-support-stats'),'Support desk must have responsive metrics and forms')
console.log('Phase 6 support desk regression guards passed.')


// Phase 6 service/product catalog regression guards.
const phase6CatalogApp=read('src/App.jsx')+portalRoutes+read('src/components/AdminCatalog.jsx')
const phase6CatalogCss=read('src/admin-operations.css')
assert.ok(phase6CatalogApp.includes('function AdminCatalog()'),'Service and product catalog module must exist')
assert.ok(phase6CatalogApp.includes("x==='hizmetler'?<AdminCatalog/>"),'Catalog route must render the catalog module')
assert.ok(phase6CatalogApp.includes("useSharedAdminData('catalog',catalogSeed)"),'Catalog entries must persist in shared demo storage')
assert.ok(phase6CatalogApp.includes('toggleVisibility=x=>setItems'),'Catalog publish visibility must be interactive')
assert.ok(phase6CatalogApp.includes('admin-catalog-form-grid'),'Catalog create/edit form must be present')
assert.ok(phase6CatalogCss.includes('.admin-catalog-grid')&&phase6CatalogCss.includes('@media(max-width:600px){.admin-catalog'),'Catalog must have a responsive card layout')
console.log('Phase 6 service/product catalog regression guards passed.')


// Phase 6 editorial content studio regression guards.
const phase6ContentApp=read('src/App.jsx')+portalRoutes
const phase6ContentModule=read('src/components/AdminContentStudio.jsx')
const phase6ContentCss=read('src/admin-operations.css')
assert.ok(phase6ContentModule.includes('export function AdminContentStudio()'),'Editorial content studio must exist')
assert.ok(phase6ContentApp.includes("x==='icerik'?<AdminContentStudio/>"),'Admin content route must render the editorial studio')
assert.ok(phase6ContentModule.includes("useSharedAdminData('posts',postSeed)"),'Posts must persist in shared demo storage')
assert.ok(phase6ContentModule.includes('SEO ayarları')&&phase6ContentModule.includes('Zamanlandı'),'Content editor must support SEO and scheduled status')
assert.ok(phase6ContentModule.includes('setPreview(p)')&&phase6ContentModule.includes('addFormat='),'Content preview and formatting controls must be interactive')
assert.ok(phase6ContentModule.includes("useSharedAdminData('media',mediaSeed)")&&phase6ContentModule.includes('setMediaPicker(true)')&&phase6ContentModule.includes('featuredMediaId'),'Content studio must select and preview media-library cover images')
assert.ok(phase6ContentCss.includes('.admin-content-media-picker')&&phase6ContentCss.includes('@media(max-width:600px){.admin-content-media-picker'),'Content media picker must be responsive')
assert.ok(phase6ContentCss.includes('.admin-content-preview')&&phase6ContentCss.includes('@media(max-width:600px){.admin-content-stats'),'Content editor and preview must be responsive')
console.log('Phase 6 editorial content studio regression guards passed.')


// Phase 6 media library regression guards.
const phase6MediaApp=read('src/App.jsx')+portalRoutes
const phase6MediaModule=read('src/components/AdminMediaLibrary.jsx')
const phase6MediaCss=read('src/admin-operations.css')
assert.ok(phase6MediaModule.includes('export function AdminMediaLibrary()'),'Media library module must exist')
assert.ok(phase6MediaApp.includes("x==='medya'?<AdminMediaLibrary/>"),'Admin media route must render the library')
assert.ok(phase6MediaModule.includes("useSharedAdminData('media',mediaSeed)"),'Media metadata must persist in shared demo storage')
assert.ok(phase6MediaModule.includes('reader.readAsDataURL(file)'),'Image upload must create a local preview')
assert.ok(phase6MediaModule.includes('file.size>800*1024'),'Demo upload size must be bounded')
assert.ok(phase6MediaCss.includes('.admin-media-grid')&&phase6MediaCss.includes('@media(max-width:600px){.admin-media-stats'),'Media library must have responsive grid and filters')
assert.ok(phase6MediaModule.includes("useSharedAdminData('projects',projectSeed)")&&phase6MediaModule.includes("useSharedAdminData('posts',postSeed)")&&phase6MediaModule.includes('linkedProject||linkedPost'),'Media deletion must protect assets linked to projects and content')
console.log('Phase 6 media library regression guards passed.')


// Phase 6 notifications and activity center regression guards.
const phase6ActivityApp=read('src/App.jsx')+portalRoutes+read('src/components/AdminCustomers.jsx')+read('src/components/AdminSupport.jsx')+read('src/components/AdminOffers.jsx')+read('src/components/AdminProjects.jsx')
const phase6ActivityModule=read('src/components/AdminActivityCenter.jsx')
const phase6ActivityCss=read('src/admin-operations.css')
assert.ok(phase6ActivityModule.includes('export function AdminActivityCenter()'),'Activity center module must exist')
assert.ok(phase6ActivityApp.includes("x==='aktivite-merkezi'?<AdminActivityCenter/>"),'Activity center route must render')
assert.ok(phase6ActivityModule.includes("useSharedAdminData('notifications',notificationSeed)"),'Notifications must persist in shared demo storage')
assert.ok(phase6ActivityModule.includes('const markAll=()=>setNotifications'),'Mark-all-read action must be available')
assert.ok(phase6ActivityModule.includes('useState(readNotificationPreferences)')&&phase6ActivityModule.includes('saveNotificationPreferences(next)'),'Versioned notification preferences must persist in demo storage with failure feedback')
const phase6NotificationService=read('src/lib/adminNotificationService.js')
assert.ok(phase6NotificationService.includes('export function addAdminNotification(')&&phase6NotificationService.includes('readNotificationPreferences(store)')&&phase6NotificationService.includes('if(rules[ruleKey]!==false)'),'Versioned notification rules must control locally generated events in the extracted service')
assert.ok(phase6NotificationService.includes("store.setJSON('cw_activity'")&&phase6NotificationService.includes("ruleKey!=='projectUpdates'"),'Rule-aware notifications must also update the activity feed without duplicating project history')
assert.ok(phase6ActivityApp.includes("notify('newCustomer'")&&phase6ActivityApp.includes("notify('projectUpdates'")&&phase6ActivityApp.includes("notify('offerChanges'")&&phase6ActivityApp.includes("notify('supportTickets'"),'Customer, project, offer and support workflows must emit rule-aware notifications')
assert.ok(phase6ActivityCss.includes('.admin-notification-list')&&phase6ActivityCss.includes('@media(max-width:600px){.admin-activity-stats'),'Activity center must be responsive')
console.log('Phase 6 notifications and activity center regression guards passed.')


// Phase 6 admin settings regression guards.
const phase6SettingsApp=read('src/App.jsx')+portalRoutes+read('src/components/AdminSettingsCenter.jsx')
const phase6SettingsCss=read('src/admin-operations.css')
assert.ok(phase6SettingsApp.includes('export function AdminSettingsCenter()'),'Admin settings center module must exist')
assert.ok(phase6SettingsApp.includes("x==='ayarlar'?<AdminSettingsCenter/>"),'Admin settings route must render the settings center')
assert.ok(phase6SettingsApp.includes("useSharedAdminData('adminSettings',adminSettingsSeed)"),'Admin settings must persist in shared demo storage')
assert.ok(phase6SettingsApp.includes('function togglePermission')||phase6SettingsApp.includes('const togglePermission='),'Role permissions must be interactive')
assert.ok(phase6SettingsApp.includes('const addMember=e=>'),'Team management must support adding members')
assert.ok(phase6SettingsApp.includes('prependAdminAudit(s.audit,createAdminAuditEntry('),'Admin changes must append audit events through the shared audit helper')
assert.ok(phase6SettingsCss.includes('.admin-permission-table')&&phase6SettingsCss.includes('@media(max-width:600px){.admin-settings-form'),'Settings, team and permission layouts must be responsive')
console.log('Phase 6 admin settings regression guards passed.')


// Phase 6 route registry and approved brand asset guards.
const phase6Routes=read('src/App.jsx')+portalRoutes+read('src/components/AdminDashboard.jsx')+read('src/components/AdminCustomers.jsx')+read('src/components/AdminSupport.jsx')+read('src/components/PortalLayout.jsx')+read('src/components/AdminActivityCenter.jsx')+read('src/components/AdminMediaLibrary.jsx')+read('src/components/AdminContentStudio.jsx')+read('src/components/AdminCatalog.jsx')+read('src/components/AdminOffers.jsx')+read('src/components/AdminProjects.jsx')+read('src/components/AdminSettingsCenter.jsx')
const phase6RouteChecks=[
  ["/admin/musteriler","Customer management navigation"],
  ["/admin/projeler","Project management navigation"],
  ["/admin/teklifler","Offers and orders navigation"],
  ["/admin/talepler","Support navigation"],
  ["/admin/hizmetler","Catalog navigation"],
  ["/admin/icerik","Content studio navigation"],
  ["/admin/medya","Media library navigation"],
  ["/admin/aktivite-merkezi","Notifications and activity navigation"],
  ["/admin/ayarlar","Admin settings navigation"]
]
for(const [route,label] of phase6RouteChecks)assert.ok(phase6Routes.includes(route),label+" must be reachable from admin navigation")
for(const component of ["AdminDashboard","AdminCustomers","AdminProjects","AdminOffers","AdminSupport","AdminCatalog","AdminContentStudio","AdminMediaLibrary","AdminActivityCenter","AdminSettingsCenter"])assert.ok(phase6Routes.includes("function "+component+"(")||phase6Routes.includes("export function "+component+"("),component+" must be implemented")
assert.ok(fs.existsSync('public/kizil-dev-logo.png'),'Approved kızıl.dev logo asset must exist in the public bundle')
console.log('Phase 6 route registry, module presence and brand asset guards passed.')


// Phase 6 cross-module relationship integrity regression guards.
const relationshipApp=read('src/App.jsx')+read('src/components/AdminCustomers.jsx')+read('src/components/AdminSupport.jsx')+read('src/components/AdminOffers.jsx')+read('src/components/AdminProjects.jsx')+read('src/lib/adminSupport.js')
assert.ok(relationshipApp.includes("const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')"),'New operational records must use active customers only')
assert.ok(relationshipApp.includes("Arşivlenmiş müşteriye yeni proje bağlanamaz."),'Projects must reject new links to archived customers')
assert.ok(relationshipApp.includes("Arşivlenmiş müşteriye yeni teklif bağlanamaz."),'Offers must reject new links to archived customers')
assert.ok(relationshipApp.includes("Arşivlenmiş müşteri için yeni destek talebi açılamaz."),'Support must reject new tickets for archived customers')
assert.ok(relationshipApp.includes("setActivity(list=>[{id:'act-'+Date.now(),title:'Müşteri arşivlendi'")&&relationshipApp.includes("title:'Müşteri yeniden aktifleştirildi'"),'Customer archive and restore actions must be recorded in the shared activity feed')
assert.ok(relationshipApp.includes("c.status!=='Arşivlendi'||c.id===draft.customerId"),'Existing records must retain their archived customer link while new associations are blocked')
console.log('Phase 6 cross-module customer relationship regression guards passed.')


// Phase 6 accepted-offer conversion and cross-record idempotency guards.
const conversionApp=read('src/App.jsx')+read('src/components/AdminSupport.jsx')+read('src/components/AdminOffers.jsx')+read('src/lib/adminNotificationService.js')
assert.ok(conversionApp.includes("const orderId='order-'+o.id"),'Orders must use a deterministic offer-linked identifier')
assert.ok(conversionApp.includes("const projectId='project-offer-'+o.id"),'Projects created from offers must use a deterministic identifier')
assert.ok(conversionApp.includes("list.some(x=>x.offerId===o.id)?list:[order,...list]"),'Order conversion must be idempotent inside the state updater')
assert.ok(conversionApp.includes("list.some(p=>p.offerId===o.id)?list:[project,...list]"),'Project conversion must be idempotent inside the state updater')
assert.ok(conversionApp.includes("offerId:o.id,orderId,name:o.title"),'Projects must retain both source offer and order references')
assert.ok(conversionApp.includes("projectsData.find(p=>p.offerId===o.id)"),'Offer conversion must only reuse projects explicitly linked to that offer')
assert.ok(conversionApp.includes("list.some(item=>item.id==='act-ntf-project-'+o.id)?list:"),'Offer conversion activity must be deduplicated by stable event ID')
assert.ok(conversionApp.includes("projectsData.find(p=>p.customerId===customer.id&&p.status!=='Arşivlendi')?.name||''"),'New support tickets must link to an active customer project only')
assert.ok(conversionApp.includes("if(!existingProject&&(!customer||customer.status==='Arşivlendi'))"),'Archived customers must not produce partial new project conversions')
assert.ok(conversionApp.includes("function addAdminNotification(ruleKey,category,title,detail,link,eventId,{store=localStore}={})")&&conversionApp.includes("prependUniqueRecord(notifications,record)"),'Stable notification IDs must prevent duplicate notifications')
assert.ok(conversionApp.includes("prependUniqueRecord(activities,event)"),'Stable activity IDs must prevent duplicate activity events')
const notificationHelpers=read('src/lib/adminNotifications.js')
assert.ok(notificationHelpers.includes('export function createAdminNotification')&&notificationHelpers.includes('export function createAdminActivity')&&notificationHelpers.includes('export function prependUniqueRecord'),'Admin notification and activity record helpers must remain independently testable')
assert.ok(conversionApp.includes("...new Set([...(c.projects||[]),o.title])"),'Customer project references must not duplicate on offer conversion')
console.log('Phase 6 offer/order/project conversion regression guards passed.')


// Phase 6.11 quote print and contract workflow regression guards.
const commercialApp=read('src/App.jsx')+read('src/components/AdminOffers.jsx')
const commercialCss=read('src/admin-operations.css')
assert.ok(commercialApp.includes('admin-offer-printable')&&commercialApp.includes('window.print()'),'Offer details must provide a print/PDF export view')
assert.ok(commercialApp.includes('admin-offer-print-footnote')&&commercialApp.includes('Resmî sözleşme veya tahsilat belgesi değildir'),'Printed demo offers must disclose their non-legal/demo scope')
assert.ok(commercialApp.includes("const contractStates=['Hazırlanıyor','İmzaya gönderildi','İmzalandı','Gerekli değil']"),'Orders must expose a defined contract lifecycle')
assert.ok(commercialApp.includes('updateContractStatus')&&commercialApp.includes('contractUpdatedAt'),'Contract status changes must persist and receive an update timestamp')
assert.ok(commercialApp.includes('admin-order-contract')&&commercialApp.includes('Sözleşme durumu güncellendi'),'Contract updates must be visible in order management and activity history')
assert.ok(commercialCss.includes('@media print')&&commercialCss.includes('.admin-offer-printable'),'Offer PDF print view must isolate and format the printable document')
console.log('Phase 6.11 quote export and contract tracking regression guards passed.')


// Phase 6.12 dashboard alerts and customer commercial-history guards.
const operationsApp=read('src/App.jsx')+read('src/components/AdminCustomers.jsx')+read('src/components/AdminDashboard.jsx')+read('src/lib/adminDashboard.js')
const operationsCss=read('src/admin-operations.css')
assert.ok(operationsApp.includes('const criticalAlerts=')&&operationsApp.includes('overdueProjects')&&operationsApp.includes('urgentTickets')&&operationsApp.includes('expiredOffers'),'Dashboard must derive overdue project, urgent support and expired offer alerts from shared records')
assert.ok(operationsApp.includes('admin-home-alert-list')&&operationsApp.includes('ATTENTION REQUIRED'),'Dashboard must expose actionable priority alerts')
assert.ok(operationsApp.includes("useSharedAdminData('offers',offerSeed)")&&operationsApp.includes("useSharedAdminData('orders',[])"),'Customer profile must read shared offers and orders')
assert.ok(operationsApp.includes('Teklif geçmişi')&&operationsApp.includes('Sipariş ve sözleşmeler'),'Customer profile must show related commercial history')
assert.ok(operationsCss.includes('.admin-home-alert-list')&&operationsCss.includes('.admin-customer-related-link'),'Dashboard alerts and customer relationship links must be styled')
console.log('Phase 6.12 dashboard alerts and customer commercial-history regression guards passed.')


// Dashboard alert data must be declared in the dashboard's own hook scope.
const dashboardSource=read('src/components/AdminDashboard.jsx').split('export function AdminDashboard(){')[1]+read('src/lib/adminDashboard.js')
assert.ok(dashboardSource.includes("useSharedAdminData('offers',offerSeed)")&&dashboardSource.includes('const expiredOffers=offers.filter'),'Dashboard alert calculations must read the shared offer store in the dashboard scope')
console.log('Phase 6.12 dashboard data-scope regression guard passed.')

const packageCatalogApp=read('src/components/AdminCatalog.jsx')
const packageCatalogCss=read('src/admin-operations.css')
assert.ok(packageCatalogApp.includes('packages:[]')&&packageCatalogApp.includes('Paket seçenekleri'),'Catalog editor must support optional package tiers')
assert.ok(packageCatalogApp.includes('Number.isFinite(Number(fields[1]))')&&packageCatalogApp.includes('fields.length>3'),'Malformed package prices and columns must be rejected')
assert.ok(packageCatalogApp.includes('filter(Boolean),packages}'),'Package variants must persist with catalog records')
assert.ok(packageCatalogApp.includes('item.packages.map((pack,index)'),'Package prices and features must render on catalog cards')
assert.ok(packageCatalogCss.includes('.admin-catalog-package-list'),'Package pricing must have dedicated styles')
console.log('Phase 6.13 catalog package pricing regression guards passed.')

const quoteCatalogApp=read('src/App.jsx')+read('src/components/AdminOffers.jsx')
const quoteCatalogCss=read('src/admin-operations.css')
const offerEditor=quoteCatalogApp.split('export function AdminOffers({notify}){')[1]
assert.ok(offerEditor.includes("useSharedAdminData('catalog',catalogSeed)"),'Offer editor must read the shared service/product catalog')
assert.ok(offerEditor.includes('selectCatalogItem')&&offerEditor.includes('selectCatalogPackage'),'Offer editor must map catalog and package selection into line items')
assert.ok(offerEditor.includes("catalog.filter(x=>x.status==='Yayında')"),'Only published catalog entries may be selected for new quotes')
assert.ok(offerEditor.includes("packageName:packageName||''")&&offerEditor.includes('unitPrice:pack?Number(pack.price)'),'Selected package name and price must be stored in the quote line')
assert.ok(quoteCatalogCss.includes('.admin-offer-item-catalog'),'Catalog selectors must have responsive styling')
console.log('Phase 6.14 catalog-to-quote workflow regression guards passed.')

const editorialEditor=read('src/components/AdminContentStudio.jsx').split('export function AdminContentStudio(){')[1]
assert.ok(editorialEditor.includes('posts.some(post=>post.slug===normalizedSlug&&post.id!==selected?.id)'),'Content editor must prevent duplicate slugs while allowing the current record')
assert.ok(editorialEditor.includes('new Date(draft.scheduleAt).getTime()<=Date.now()'),'Scheduled content must require a future publication date')
assert.ok(editorialEditor.includes('slug:normalizedSlug'),'Saved content must persist its normalized URL slug')
console.log('Phase 6.15 editorial slug and scheduling regression guards passed.')


// Phase 6.16 media usage and team governance regression guards.
const governanceCss=read('src/admin-operations.css')
const mediaModule=read('src/components/AdminMediaLibrary.jsx').split('export function AdminMediaLibrary(){')[1]
const settingsModule=read('src/components/AdminSettingsCenter.jsx').split('export function AdminSettingsCenter(){')[1]
assert.ok(mediaModule.includes('const usageCount=item=>')&&mediaModule.includes("usage==='Kullanımda'")&&mediaModule.includes('usageCount(m)===0'),'Media library must filter assets by cross-module usage')
assert.ok(mediaModule.includes('usageCount(preview)>0')&&mediaModule.includes('disabled={usageCount(preview)>0}'),'Linked media must be protected from deletion in the detail view')
assert.ok(settingsModule.includes('isAdminEmailTaken(email,settings.profile.email,settings.team)')&&read('src/lib/adminSettings.js').includes('normalizeAdminEmail'),'Team creation must reject duplicate email addresses through the shared helper')
assert.ok(settingsModule.includes('Ekip üyesi güncellendi:')&&settingsModule.includes('Yetki matrisi güncellendi:'),'Team role/status and permission changes must be audited')
assert.ok(settingsModule.includes('teamRoleFilter')&&settingsModule.includes('teamQuery'),'Team list must support role and text filters')
assert.ok(governanceCss.includes('.admin-team-filters')&&governanceCss.includes('.admin-media-linked-note'),'Governance and media usage controls must be responsive and styled')
console.log('Phase 6.16 media usage and team governance regression guards passed.')


// Phase 6.17 activity center filtering and empty-state regression guards.
const activityCenter=read('src/components/AdminActivityCenter.jsx')
const activityCenterCss=read('src/admin-operations.css')
assert.ok(activityCenter.includes('const activityRows=activities.filter')&&activityCenter.includes('activityQuery.trim()'),'Activity feed must search across title, detail, actor and category')
assert.ok(activityCenter.includes("activityFilter==='Tümü'||a.category===activityFilter")&&activityCenter.includes('!activityRows.length'),'Activity feed must filter by category and show an empty state')
assert.ok(activityCenter.includes("'Sipariş'")&&activityCenter.includes("'Teklif'"),'Activity and notification filters must include commercial order events')
assert.ok(activityCenter.includes('disabled={unread===0}'),'Mark-all-read action must be disabled when no unread notifications remain')
assert.ok(activityCenterCss.includes('.admin-activity-feed-controls'),'Activity feed controls must have responsive styling')
console.log('Phase 6.17 activity center regression guards passed.')


// Phase 6.18 cross-record commercial integrity regression guards.
const linkedCommercialApp=read('src/App.jsx')+read('src/components/AdminOffers.jsx')
const linkedOfferEditor=linkedCommercialApp.split('const saveOffer=e=>{')[1].split('const updateStatus=')[0]
assert.ok(linkedOfferEditor.includes('const linkedOrder=orders.find(order=>order.offerId===selected.id)')&&linkedOfferEditor.includes('const linkedProject=projectsData.find(project=>project.offerId===selected.id)'),'Offer editing must resolve linked orders and projects by source offer')
assert.ok(linkedOfferEditor.includes('draft.customerId!==selected.customerId')&&linkedOfferEditor.includes('Müşteri bağlantısını değiştirmek için önce ilişkili kayıtları ayrı bir işlemle taşıyın.'),'Converted offers must not silently change their customer relationship')
assert.ok(linkedOfferEditor.includes('title:record.title,total:total(record)')&&linkedOfferEditor.includes('name:record.title,client:linkedCustomer.name'),'Offer title and total changes must synchronize linked order and project records')
assert.ok(linkedOfferEditor.includes('customer.projects')&&linkedOfferEditor.includes('Teklif bağlantıları eşitlendi'),'Linked project names must update the customer relationship list and audit feed')
console.log('Phase 6.18 commercial relationship integrity regression guards passed.')


// Shared page loading component extraction guards.
const pageSkeletonApp=read('src/App.jsx')
const pageSkeletonModule=read('src/components/PageSkeleton.js')
assert.ok(pageSkeletonApp.includes("import {PageSkeleton} from './components/PageSkeleton.js'"),'App must use the shared page loading component')
assert.ok(!pageSkeletonApp.includes('function PageSkeleton('),'Page loading component must not be duplicated in App.jsx')
for(const token of ["role:'status'","'aria-label':'Sayfa içeriği yükleniyor'",'skeleton-kicker','skeleton-title','skeleton-copy','skeleton-grid','İçerik yükleniyor...'])assert.ok(pageSkeletonModule.includes(token),'Page loading component must preserve '+token)
console.log('Page loading component extraction and accessibility guards passed.')


// Not-found page extraction guards.
const notFoundApp=read('src/PublicRoutes.jsx')
const notFoundModule=read('src/components/NotFound.jsx')
assert.ok(notFoundApp.includes("import {NotFound} from './components/NotFound.jsx'"),'App must use the extracted not-found page')
assert.ok(!notFoundApp.includes('function NotFound('),'Not-found page must not be duplicated in App.jsx')
for(const token of ['className="not-found"','PAGE NOT FOUND','Bu sayfayı bulamadık.','Ana sayfaya dön'])assert.ok(notFoundModule.includes(token),'Not-found page must preserve '+token)
console.log('Not-found page extraction guards passed.')


// Admin dashboard route and standalone stat component guards.
const statApp=read('src/App.jsx')
const statModule=read('src/components/Stat.jsx')
assert.ok(portalRoutes.includes('<Route path="/admin" element={<AdminDashboard/>}/>'),'Admin route must render the dedicated AdminDashboard directly')
assert.ok(!statApp.includes('function Dashboard(')&&!statApp.includes("import {Stat} from './components/Stat.jsx'"),'Unused legacy dashboard wrapper and stat import must not remain in App.jsx')
for(const token of ['className="stat-card"','className="stat-top"','className="stat-change"','<Icon size={18}/>'])assert.ok(statModule.includes(token),'Stat component must preserve '+token)
console.log('Admin dashboard route cleanup and stat component guards passed.')


// Animated site loader extraction guards.
const loaderApp=read('src/App.jsx')
const loaderModule=read('src/components/SiteLoader.jsx')
assert.ok(loaderApp.includes("import {SiteLoader} from './components/SiteLoader.jsx'"),'App must use the extracted site loader')
assert.ok(!loaderApp.includes('function SiteLoader('),'Site loader must not be duplicated in App.jsx')
for(const token of ['role="status"','aria-label="kızıl.dev yükleniyor"','aria-live="polite"','loader-progress','loader-signature'])assert.ok(loaderModule.includes(token),'Site loader must preserve '+token)
console.log('Site loader extraction guards passed.')


// Global command menu extraction guards.
const commandMenuApp=read('src/App.jsx')
const commandMenuModule=read('src/components/GlobalCommandMenu.jsx')
assert.ok(commandMenuApp.includes("import {GlobalCommandMenu} from './components/GlobalCommandMenu.jsx'"),'App must use the extracted global command menu')
assert.ok(!commandMenuApp.includes('function GlobalCommandMenu('),'Global command menu must not be duplicated in App.jsx')
for(const token of ['export function GlobalCommandMenu(','role="dialog"','aria-modal="true"','aria-labelledby="command-title"','role="listbox"','role="option"',"e.key.toLowerCase()==='k'","'kizil:open-search'",'previous?.focus?.()'])assert.ok(commandMenuModule.includes(token),'Global command menu must preserve '+token)
for(const route of ["to:'/'","to:'/hizmetler'","to:'/cozumler'","to:'/urunler'","to:'/hakkimizda'","to:'/iletisim'","to:'/destek'","to:'/giris'","to:'/admin-giris'"])assert.ok(commandMenuModule.includes(route),'Command navigation must preserve '+route)
console.log('Global command menu extraction, navigation and accessibility guards passed.')


// Back-to-top control extraction guards.
const backToTopApp=read('src/App.jsx')
const backToTopModule=read('src/components/BackToTop.jsx')
assert.ok(backToTopApp.includes("import {BackToTop} from './components/BackToTop.jsx'"),'App must use the extracted back-to-top control')
assert.ok(!backToTopApp.includes('function BackToTop('),'Back-to-top control must not be duplicated in App.jsx')
for(const token of ['window.scrollY>650',"addEventListener('scroll',update,{passive:true})","removeEventListener('scroll',update)","window.scrollTo({top:0,behavior:'smooth'})",'aria-label="Yukarı çık"'])assert.ok(backToTopModule.includes(token),'Back-to-top control must preserve '+token)
console.log('Back-to-top extraction and scroll lifecycle guards passed.')


// Custom cursor extraction and accessibility guards.
const customCursorApp=read('src/App.jsx')
const customCursorModule=read('src/components/CustomCursor.jsx')
assert.ok(customCursorApp.includes("import {CustomCursor} from './components/CustomCursor.jsx'"),'App must use the extracted custom cursor')
assert.ok(!customCursorApp.includes('function CustomCursor('),'CustomCursor must not be duplicated in App.jsx')
for(const token of ["'(pointer:fine)'","'(prefers-reduced-motion: reduce)'",'window.requestAnimationFrame','window.cancelAnimationFrame','--cursor-x','--cursor-y','aria-hidden="true"'])assert.ok(customCursorModule.includes(token),'CustomCursor must preserve '+token)
console.log('Custom cursor extraction and preference guards passed.')


// MediaLightbox extraction, interaction and focus lifecycle guards.
const mediaLightboxApp=read('src/App.jsx')
const mediaLightboxModule=read('src/components/MediaLightbox.jsx')
assert.ok(mediaLightboxApp.includes("import {MediaLightbox} from './components/MediaLightbox.jsx'"),'App must import MediaLightbox')
assert.ok(mediaLightboxApp.includes('<MediaLightbox/>'),'App must render MediaLightbox')
assert.ok(!mediaLightboxApp.includes('function MediaLightbox('),'MediaLightbox must not be duplicated in App.jsx')
for(const token of ['role="dialog"','aria-modal="true"','previous?.focus?.()','document.body.style.overflow','e.key===\'Escape\''])assert.ok(mediaLightboxModule.includes(token),'MediaLightbox must preserve '+token)
console.log('MediaLightbox extraction and accessibility guards passed.')


// ScrollProgress extraction, scroll lifecycle and accessibility guards.
const scrollProgressApp=read('src/App.jsx')
const scrollProgressModule=read('src/components/ScrollProgress.jsx')
assert.ok(scrollProgressApp.includes("import {ScrollProgress} from './components/ScrollProgress.jsx'"),'App must import ScrollProgress')
assert.ok(scrollProgressApp.includes('<ScrollProgress/>'),'App must render ScrollProgress')
assert.ok(!scrollProgressApp.includes('function ScrollProgress('),'ScrollProgress must not be duplicated in App.jsx')
for(const token of ['role="progressbar"','aria-valuemin={0}','aria-valuemax={100}','new MutationObserver(collect)','observer.disconnect()'])assert.ok(scrollProgressModule.includes(token),'ScrollProgress must preserve '+token)
console.log('ScrollProgress extraction and lifecycle guards passed.')

 
// Shared portal Modal extraction and interaction guards.
const modalApp=read('src/components/DataPage.jsx')
const modalModule=read('src/components/Modal.jsx')
assert.ok(modalApp.includes("import {Modal} from './Modal.jsx'"),'DataPage must import the shared portal Modal')
assert.ok(!modalApp.includes('function Modal('),'Modal must not remain inline in App.jsx')
for(const token of ["role='dialog'",'role={role}','aria-modal="true"','aria-labelledby={titleId}',"event.key==='Escape'","event.key!=='Tab'","previous?.focus?.({preventScroll:true})","removeEventListener('keydown',onKeyDown)"])assert.ok(modalModule.includes(token),'Modal must preserve '+token)
assert.ok(modalModule.includes('dialog?.focus({preventScroll:true})')&&modalModule.includes('last.focus({preventScroll:true})')&&modalModule.includes('first.focus({preventScroll:true})'),'Modal must trap keyboard focus and establish initial focus')
assert.ok(read('src/components/PortalLayout.jsx').includes('id="main-content"'),'Portal main content must be a skip-link target')
console.log('Shared portal Modal extraction and interaction guards passed.')


// AppErrorBoundary extraction and recovery UI guards.
const errorBoundaryApp=read('src/App.jsx')
const errorBoundaryModule=read('src/components/AppErrorBoundary.jsx')
assert.ok(errorBoundaryApp.includes("import {AppErrorBoundary} from './components/AppErrorBoundary.jsx'"),'App must import AppErrorBoundary')
assert.ok(errorBoundaryApp.includes('<AppErrorBoundary>'),'App must wrap route content in AppErrorBoundary')
assert.ok(!errorBoundaryApp.includes('class AppErrorBoundary extends React.Component'),'AppErrorBoundary must not remain inline')
for(const token of ['static getDerivedStateFromError()','componentDidCatch(error)','role="alert"','window.location.reload()'])assert.ok(errorBoundaryModule.includes(token),'AppErrorBoundary must preserve '+token)
console.log('AppErrorBoundary extraction and recovery guards passed.')

 
// Public Support and Legal page extraction guards.
const supportApp=read('src/PublicRoutes.jsx')
const supportModule=read('src/components/Support.jsx')
assert.ok(supportApp.includes("import {Support} from './components/Support.jsx'"),'App must import the extracted Support page')
assert.ok(supportApp.includes('<Route path="/destek" element={<Support/>}/>'),'Support route must render the extracted page')
assert.ok(!supportApp.includes('function Support('),'Support page must not remain inline in App.jsx')
for(const token of ['SUPPORT / KNOWLEDGE BASE','FREQUENTLY ASKED QUESTIONS','aria-expanded={open===i}','/iletisim','/giris'])assert.ok(supportModule.includes(token),'Support page must preserve '+token)
const legalApp=read('src/PublicRoutes.jsx')
const legalModule=read('src/components/Legal.jsx')
assert.ok(legalApp.includes("import {Legal} from './components/Legal.jsx'"),'App must import the extracted Legal page')
assert.ok(!legalApp.includes('function Legal('),'Legal page must not remain inline in App.jsx')
for(const token of ['privacy:','kvkk:','cookies:','terms:','phase2-legal-content','Yayına hazırlık taslağı'])assert.ok(legalModule.includes(token),'Legal page must preserve '+token)
console.log('Public Support and Legal page extraction guards passed.')

 
// Customer settings page extraction guards.
const settingsPageApp=read('src/components/DataPage.jsx')
const settingsPageModule=read('src/components/SettingsPage.jsx')
assert.ok(settingsPageApp.includes("import {SettingsPage} from './SettingsPage.jsx'"),'DataPage must import the extracted SettingsPage')
assert.ok(!settingsPageApp.includes('function SettingsPage('),'SettingsPage must not remain inline in App.jsx')
for(const token of ['kizil_demo_profile','sessionStore.getJSON','sessionStore.setJSON','Gerçek hesap ve şifre yönetimi backend gerektirir.','type="password"'])assert.ok(settingsPageModule.includes(token),'SettingsPage must preserve '+token)
console.log('Customer SettingsPage extraction and demo-storage guards passed.')

 
// Homepage ScrollStory and ProductCard extraction guards.
const storyApp=read('src/pages/Home.jsx')
const storyModule=read('src/components/ScrollStory.jsx')
assert.ok(storyApp.includes("import {ScrollStory} from '../components/ScrollStory.jsx'"),'Home must import ScrollStory')
assert.ok(read('src/pages/Home.jsx').includes('<ScrollStory/>'),'Home must render ScrollStory')
assert.ok(!storyApp.includes('function ScrollStory('),'ScrollStory must not remain inline in App.jsx')
for(const token of ['FROM IDEA TO IMPACT','OUR PROCESS','story-step','story-progress-track'])assert.ok(storyModule.includes(token),'ScrollStory must preserve '+token)
const productCardApp=read('src/pages/Home.jsx')
const productCardModule=read('src/components/ProductCard.jsx')
assert.ok(productCardApp.includes("import {ProductCard} from '../components/ProductCard.jsx'"),'Home must import ProductCard')
assert.ok(read('src/pages/Home.jsx').includes('<ProductCard p={p}'),'Home must render ProductCard')
assert.ok(!productCardApp.includes('function ProductCard('),'ProductCard must not remain inline in App.jsx')
for(const token of ['premium-product-card','product-art','p.features.map','to="/urunler"','FIELD OPERATIONS'])assert.ok(productCardModule.includes(token),'ProductCard must preserve '+token)
console.log('Homepage ScrollStory and ProductCard extraction guards passed.')

 
// Homepage ProductPreview extraction guards.
const productPreviewApp=read('src/pages/Home.jsx')
const productPreviewModule=read('src/components/ProductPreview.jsx')
assert.ok(productPreviewApp.includes("import {ProductPreview} from '../components/ProductPreview.jsx'"),'Home must import ProductPreview')
assert.ok(read('src/pages/Home.jsx').includes('<ProductPreview/>'),'Home must render ProductPreview')
assert.ok(!productPreviewApp.includes('function ProductPreview('),'ProductPreview must not remain inline in App.jsx')
for(const token of ['SAHALINK / PRODUCT EXPERIENCE','preview-saha','Haftalık performans','Son aktiviteler','INTERACTIVE PRODUCT CONCEPT'])assert.ok(productPreviewModule.includes(token),'ProductPreview must preserve '+token)
console.log('Homepage ProductPreview extraction guards passed.')

 
// Home page extraction and route guards.
const homeApp=read('src/PublicRoutes.jsx')
const homeModule=read('src/pages/Home.jsx')
assert.ok(homeApp.includes("import {Home} from './pages/Home.jsx'"),'App must import the extracted Home page')
assert.ok(homeApp.includes('<Route path="/" element={<Home/>}/>'),'Root route must render Home')
assert.ok(!homeApp.includes('function Home('),'Home must not remain inline in App.jsx')
for(const token of ['INDEPENDENT DIGITAL STUDIO','OUR MANIFESTO','hizmet-ekosistemi','digital-universe','ProductPreview','ProductCard','ScrollStory'])assert.ok(homeModule.includes(token),'Home page must preserve '+token)
console.log('Home page extraction and route/content guards passed.')

 
// Services page extraction and interaction guards.
const servicesApp=read('src/PublicRoutes.jsx')
const servicesModule=read('src/pages/Services.jsx')
assert.ok(servicesApp.includes("import {Services} from './pages/Services.jsx'"),'App must import the extracted Services page')
assert.ok(servicesApp.includes('<Route path="/hizmetler" element={<Services/>}/>'),'Services route must render the extracted page')
assert.ok(!servicesApp.includes('function Services('),'Services must not remain inline in App.jsx')
for(const token of ['serviceDetails','setActive','active===i','PageShell','Process','ArrowUpRight'])assert.ok(servicesModule.includes(token),'Services page must preserve '+token)
console.log('Services page extraction and interaction guards passed.')

 
// Solutions page extraction and use-case interaction guards.
const solutionsApp=read('src/PublicRoutes.jsx')
const solutionsModule=read('src/pages/Solutions.jsx')
assert.ok(solutionsApp.includes("import {Solutions} from './pages/Solutions.jsx'"),'App must import the extracted Solutions page')
assert.ok(solutionsApp.includes('<Route path="/cozumler" element={<Solutions/>}/>'),'Solutions route must render the extracted page')
assert.ok(!solutionsApp.includes('function Solutions('),'Solutions must not remain inline in App.jsx')
for(const token of ['const cases=','setActive','active===i','THE BUSINESS CHALLENGE','OUR APPROACH','current.steps.map'])assert.ok(solutionsModule.includes(token),'Solutions page must preserve '+token)
console.log('Solutions page extraction and interaction guards passed.')

 
// Products page extraction and SahaLink presentation guards.
const productsApp=read('src/PublicRoutes.jsx')
const productsModule=read('src/pages/Products.jsx')
assert.ok(productsApp.includes("import {Products} from './pages/Products.jsx'"),'App must import the extracted Products page')
assert.ok(productsApp.includes('<Route path="/urunler" element={<Products/>}/>'),'Products route must render the extracted page')
assert.ok(!productsApp.includes('function Products('),'Products must not remain inline in App.jsx')
for(const token of ['SahaLink','phase2-product-hero','phase2-product-feature-grid','SahaLink Intelligence','products[0]'])assert.ok(productsModule.includes(token),'Products page must preserve '+token)
console.log('Products page extraction and SahaLink presentation guards passed.')

 
// About page extraction and principle content guards.
const aboutApp=read('src/PublicRoutes.jsx')
const aboutModule=read('src/pages/About.jsx')
assert.ok(aboutApp.includes("import {About} from './pages/About.jsx'"),'App must import the extracted About page')
assert.ok(aboutApp.includes('<Route path="/hakkimizda" element={<About/>}/>'),'About route must render the extracted page')
assert.ok(!aboutApp.includes('function About('),'About must not remain inline in App.jsx')
for(const token of ['OUR PRINCIPLES','Önce anlamak','Sade tasarlamak','Sağlam inşa etmek','Birlikte geliştirmek','phase2-model-stack'])assert.ok(aboutModule.includes(token),'About page must preserve '+token)
console.log('About page extraction and principle guards passed.')

 
// Contact page extraction, validation and demo boundary guards.
const contactApp=read('src/PublicRoutes.jsx')
const contactModule=read('src/pages/Contact.jsx')
assert.ok(contactApp.includes("const Contact=lazy(()=>import('./pages/Contact.jsx')"),'Public route registry must lazy-load the extracted Contact page')
assert.ok(contactApp.includes('<Route path="/iletisim" element={<Contact/>}/>'),'Contact route must render the extracted page')
assert.ok(!contactApp.includes('function Contact('),'Contact must not remain inline in App.jsx')
for(const token of ['reportValidity()','minLength="20"','maxLength="2000"','autoComplete="email"','Talebiniz hazır.','frontend prototipidir','KVKK aydınlatma metni'])assert.ok(contactModule.includes(token),'Contact page must preserve '+token)
console.log('Contact page extraction and form safety guards passed.')

 
// Auth demo page extraction and non-production access guards.
const authApp=read('src/PublicRoutes.jsx')
const authModule=read('src/pages/Auth.jsx')
assert.ok(authApp.includes("import {Auth} from './pages/Auth.jsx'"),'App must import the extracted Auth page')
assert.ok(!authApp.includes('function Auth('),'Auth must not remain inline in App.jsx')
assert.ok(authApp.includes("path=\"/giris\" element={<Auth onAuthorized="),'Client demo route must retain its authorization callback')
assert.ok(authApp.includes("path=\"/admin-giris\" element={<Auth admin onAuthorized="),'Admin demo route must retain its authorization callback')
for(const token of ['sessionStore.setItem(roleKey,\'1\')','onAuthorized?.()','Sunucu doğrulaması yapılmaz','Girilen e-posta ve şifre doğrulanmaz','useNavigate'])assert.ok(authModule.includes(token),'Auth must preserve '+token)
console.log('Auth demo page extraction and access boundary guards passed.')

 
// Demo ContentManager extraction and local-only editing guards.
const contentManagerApp=read('src/components/DataPage.jsx')
const contentManagerModule=read('src/components/ContentManager.jsx')
assert.ok(contentManagerApp.includes("import {ContentManager} from './ContentManager.jsx'"),'DataPage must import the extracted ContentManager')
assert.ok(!contentManagerApp.includes('function ContentManager('),'ContentManager must not remain inline in DataPage.jsx')
for(const token of ['Bu liste yalnızca demo oturumunda tutulur','setItems','draft.title.trim()','draft.description.trim()','<Modal title="İçerik düzenle"'])assert.ok(contentManagerModule.includes(token),'ContentManager must preserve '+token)
console.log('ContentManager extraction and demo-local editing guards passed.')

// Generic data-page extraction and demo-only table interactions.
const dataPageApp=read('src/App.jsx')+portalRoutes
const dataPageModule=read('src/components/DataPage.jsx')
assert.ok(portalRoutes.includes("import {DataPage} from './components/DataPage.jsx'"),'App must import the extracted DataPage')
assert.ok(!dataPageApp.includes('function DataPage(')&&!dataPageApp.includes('function downloadDemoFile('),'DataPage and demo downloads must not remain inline in App.jsx')
for(const token of ['export function DataPage({type,admin=false})','useLocation()','aria-label={`${title} listesinde ara`}','<Modal title={selectedRecord?','URL.createObjectURL','<ContentManager/>'])assert.ok(dataPageModule.includes(token),'DataPage must preserve '+token)
console.log('DataPage extraction and demo table interaction guards passed.')


// PortalLayout extraction, navigation, demo-session and accessibility guards.
const portalLayoutApp=read('src/App.jsx')
const portalLayoutModule=read('src/components/PortalLayout.jsx')
assert.ok(portalLayoutApp.includes("import {PortalLayout} from './components/PortalLayout.jsx'"),'App must import PortalLayout')
assert.ok(portalLayoutApp.includes('<PortalLayout admin={admin}>'),'Portal routes must render the extracted PortalLayout')
assert.ok(!portalLayoutApp.includes('function PortalLayout('),'PortalLayout must not remain inline in App.jsx')
for(const token of ['export function PortalLayout','useNavigate','sessionStore.removeItem','kizil_demo_admin','kizil_demo_client','aria-label={admin?"Yönetim menüsü":"Müşteri paneli menüsü"}','aria-expanded={notifications}','aria-haspopup="true"','demo-workspace-notice','portal-footer','sideItems'])assert.ok(portalLayoutModule.includes(token),'PortalLayout must preserve '+token)
console.log('PortalLayout extraction, navigation, demo-session and accessibility guards passed.')

const siteLoaderHook=read('src/hooks/useSiteLoader.js')
assert.ok(app.includes("import {useSiteLoader} from './hooks/useSiteLoader.js'")&&app.includes('const {loading,exiting}=useSiteLoader()'),'App must delegate loader state and lifecycle to the site loader hook')
assert.ok(!app.includes('window.setTimeout(()=>setExiting(true),3900)'),'Loader timers must not remain inline in App.jsx')
assert.ok(siteLoaderHook.includes('windowRef.setTimeout(onExit,3900)')&&siteLoaderHook.includes('windowRef.setTimeout(onDone,4550)')&&siteLoaderHook.includes('windowRef.clearTimeout(exitTimer)')&&siteLoaderHook.includes('windowRef.clearTimeout(doneTimer)'),'Site loader hook must preserve timer timing and cleanup')
console.log('Site loader extraction and timer lifecycle guards passed.')

const portalAccessHook=read('src/hooks/usePortalAccess.js')
const portalAccessApp=read('src/App.jsx')+read('src/PublicRoutes.jsx')
assert.ok(portalAccessApp.includes("import {usePortalAccess} from './hooks/usePortalAccess.js'")&&portalAccessApp.includes('usePortalAccess(loc.pathname)'),'App must delegate portal route and demo authorization state to the portal access hook')
assert.ok(!portalAccessApp.includes('sessionStore')&&!portalAccessApp.includes('setDemoFallback'),'App must not own portal session reads or demo fallback state')
assert.ok(portalAccessApp.includes("authorizeDemo('client')")&&portalAccessApp.includes("authorizeDemo('admin')"),'Both demo entry points must authorize through the portal access hook')
for(const token of ['getPortalRouteState','isDemoPortalAuthorized','kizil_demo_admin','kizil_demo_client','storage.getItem'])assert.ok(portalAccessHook.includes(token),'Portal access hook must preserve '+token)
console.log('Portal access extraction, role isolation and storage fallback guards passed.')

 
// Phase 8 technology glossary route, data and safe interaction guards.
const glossaryRouteSource=read('src/PublicRoutes.jsx')
const glossaryPageSource=read('src/pages/TechnologyGlossary.jsx')
const glossaryDataSource=read('src/lib/glossaryTerms.js')
assert.ok(glossaryRouteSource.includes("const TechnologyGlossary=lazy(()=>import('./pages/TechnologyGlossary.jsx')")&&glossaryRouteSource.includes('<Route path="/teknoloji-sozlugu" element={<TechnologyGlossary/>}/>'),'Technology glossary must be registered as a public route')
assert.ok(glossaryPageSource.includes('aria-label="Teknoloji sözlüğünde ara"')&&glossaryPageSource.includes('aria-label="Alfabetik filtre"')&&glossaryPageSource.includes('aria-label="Sözlük kategorileri"'),'Glossary search and filters must be accessible')
assert.ok(glossaryDataSource.includes('export const glossaryTerms=')&&glossaryDataSource.includes('export function getGlossaryTerm(term)'),'Glossary terms must use a structured local dataset')
assert.ok(!glossaryPageSource.includes('dangerouslySetInnerHTML')&&!glossaryPageSource.includes('innerHTML')&&!glossaryPageSource.includes('eval('),'Glossary must not use unsafe HTML injection or dynamic execution')
console.log('Phase 8 technology glossary route, dataset and accessibility guards passed.')


// Phase 8 FAQ center route, content, accessible filtering and accordion guards.
const faqRouteSource=read('src/PublicRoutes.jsx')
const faqPageSource=read('src/pages/FAQCenter.jsx')
const faqDataSource=read('src/lib/faqItems.js')
assert.ok(faqRouteSource.includes("const FAQCenter=lazy(()=>import('./pages/FAQCenter.jsx')")&&faqRouteSource.includes('<Route path="/sss" element={<FAQCenter/>}/>'),'FAQ center must be registered as a lazy public route')
assert.ok(faqPageSource.includes('aria-label="SSS kategorileri"')&&faqPageSource.includes('aria-label="Sık sorulan sorularda ara"')&&faqPageSource.includes('aria-expanded={isOpen}')&&faqPageSource.includes('aria-controls={panelId}'),'FAQ filters and accordion must be accessible')
assert.ok(faqDataSource.includes('export const faqItems=')&&faqDataSource.includes('export function getFaqItem(id)'),'FAQ must use structured local content')
assert.ok(!faqPageSource.includes('dangerouslySetInnerHTML')&&!faqPageSource.includes('innerHTML')&&!faqPageSource.includes('eval('),'FAQ must not use unsafe HTML injection or dynamic execution')
console.log('Phase 8 FAQ center route, structured content and accessibility guards passed.')


// Phase 8 case studies must remain explicitly illustrative; no invented testimonials.
const caseRouteSource=read('src/PublicRoutes.jsx')
const casePageSource=read('src/pages/CaseStudies.jsx')
const caseDataSource=read('src/lib/caseStudies.js')
assert.ok(caseRouteSource.includes("const CaseStudies=lazy(()=>import('./pages/CaseStudies.jsx')")&&caseRouteSource.includes('<Route path="/referanslar" element={<CaseStudies/>}/>')&&caseRouteSource.includes('<Route path="/referanslar/:slug" element={<CaseStudies/>}/>'),'Case study hub and detail routes must be registered')
assert.ok(casePageSource.includes('Gerçek müşteri projesi')&&casePageSource.includes('ölçülmüş sonuç')&&casePageSource.includes('role="note"'),'Case studies must disclose illustrative content')
assert.ok(caseDataSource.includes("type:'Konsept ürün senaryosu'")&&caseDataSource.includes('export function getCaseStudy'),'Case study data must be structured and labeled as concepts')
assert.ok(!casePageSource.includes('dangerouslySetInnerHTML')&&!casePageSource.includes('innerHTML')&&!casePageSource.includes('eval('),'Case study page must not use unsafe HTML or dynamic execution')
console.log('Phase 8 case study disclosure and route guards passed.')


const companyDocuments=read('src/pages/CompanyDocuments.jsx')
const companyHtml=read('public/dokumanlar/kizil-dev-kurumsal-tanitim.html')
const companyMarkdown=read('public/dokumanlar/kizil-dev-kurumsal-tanitim.md')
assert.ok(publicRoutes.includes("const CompanyDocuments=lazy(()=>import('./pages/CompanyDocuments.jsx')")&&publicRoutes.includes('<Route path="/dokumanlar" element={<CompanyDocuments/>}/>'),'Company documents must be a lazy-loaded public route')
assert.ok(companyDocuments.includes('/dokumanlar/kizil-dev-kurumsal-tanitim.html')&&companyDocuments.includes('/dokumanlar/kizil-dev-kurumsal-tanitim.md'),'Company document cards must link to the committed static assets')
assert.ok(companyHtml.includes('@media print')&&companyHtml.includes('<html lang="tr">'),'Corporate HTML must be Turkish and print-ready')
assert.ok(companyMarkdown.includes('# kızıl.dev — Kurumsal Tanıtım'),'Corporate Markdown document must include the complete profile')
assert.ok(!companyDocuments.includes('dangerouslySetInnerHTML')&&!companyDocuments.includes('innerHTML')&&!companyDocuments.includes('eval('),'Company document hub must not use unsafe HTML injection or dynamic execution')
console.log('Phase 8 corporate document guard passed: lazy route, committed assets, print layout and safe rendering.')



const socialHook=read('src/hooks/useRouteMetadata.js')
const socialPrerender=read('scripts/prerender-social.mjs')
const socialIndex=read('index.html')
assert.ok(socialHook.includes('og:image')&&socialHook.includes('twitter:card')&&socialHook.includes('og:type'),'Route metadata hook must update Open Graph and Twitter Card fields')
assert.ok(socialPrerender.includes('blogArticles')&&socialPrerender.includes('sectorSolutions')&&socialPrerender.includes('caseStudies'),'Social prerender must emit known dynamic article, sector and case-study routes')
assert.ok(socialPrerender.includes('writeFileSync')&&socialPrerender.includes('dist'),'Social metadata must be emitted as static HTML for crawlers without JavaScript execution')
assert.ok(socialIndex.includes('property="og:image"')&&socialIndex.includes('name="twitter:card"')&&socialIndex.includes('rel="canonical"'),'Root document must contain complete social metadata and canonical URL')
assert.ok(dependencyMeta.scripts.build.includes('prerender-social.mjs'),'Production build must run social metadata prerendering')
console.log('Social preview guard passed: OG/Twitter metadata, crawler-readable static routes and production build integration.')


const contactForm=read('src/pages/Contact.jsx')
const phase3Forms=read('src/Phase3.jsx')
assert.ok(contactForm.includes('<fieldset className="phase2-form-group">')&&contactForm.includes('aria-live="polite"')&&contactForm.includes('reportValidity()'),'Contact form must group fields and expose accessible validation feedback')
const quoteStart=phase3Forms.indexOf('export function QuoteConfigurator()')
const quoteEnd=phase3Forms.indexOf('export function EfficiencyCalculator()',quoteStart)
const quoteForm=phase3Forms.slice(quoteStart,quoteEnd)
assert.ok(quoteForm.includes('type="email"')&&quoteForm.includes('minLength="20"')&&quoteForm.includes('role="status"'),'Quote form must validate contact details and announce its summary')
assert.ok(quoteForm.includes('herhangi bir API, e-posta veya veritabanına gönderilmez'),'Quote form must clearly disclose frontend-only behavior')
console.log('Contact/quote form guard passed: grouped fields, validation, live feedback and no fake submission.')


const demoBookingSource=read('src/pages/DemoBooking.jsx')
assert.ok(publicRoutes.includes("const DemoBooking=lazy(()=>import('./pages/DemoBooking.jsx')")&&publicRoutes.includes('<Route path="/demo-randevu" element={<DemoBooking/>}/>'),'Demo booking must be a lazy-loaded public route')
assert.ok(demoBookingSource.includes('timeSlots.map')&&demoBookingSource.includes('Hafta içi bir gün seçin')&&demoBookingSource.includes('Geçmiş bir tarih seçilemez'),'Demo booking must provide date and weekday-aware time selection')
assert.ok(demoBookingSource.includes('Geçerli bir e-posta adresi girin')&&demoBookingSource.includes('role="alert"')&&demoBookingSource.includes('role="status"'),'Demo booking must validate email and expose accessible feedback')
assert.ok(demoBookingSource.includes('Takvime kayıt yapılmadı')&&demoBookingSource.includes('kişisel verileri sunucuya göndermez'),'Demo booking must disclose that it does not create a real reservation or send data')
console.log('Demo booking guard passed: date/time/topic flow, email validation, accessible feedback and frontend-only boundary.')


const seoGenerator=read('scripts/generate-seo-assets.mjs')
const robotsAsset=read('public/robots.txt')
const sitemapAsset=read('public/sitemap.xml')
const seoRouteMetadataHook=read('src/hooks/useRouteMetadata.js')
assert.ok(dependencyMeta.scripts.build.startsWith('node scripts/generate-seo-assets.mjs && vite build'),'Production build must generate technical SEO assets before Vite copies public files')
assert.ok(robotsAsset.includes('Sitemap: https://kizil.dev/sitemap.xml')&&!robotsAsset.includes('pages.dev'),'robots.txt must point to the canonical production sitemap')
assert.ok(sitemapAsset.includes('https://kizil.dev/blog/dijital-urun-dogru-soruyla-baslar')&&sitemapAsset.includes('https://kizil.dev/demo-randevu'),'Sitemap must include current editorial and conversion routes')
for(const privatePath of ['/giris','/admin-giris','/admin','/panel'])assert.ok(!sitemapAsset.includes('https://kizil.dev'+privatePath),'Sitemap must exclude private route '+privatePath)
assert.ok(seoGenerator.includes('blogArticles')&&seoGenerator.includes('sectorSolutions')&&seoGenerator.includes('caseStudies')&&seoGenerator.includes('writeFileSync'),'SEO generator must include dynamic editorial routes and emit static assets')
assert.ok(seoRouteMetadataHook.includes("pathname==='/giris'")&&seoRouteMetadataHook.includes("'noindex,nofollow'"),'Customer sign-in and private routes must receive noindex metadata')
for(const privatePath of ['/giris','/admin*','/panel*'])assert.ok(hostingHeaders.includes(privatePath),'Missing private-route X-Robots policy for '+privatePath)
console.log('Technical SEO guard passed: canonical sitemap, robots policy, dynamic routes and private-route noindex headers.')



const structuredDataSource=read('src/lib/structuredData.js')
const schemaPrerender=read('scripts/prerender-social.mjs')
assert.ok(structuredDataSource.includes("'@type':'Organization'")&&structuredDataSource.includes("'@type':'BreadcrumbList'")&&structuredDataSource.includes("'@type':'Article'"),'Structured data must define Organization, BreadcrumbList and Article schemas')
assert.ok(schemaPrerender.includes('getStructuredData')&&schemaPrerender.includes('application/ld+json')&&schemaPrerender.includes("replaceAll('<','\\\\u003c')"),'Public HTML prerender must safely serialize JSON-LD schema data')
console.log('Schema.org guard passed: Organization, Article, BreadcrumbList and crawler-readable JSON-LD output.')


const blogTaxonomySource=read('src/lib/blogTaxonomy.js')
const blogCollectionPage=read('src/pages/BlogCollection.jsx')
const blogHomePage=read('src/pages/BlogHome.jsx')
const blogArticlePage=read('src/pages/BlogArticle.jsx')
const taxonomyRoutes=read('src/PublicRoutes.jsx')
const taxonomyPrerender=read('scripts/prerender-social.mjs')
assert.ok(taxonomyRoutes.includes("const BlogCollection=lazy(()=>import('./pages/BlogCollection.jsx')")&&taxonomyRoutes.includes('<Route path="/blog/kategori/:slug" element={<BlogCollection kind="category"/>}/>')&&taxonomyRoutes.includes('<Route path="/blog/etiket/:slug" element={<BlogCollection kind="tag"/>}/>'),'Blog category and tag archives must be lazy-loaded public routes')
assert.ok(blogTaxonomySource.includes('getBlogCategoryBySlug')&&blogTaxonomySource.includes('getBlogTagBySlug')&&blogTaxonomySource.includes('taxonomySlug'),'Blog taxonomy must expose normalized category/tag lookup')
assert.ok(blogCollectionPage.includes('aria-label="Arşiv içeriklerinde ara"')&&blogCollectionPage.includes('blog-taxonomy-nav'),'Blog archives must support accessible search and taxonomy navigation')
assert.ok(blogHomePage.includes("'/blog/kategori/'+")&&blogHomePage.includes("'/blog/etiket/'+")&&blogArticlePage.includes("'/blog/etiket/'+"),'Blog home and article detail must link to taxonomy archives')
assert.ok(taxonomyPrerender.includes('blogCategories')&&taxonomyPrerender.includes('blogTags'),'Category and tag archive routes must be statically prerendered for crawlers')
console.log('Blog taxonomy guard passed: category/tag archives, search, internal links and static SEO discovery.')


const editorialSources=read('src/lib/blogSources.js')
const articleReadingPage=read('src/pages/BlogArticle.jsx')
assert.ok(['dijital-urun-dogru-soruyla-baslar','isletmelerde-yapay-zeka-dogru-baslangic','hangi-is-surecleri-otomasyona-hazir','ozel-yazilim-mi-hazir-saas-mi'].every(slug=>editorialSources.includes(slug)),'Every editorial article must have a curated source list')
assert.ok(articleReadingPage.includes('role="progressbar"')&&articleReadingPage.includes('Kaynaklar ve ileri okuma')&&articleReadingPage.includes('getBlogSources'),'Article detail must expose accessible reading progress and source references')
console.log('Editorial reading guard passed: all articles sourced, progress accessible, citation links rendered.')
