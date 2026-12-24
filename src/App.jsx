import {lazy,Suspense} from 'react'
import {Header} from './components/SiteHeader.jsx'
import {Footer} from './components/SiteFooter.jsx'
import {PageSkeleton} from './components/PageSkeleton.js'
import {PublicRoutes} from './PublicRoutes.jsx'
import {PortalLayout} from './components/PortalLayout.jsx'

import {Navigate,useLocation} from 'react-router-dom'

import {useRouteMetadata} from './hooks/useRouteMetadata.js'
import {usePageEffects} from './hooks/usePageEffects.js'
import {useSiteLoader} from './hooks/useSiteLoader.js'
import {usePortalAccess} from './hooks/usePortalAccess.js'
import {PortalRoutes} from './PortalRoutes.jsx'

import {SiteLoader} from './components/SiteLoader.jsx'

import {GlobalCommandMenu} from './components/GlobalCommandMenu.jsx'
import {KeyboardShortcutsHelp} from './components/KeyboardShortcutsHelp.jsx'
import {BackToTop} from './components/BackToTop.jsx'
import {CustomCursor} from './components/CustomCursor.jsx'
import {MediaLightbox} from './components/MediaLightbox.jsx'
import {ScrollProgress} from './components/ScrollProgress.jsx'
import {MotionPreferenceControl} from './components/Phase9MotionPreference.jsx'
import {AppErrorBoundary} from './components/AppErrorBoundary.jsx'
const CookiePreferenceCenter=lazy(()=>import('./components/Phase8Enhancements.jsx').then(module=>({default:module.CookiePreferenceCenter})))

export default function App(){
 const loc=useLocation()
 useRouteMetadata(loc.pathname)
 const {portal,admin,portalAuthorized,authorizeDemo}=usePortalAccess(loc.pathname)
 const {loading,exiting}=useSiteLoader()
 usePageEffects(loc.pathname)
 const content=portal
  ? (portalAuthorized ? <PortalLayout admin={admin}><Suspense fallback={<PageSkeleton/>}><PortalRoutes/></Suspense></PortalLayout> : <Navigate to={admin?'/admin-giris':'/giris'} replace/>)
  : <><Header/><main id="main-content" tabIndex="-1" key={loc.pathname} className="route-enter"><Suspense fallback={<PageSkeleton/>}><PublicRoutes authorizeDemo={authorizeDemo}/></Suspense></main><Footer/></>
 return <><GlobalCommandMenu/><KeyboardShortcutsHelp/><MediaLightbox/><CustomCursor/><a className="skip-link" href="#main-content">İçeriğe geç</a><ScrollProgress/>{loading&&<SiteLoader exiting={exiting}/>}<div className="app-shell"><AppErrorBoundary>{content}</AppErrorBoundary></div><BackToTop/><Suspense fallback={null}><CookiePreferenceCenter/></Suspense></>
}
