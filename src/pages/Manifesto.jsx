import {ArrowUpRight,Sparkles} from 'lucide-react'
import {Button,PageShell} from '../components/SitePrimitives.jsx'
import {manifestoValues} from '../lib/phase9BrandData.js'

export function Manifesto(){
 return <PageShell eyebrow="THE KIZIL.DEV MANIFESTO" title={<>Gelecek beklenmez.<br/><span className="gradient-text">Birlikte inşa edilir.</span></>} intro="Teknoloji bizim için tek başına bir amaç değil. İnsanların işini kolaylaştıran, fikirleri ürüne dönüştüren ve geleceğe değer katan bir araç.">
  <section className="phase9-manifesto-stage phase9-section">
   <div className="phase9-manifesto-orbit" aria-hidden="true"><i/><i/><i/></div>
   <div className="phase9-manifesto-copy"><span className="phase9-kicker">01 / OUR BELIEF</span><p className="phase9-manifesto-statement">Biz yalnızca bugünün ihtiyaçlarına cevap vermek için değil, <span>yarının imkânlarını tasarlamak</span> için üretiyoruz.</p><div className="phase9-manifesto-sign"><b>kızıl.dev</b><small>FİKİRDEN TEKNOLOJİYE.</small></div></div>
  </section>
  <section className="phase9-section phase9-reveal">
   <div className="phase9-kicker">OUR VALUES / 05 PRINCIPLES</div>
   <div className="phase9-values-grid">{manifestoValues.map((value,index)=><article className="phase9-value-card" key={value.id}><span>0{index+1} / {value.label}</span><Sparkles size={17}/><h3>{value.name}</h3><p>{value.description}</p></article>)}</div>
  </section>
  <section className="phase9-mission-grid phase9-section">
   <article><span className="phase9-kicker">OUR MISSION</span><h2>Fikirleri, <span className="gradient-text">işleyen deneyimlere</span> dönüştürmek.</h2><p>İşletmelerin ve insanların ihtiyaçlarını anlayıp yazılım, yapay zekâ ve otomasyonla sade, güvenilir ve sürdürülebilir dijital çözümler üretmek.</p></article>
   <article><span className="phase9-kicker">OUR VISION</span><h2>Teknolojiyle <span className="gradient-text">anlamlı değer</span> üretmek.</h2><p>İyi tasarlanmış ürünlerin, akıllı sistemlerin ve güçlü iş birliklerinin bir araya geldiği bağımsız bir dijital ürün ekosistemi kurmak.</p></article>
  </section>
  <div className="phase2-bottom-cta"><div><span className="eyebrow"><i/> IDEAS INTO IMPACT</span><h2>Bir sonraki fikri birlikte hayata geçirelim.</h2></div><Button to="/iletisim">Bizimle konuşun <ArrowUpRight size={16}/></Button></div>
 </PageShell>
}
