import {Suspense} from 'react'
import {Header} from './components/SiteHeader.jsx'
import {Footer} from './components/SiteFooter.jsx'
import {PageSkeleton} from './components/PageSkeleton.js'
import {NotFound} from './components/NotFound.jsx'
import {WorkShowcase,InsightsPage,ProcessPage} from './Phase4.jsx'
import {ServiceDetail,ServiceCompare,SolutionFinder,ProjectWizard,QuoteConfigurator,EfficiencyCalculator,CRMSimulator,WorkflowBuilder,ArchitectureMap,AIAssistant,ConversionHub} from './Phase3.jsx'
import {PortalLayout} from './components/PortalLayout.jsx'

import {Routes,Route,Navigate,useLocation} from 'react-router-dom'

import {useRouteMetadata} from './hooks/useRouteMetadata.js'
import {usePageEffects} from './hooks/usePageEffects.js'
import {useSiteLoader} from './hooks/useSiteLoader.js'
import {usePortalAccess} from './hooks/usePortalAccess.js'
import {PortalRoutes} from './PortalRoutes.jsx'

import {SiteLoader} from './components/SiteLoader.jsx'

import {GlobalCommandMenu} from './components/GlobalCommandMenu.jsx'
import {BackToTop} from './components/BackToTop.jsx'
import {CustomCursor} from './components/CustomCursor.jsx'
import {MediaLightbox} from './components/MediaLightbox.jsx'
import {ScrollProgress} from './components/ScrollProgress.jsx'
import {AppErrorBoundary} from './components/AppErrorBoundary.jsx'
import {Support} from './components/Support.jsx'
import {Legal} from './components/Legal.jsx'
import {ScrollStory} from './components/ScrollStory.jsx'
import {ProductCard} from './components/ProductCard.jsx'
import {ProductPreview} from './components/ProductPreview.jsx'
import {Home} from './pages/Home.jsx'
import {Services} from './pages/Services.jsx'
import {Solutions} from './pages/Solutions.jsx'
import {Products} from './pages/Products.jsx'
import {About} from './pages/About.jsx'
import {Contact} from './pages/Contact.jsx'
import {Auth} from './pages/Auth.jsx'

export default function App(){
 const loc=useLocation()
 useRouteMetadata(loc.pathname)
 const {portal,admin,portalAuthorized,authorizeDemo}=usePortalAccess(loc.pathname)
 const {loading,exiting}=useSiteLoader()
 usePageEffects(loc.pathname)
 const content=portal
  ? (portalAuthorized ? <PortalLayout admin={admin}><Suspense fallback={<PageSkeleton/>}><PortalRoutes/></Suspense></PortalLayout> : <Navigate to={admin?'/admin-giris':'/giris'} replace/>)
  : <><Header/><main id="main-content" tabIndex="-1" key={loc.pathname} className="route-enter"><Suspense fallback={<PageSkeleton/>}><Routes><Route path="/" element={<Home/>}/><Route path="/hizmetler" element={<Services/>}/><Route path="/calismalar" element={<WorkShowcase/>}/><Route path="/notlar" element={<InsightsPage/>}/><Route path="/surec" element={<ProcessPage/>}/>
<Route path="/hizmetler/:slug" element={<ServiceDetail/>}/><Route path="/hizmet-karsilastir" element={<ServiceCompare/>}/><Route path="/cozum-bulucu" element={<SolutionFinder/>}/><Route path="/proje-sihirbazi" element={<ProjectWizard/>}/><Route path="/teklif" element={<QuoteConfigurator/>}/><Route path="/verimlilik" element={<EfficiencyCalculator/>}/><Route path="/crm-simulatoru" element={<CRMSimulator/>}/><Route path="/otomasyon-olusturucu" element={<WorkflowBuilder/>}/><Route path="/teknoloji-mimarisi" element={<ArchitectureMap/>}/><Route path="/ai-asistan" element={<AIAssistant/>}/><Route path="/baslangic-merkezi" element={<ConversionHub/>}/><Route path="/cozumler" element={<Solutions/>}/><Route path="/urunler" element={<Products/>}/><Route path="/hakkimizda" element={<About/>}/><Route path="/iletisim" element={<Contact/>}/><Route path="/giris" element={<Auth onAuthorized={()=>authorizeDemo('client')}/>}/><Route path="/admin-giris" element={<Auth admin onAuthorized={()=>authorizeDemo('admin')}/>}/><Route path="/destek" element={<Support/>}/><Route path="/gizlilik" element={<Legal type="privacy"/>}/><Route path="/kvkk-aydinlatma" element={<Legal type="kvkk"/>}/><Route path="/cerezler" element={<Legal type="cookies"/>}/><Route path="/kosullar" element={<Legal type="terms"/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></main><Footer/></>
 return <><GlobalCommandMenu/><MediaLightbox/><CustomCursor/><a className="skip-link" href="#main-content">İçeriğe geç</a><ScrollProgress/>{loading&&<SiteLoader exiting={exiting}/>}<div className="app-shell"><AppErrorBoundary>{content}</AppErrorBoundary></div><BackToTop/></>
}
