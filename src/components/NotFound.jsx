import {ArrowRight} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'

export function NotFound(){
 return <section className="not-found">
  <span aria-hidden="true">404</span>
  <p className="eyebrow">PAGE NOT FOUND</p>
  <h1>Bu sayfayı bulamadık.</h1>
  <p>Aradığınız sayfa taşınmış veya mevcut olmayabilir. Ana sayfaya dönerek keşfe devam edebilirsiniz.</p>
  <Button to="/">Ana sayfaya dön <ArrowRight/></Button>
 </section>
}
