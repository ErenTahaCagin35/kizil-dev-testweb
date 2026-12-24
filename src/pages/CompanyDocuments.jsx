import {Link} from 'react-router-dom'
import {PageShell} from '../components/SitePrimitives.jsx'

const documents=[
 {title:'Kurumsal tanıtım · Web dokümanı',format:'HTML',description:'Tarayıcıda açılabilen, mobil uyumlu ve yazdırılarak PDF olarak kaydedilebilen kurumsal tanıtım.',href:'/dokumanlar/kizil-dev-kurumsal-tanitim.html',action:'Dokümanı aç'},
 {title:'Kurumsal tanıtım · Metin sürümü',format:'MD',description:'İçeriğin sade, düzenlenebilir Markdown sürümü.',href:'/dokumanlar/kizil-dev-kurumsal-tanitim.md',action:'Dosyayı indir',download:true}
]

export function CompanyDocuments(){return <PageShell eyebrow="COMPANY / DOCUMENTS" title={<>Markamızı<br/><span className="gradient-text">yakından tanıyın.</span></>} intro="kızıl.dev'in yaklaşımını, hizmet alanlarını ve çalışma modelini tek bir yerde inceleyin. Kurumsal tanıtım dokümanlarını görüntüleyebilir veya indirebilirsiniz.">
 <div className="company-documents-grid">{documents.map(doc=><article className="company-document-card" key={doc.href}><div className="company-document-top"><span aria-hidden="true">▤</span><span>{doc.format}</span></div><h2>{doc.title}</h2><p>{doc.description}</p><a className="company-document-link" href={doc.href} {...(doc.download?{download:true}:{target:'_blank',rel:'noopener noreferrer'})}>{doc.action} <span aria-hidden="true">↗</span></a></article>)}</div>
 <div className="company-documents-note" role="note"><strong>PDF olarak kaydetmek ister misiniz?</strong><p>HTML dokümanını açtıktan sonra tarayıcınızın Yazdır menüsünden “PDF olarak kaydet” seçeneğini kullanabilirsiniz. Doküman baskı düzenine göre hazırlanmıştır.</p></div>
 <div className="company-documents-back"><Link to="/hakkimizda">Hakkımızda sayfasına dön <span aria-hidden="true">↗</span></Link></div>
 </PageShell>}
