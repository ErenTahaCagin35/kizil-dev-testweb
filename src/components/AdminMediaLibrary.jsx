import {useState} from 'react'
import {Link} from 'react-router-dom'
import {AlertCircle,ArrowUpRight,CheckCircle2,Eye,FileText,Info,Plus,Search,X} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {mediaSeed,postSeed,projectSeed} from '../lib/adminSeeds.js'

export function AdminMediaLibrary(){
 const [media,setMedia]=useSharedAdminData('media',mediaSeed)
 const [projects]=useSharedAdminData('projects',projectSeed)
 const [posts]=useSharedAdminData('posts',postSeed)
 const [query,setQuery]=useState('')
 const [folder,setFolder]=useState('Tümü')
 const [kind,setKind]=useState('Tümü')
 const [usage,setUsage]=useState('Tümü')
 const [preview,setPreview]=useState(null)
 const [confirm,setConfirm]=useState(null)
 const [uploadFolder,setUploadFolder]=useState('Marka')
 const [toast,setToast]=useState('')
 const [error,setError]=useState('')
 const folders=['Marka','Projeler','Blog','Diğer']
 const usageCount=item=>Number(Boolean(item.projectId&&projects.some(p=>p.id===item.projectId)))+posts.filter(p=>p.featuredMediaId===item.id).length
 const filtered=media.filter(m=>(folder==='Tümü'||m.folder===folder)&&(kind==='Tümü'||(kind==='Görsel'?m.type?.startsWith('image/'):!m.type?.startsWith('image/')))&&(usage==='Tümü'||(usage==='Kullanımda'?usageCount(m)>0:usageCount(m)===0))&&[m.name,m.folder,m.type].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const totalSize=media.reduce((sum,m)=>sum+(Number(m.size)||0),0)
 const formatSize=size=>size<1024*1024?(size/1024).toFixed(0)+' KB':(size/1024/1024).toFixed(1)+' MB'
 const upload=e=>{
  const file=e.target.files?.[0]
  if(!file)return
  setError('')
  if(file.size>800*1024){setError('Demo kütüphanesinde dosya başına 800 KB sınırı vardır.');e.target.value='';return}
  const finish=dataUrl=>{
   const record={id:'media-'+Date.now(),name:file.name,type:file.type||'application/octet-stream',size:file.size,folder:uploadFolder,uploadedAt:new Date().toISOString().slice(0,10),dataUrl:dataUrl||''}
   setMedia(list=>[record,...list]);setToast('Dosya demo medya kütüphanesine eklendi.');e.target.value=''
  }
  if(file.type.startsWith('image/')){
   const reader=new FileReader()
   reader.onload=()=>finish(typeof reader.result==='string'?reader.result:'')
   reader.onerror=()=>setError('Görsel okunamadı. Lütfen yeniden deneyin.')
   reader.readAsDataURL(file)
  }else finish('')
 }
 const remove=()=>{if(!confirm)return;const linkedProject=projects.find(p=>p.id===confirm.projectId);const linkedPost=posts.find(p=>p.featuredMediaId===confirm.id);if(linkedProject||linkedPost){setError(linkedProject?'Bu dosya bir projeye bağlı. Önce proje detayından kaldırın.':'Bu görsel bir içerikte kullanılıyor. Önce içerikten kaldırın.');setConfirm(null);return}setMedia(list=>list.filter(x=>x.id!==confirm.id));setConfirm(null);setPreview(null);setToast('Medya kaydı silindi.')}
 const isImage=item=>item.type?.startsWith('image/')&&item.dataUrl
 return <div className="admin-media">
  <div className="page-title-row"><div><span className="eyebrow"><i/> ASSETS / MEDIA LIBRARY</span><h1>Medya kütüphanesi</h1><p>Görselleri ve dosyaları klasörlere ayırın, arayın, önizleyin ve içerik üretiminde kullanın.</p></div><div className="admin-media-upload-area"><select value={uploadFolder} onChange={e=>setUploadFolder(e.target.value)} aria-label="Yükleme klasörü">{folders.map(x=><option key={x}>{x}</option>)}</select><label className="btn primary"><Plus size={15}/> Dosya ekle<input type="file" accept="image/*,.pdf,.txt,.doc,.docx" onChange={upload} hidden/></label></div></div>
  <div className="admin-media-stats"><article><span>Toplam dosya</span><b>{media.length}</b><small>Kütüphane öğeleri</small></article><article><span>Görseller</span><b>{media.filter(x=>x.type?.startsWith('image/')).length}</b><small>Görsel varlıklar</small></article><article><span>Diğer dosyalar</span><b>{media.filter(x=>!x.type?.startsWith('image/')).length}</b><small>Dokümanlar ve ekler</small></article><article><span>Demo depolama</span><b>{formatSize(totalSize)}</b><small>Tarayıcı içi örnek veri</small></article></div>
  <section className="panel-card admin-media-panel"><div className="admin-media-toolbar"><div><h3>Dosya arşivi</h3><p>{filtered.length} dosya görüntüleniyor</p></div><div className="admin-media-filters"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Dosya adı veya tür ara..." aria-label="Medyada ara"/></label><select value={folder} onChange={e=>setFolder(e.target.value)} aria-label="Klasöre göre filtrele"><option>Tümü</option>{folders.map(x=><option key={x}>{x}</option>)}</select><select value={kind} onChange={e=>setKind(e.target.value)} aria-label="Dosya türüne göre filtrele"><option>Tümü</option><option>Görsel</option><option>Dosya</option></select><select value={usage} onChange={e=>setUsage(e.target.value)} aria-label="Kullanım durumuna göre filtrele"><option>Tümü</option><option>Kullanımda</option><option>Kullanılmıyor</option></select></div></div>
   <div className="admin-media-grid">{filtered.map(item=><article key={item.id} className="admin-media-card"><button type="button" className="admin-media-preview" onClick={()=>setPreview(item)}>{isImage(item)?<img src={item.dataUrl} alt={item.name}/>:<span><FileText size={32}/><small>{item.type?.split('/')[1]?.toUpperCase()||'FILE'}</small></span>}</button><div className="admin-media-card-copy"><b title={item.name}>{item.name}</b><small>{item.folder} · {formatSize(item.size)}</small><small>{item.uploadedAt}</small><small className={usageCount(item)>0?'admin-media-linked':'admin-media-unlinked'}>{usageCount(item)>0?usageCount(item)+' bağlantı':'Kullanılmıyor'}</small></div><div className="admin-media-card-actions"><button type="button" onClick={()=>setPreview(item)}><Eye size={14}/> Önizle</button><button type="button" onClick={()=>setConfirm(item)} aria-label={item.name+' sil'}><X size={14}/></button></div></article>)}{!filtered.length&&<div className="admin-media-empty">Bu filtrelerle eşleşen dosya bulunamadı.</div>}</div>
  </section>
  <div className="admin-media-note"><Info size={15}/><span>Dosyalar bu tarayıcıdaki demo depoda saklanır. Görseller 800 KB ile sınırlıdır; PDF ve diğer dokümanlarda yalnızca metadata tutulur. Kalıcı bulut depolama, gerçek dosya erişimi ve CDN için backend/storage entegrasyonu gerekir.</span><Link to="/admin/icerik">İçerik editörüne git <ArrowUpRight size={14}/></Link></div>
  {error&&<div className="inline-alert"><AlertCircle size={15}/>{error}</div>}{toast&&<div className="toast" role="status"><CheckCircle2 size={16}/>{toast}</div>}
  {preview&&<Modal title="Medya ayrıntıları" close={()=>setPreview(null)}><div className="admin-media-detail">{isImage(preview)?<img src={preview.dataUrl} alt={preview.name}/>:<div className="admin-media-file-preview"><FileText size={36}/><b>{preview.name}</b><small>Bu demo kaydında dosya içeriği saklanmamıştır.</small></div>}<dl><div><dt>Dosya adı</dt><dd>{preview.name}</dd></div><div><dt>Tür</dt><dd>{preview.type}</dd></div><div><dt>Boyut</dt><dd>{formatSize(preview.size)}</dd></div><div><dt>Klasör</dt><dd>{preview.folder}</dd></div><div><dt>Eklenme</dt><dd>{preview.uploadedAt}</dd></div><div><dt>Kullanım</dt><dd>{usageCount(preview)>0?usageCount(preview)+' aktif bağlantı':'Herhangi bir içerik veya projeye bağlı değil'}</dd></div></dl>{usageCount(preview)>0&&<p className="admin-media-linked-note">Bu medya bağlı olduğu proje veya içerikten ayrılmadan silinemez.</p>}<Button className="danger" disabled={usageCount(preview)>0} onClick={()=>setConfirm(preview)}>Dosyayı sil</Button></div></Modal>}
  {confirm&&<Modal title="Medyayı sil" close={()=>setConfirm(null)}><p><b>{confirm.name}</b> kütüphaneden kaldırılacak.</p><div className="admin-media-confirm"><Button variant="outline" onClick={()=>setConfirm(null)}>Vazgeç</Button><Button className="danger" onClick={remove}>Sil</Button></div></Modal>}
 </div>
}

