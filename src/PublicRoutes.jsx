import {lazy} from 'react'
import {Routes,Route} from 'react-router-dom'
import {NotFound} from './components/NotFound.jsx'
import {WorkShowcase,InsightsPage,ProcessPage} from './Phase4.jsx'
import {ServiceDetail,ServiceCompare,SolutionFinder,ProjectWizard,QuoteConfigurator,EfficiencyCalculator,CRMSimulator,WorkflowBuilder,ArchitectureMap,AIAssistant,ConversionHub} from './Phase3.jsx'
import {Support} from './components/Support.jsx'
import {Legal} from './components/Legal.jsx'
import {Home} from './pages/Home.jsx'
import {BlogHome} from './pages/BlogHome.jsx'
const BlogArticle=lazy(()=>import('./pages/BlogArticle.jsx').then(module=>({default:module.BlogArticle})))
import {SectorSolutions} from './pages/SectorSolutions.jsx'
const TechnologyGlossary=lazy(()=>import('./pages/TechnologyGlossary.jsx').then(module=>({default:module.TechnologyGlossary})))
const FAQCenter=lazy(()=>import('./pages/FAQCenter.jsx').then(module=>({default:module.FAQCenter})))
const CaseStudies=lazy(()=>import('./pages/CaseStudies.jsx').then(module=>({default:module.CaseStudies})))
const CompanyDocuments=lazy(()=>import('./pages/CompanyDocuments.jsx').then(module=>({default:module.CompanyDocuments})))
const Contact=lazy(()=>import('./pages/Contact.jsx').then(module=>({default:module.Contact})))
const DemoBooking=lazy(()=>import('./pages/DemoBooking.jsx').then(module=>({default:module.DemoBooking})))
const BlogCollection=lazy(()=>import('./pages/BlogCollection.jsx').then(module=>({default:module.BlogCollection})))
const DeveloperMode=lazy(()=>import('./pages/DeveloperMode.jsx').then(module=>({default:module.DeveloperMode})))
const TechnologyWall=lazy(()=>import('./pages/TechnologyWall.jsx').then(module=>({default:module.TechnologyWall})))
const HowWeBuild=lazy(()=>import('./pages/HowWeBuild.jsx').then(module=>({default:module.HowWeBuild})))
const Manifesto=lazy(()=>import('./pages/Manifesto.jsx').then(module=>({default:module.Manifesto})))
const BrandStory=lazy(()=>import('./pages/BrandStory.jsx').then(module=>({default:module.BrandStory})))
const ProductUniverse=lazy(()=>import('./pages/ProductUniverse.jsx').then(module=>({default:module.ProductUniverse})))
const DesignSystemExplorer=lazy(()=>import('./pages/DesignSystemExplorer.jsx').then(module=>({default:module.DesignSystemExplorer})))
import {Services} from './pages/Services.jsx'
import {Solutions} from './pages/Solutions.jsx'
import {Products} from './pages/Products.jsx'
import {About} from './pages/About.jsx'
import {Auth} from './pages/Auth.jsx'

export function PublicRoutes({authorizeDemo}){
 return <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/hizmetler" element={<Services/>}/>
  <Route path="/calismalar" element={<WorkShowcase/>}/>
  <Route path="/notlar" element={<InsightsPage/>}/>
  <Route path="/blog" element={<BlogHome/>}/>
  <Route path="/blog/kategori/:slug" element={<BlogCollection kind="category"/>}/>
  <Route path="/blog/etiket/:slug" element={<BlogCollection kind="tag"/>}/>
  <Route path="/blog/:slug" element={<BlogArticle/>}/>
  <Route path="/sektorler" element={<SectorSolutions/>}/>
  <Route path="/sektorler/:slug" element={<SectorSolutions/>}/>
  <Route path="/teknoloji-sozlugu" element={<TechnologyGlossary/>}/>
  <Route path="/sss" element={<FAQCenter/>}/>
  <Route path="/referanslar" element={<CaseStudies/>}/>
  <Route path="/referanslar/:slug" element={<CaseStudies/>}/>
  <Route path="/dokumanlar" element={<CompanyDocuments/>}/>
  <Route path="/surec" element={<ProcessPage/>}/>
  <Route path="/developer-mode" element={<DeveloperMode/>}/>
  <Route path="/teknoloji-duvari" element={<TechnologyWall/>}/>
  <Route path="/how-we-build" element={<HowWeBuild/>}/>
  <Route path="/manifesto" element={<Manifesto/>}/>
  <Route path="/marka-hikayemiz" element={<BrandStory/>}/>
  <Route path="/urun-ekosistemi" element={<ProductUniverse/>}/>
  <Route path="/tasarim-sistemi" element={<DesignSystemExplorer/>}/>
  <Route path="/hizmetler/:slug" element={<ServiceDetail/>}/>
  <Route path="/hizmet-karsilastir" element={<ServiceCompare/>}/>
  <Route path="/cozum-bulucu" element={<SolutionFinder/>}/>
  <Route path="/proje-sihirbazi" element={<ProjectWizard/>}/>
  <Route path="/teklif" element={<QuoteConfigurator/>}/>
  <Route path="/verimlilik" element={<EfficiencyCalculator/>}/>
  <Route path="/crm-simulatoru" element={<CRMSimulator/>}/>
  <Route path="/otomasyon-olusturucu" element={<WorkflowBuilder/>}/>
  <Route path="/teknoloji-mimarisi" element={<ArchitectureMap/>}/>
  <Route path="/ai-asistan" element={<AIAssistant/>}/>
  <Route path="/baslangic-merkezi" element={<ConversionHub/>}/>
  <Route path="/cozumler" element={<Solutions/>}/>
  <Route path="/urunler" element={<Products/>}/>
  <Route path="/hakkimizda" element={<About/>}/>
  <Route path="/iletisim" element={<Contact/>}/>
  <Route path="/demo-randevu" element={<DemoBooking/>}/>
  <Route path="/giris" element={<Auth onAuthorized={()=>authorizeDemo('client')}/>}/>
  <Route path="/admin-giris" element={<Auth admin onAuthorized={()=>authorizeDemo('admin')}/>}/>
  <Route path="/destek" element={<Support/>}/>
  <Route path="/gizlilik" element={<Legal type="privacy"/>}/>
  <Route path="/kvkk-aydinlatma" element={<Legal type="kvkk"/>}/>
  <Route path="/cerezler" element={<Legal type="cookies"/>}/>
  <Route path="/kosullar" element={<Legal type="terms"/>}/>
  <Route path="*" element={<NotFound/>}/>
 </Routes>
}
