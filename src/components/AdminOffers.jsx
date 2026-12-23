import {useState} from 'react'
import {Check,Plus,Search,Download,MoreHorizontal,Info,Eye,CheckCircle2,AlertCircle} from 'lucide-react'
import {Button} from './SitePrimitives.jsx'
import {Modal} from './Modal.jsx'
import {useSharedAdminData} from '../hooks/useSharedAdminData.js'
import {offerSeed,catalogSeed,projectSeed,customerSeed,activitySeed} from '../lib/adminSeeds.js'

export function AdminOffers({notify}){
 const [offers,setOffers]=useSharedAdminData('offers',offerSeed)
 const [catalog]=useSharedAdminData('catalog',catalogSeed)
 const [orders,setOrders]=useSharedAdminData('orders',[])
 const [projectsData,setProjects]=useSharedAdminData('projects',projectSeed)
 const [customers,setCustomers]=useSharedAdminData('customers',customerSeed)
 const [activity,setActivity]=useSharedAdminData('activity',activitySeed)
 const [query,setQuery]=useState('')
 const [status,setStatus]=useState('Tümü')
 const [selected,setSelected]=useState(null)
 const [editor,setEditor]=useState(false)
 const [error,setError]=useState('')
 const [toast,setToast]=useState('')
 const [draft,setDraft]=useState({customerId:'nova',title:'',status:'Taslak',validUntil:'2027-01-15',notes:'',items:[{name:'',qty:1,unitPrice:0}]})
 const states=['Taslak','Gönderildi','Kabul edildi','Reddedildi','Süresi doldu']
 const contractStates=['Hazırlanıyor','İmzaya gönderildi','İmzalandı','Gerekli değil']
 const total=o=>(o.items||[]).reduce((sum,item)=>sum+(Number(item.qty)||0)*(Number(item.unitPrice)||0),0)
 const moneyValue=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(n||0)
 const customerName=id=>customers.find(c=>c.id===id)?.name||'Müşteri kaydı bulunamadı'
 const availableCustomers=customers.filter(c=>c.status!=='Arşivlendi')
 const filtered=offers.filter(o=>(status==='Tümü'||o.status===status)&&[o.number,o.title,customerName(o.customerId)].join(' ').toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr')))
 const openNew=()=>{setSelected(null);setDraft({customerId:availableCustomers[0]?.id||'',title:'',status:'Taslak',validUntil:'2027-01-15',notes:'',items:[{name:'',qty:1,unitPrice:0}]});setError('');setEditor(true)}
 const openEdit=o=>{setSelected(o);setDraft({...o,items:(o.items||[]).map(x=>({...x}))});setError('');setEditor(true)}
 const updateItem=(index,key,value)=>setDraft(d=>({...d,items:d.items.map((item,i)=>i===index?{...item,[key]:value}:item)}))
 const selectCatalogItem=(index,id)=>{const product=catalog.find(x=>x.id===id);setDraft(d=>({...d,items:d.items.map((item,i)=>i===index?{...item,catalogId:id||'',packageName:'',name:product?.name||item.name,unitPrice:product?Number(product.price)||0:item.unitPrice}:item)}))}
 const selectCatalogPackage=(index,product,packageName)=>{const pack=(product?.packages||[]).find(x=>x.name===packageName);setDraft(d=>({...d,items:d.items.map((item,i)=>i===index?{...item,packageName:packageName||'',unitPrice:pack?Number(pack.price)||0:(Number(product?.price)||0)}:item)}))}
 const saveOffer=e=>{
  e.preventDefault()
  if(!draft.title.trim()){setError('Teklif başlığı zorunludur.');return}
  if(!draft.customerId||!customers.some(c=>c.id===draft.customerId)){setError('Geçerli bir müşteri seçin.');return}
  const linkedCustomer=customers.find(c=>c.id===draft.customerId)
  if(linkedCustomer.status==='Arşivlendi'&&(!selected||selected.customerId!==draft.customerId)){setError('Arşivlenmiş müşteriye yeni teklif bağlanamaz. Önce müşteriyi yeniden aktifleştirin.');return}
  if(!draft.items.length||draft.items.some(x=>!x.name.trim()||!Number.isInteger(Number(x.qty))||Number(x.qty)<1||!Number.isFinite(Number(x.unitPrice))||Number(x.unitPrice)<0)){setError('Her teklif kalemi için açıklama, en az 1 tam sayı adet ve sıfırdan küçük olmayan geçerli bir tutar girin.');return}
  if(draft.items.some(x=>!Number.isSafeInteger(Number(x.qty)*100)||!Number.isFinite(Number(x.qty)*Number(x.unitPrice)))){setError('Teklif kalemi tutarı güvenli hesaplama sınırını aşıyor. Adet veya birim fiyatı kontrol edin.');return}
  const record={...draft,title:draft.title.trim(),items:draft.items.map(x=>({...x,qty:Number(x.qty),unitPrice:Number(x.unitPrice)})),updatedAt:new Date().toISOString()}
  if(selected){
   const linkedOrder=orders.find(order=>order.offerId===selected.id)
   const linkedProject=projectsData.find(project=>project.offerId===selected.id)
   if((linkedOrder||linkedProject)&&draft.customerId!==selected.customerId){setError('Bu teklif siparişe veya projeye bağlanmış. Müşteri bağlantısını değiştirmek için önce ilişkili kayıtları ayrı bir işlemle taşıyın.');return}
   setOffers(list=>list.map(o=>o.id===selected.id?{...o,...record}:o))
   if(linkedOrder)setOrders(list=>list.map(order=>order.id===linkedOrder.id?{...order,title:record.title,total:total(record)}:order))
   if(linkedProject){
    setProjects(list=>list.map(project=>project.id===linkedProject.id?{...project,name:record.title,client:linkedCustomer.name}:project))
    if(selected.title!==record.title)setCustomers(list=>list.map(customer=>customer.id===selected.customerId?{...customer,projects:[...new Set((customer.projects||[]).filter(name=>name!==selected.title).concat(record.title))]}:customer))
   }
   if(linkedOrder||linkedProject)setActivity(list=>[{id:'act-offer-sync-'+selected.id+'-'+Date.now(),title:'Teklif bağlantıları eşitlendi',detail:record.title+' · '+(linkedOrder?'Sipariş tutarı ve başlığı':'')+(linkedOrder&&linkedProject?' · ':'')+(linkedProject?'Proje adı ve müşteri etiketi':''),actor:'Yönetim',createdAt:'Şimdi',category:'Teklif',customerId:selected.customerId,offerId:selected.id,orderId:linkedOrder?.id,projectId:linkedProject?.id},...list].slice(0,100))
   setToast(linkedOrder||linkedProject?'Teklif güncellendi; ilişkili sipariş ve proje bilgileri eşitlendi.':'Teklif güncellendi.')
  }
  else{const id='offer-'+Date.now();setOffers(list=>[{...record,id,number:'TKL-'+new Date().getFullYear()+'-'+String(list.length+19).padStart(3,'0'),createdAt:new Date().toISOString().slice(0,10)},...list]);setToast('Teklif taslağı oluşturuldu.')}
  setEditor(false);setError('')
 }
 const updateStatus=(o,next)=>{setOffers(list=>list.map(x=>x.id===o.id?{...x,status:next}:x));setSelected(current=>current?.id===o.id?{...current,status:next}:current);notify('offerChanges','Teklif','Teklif durumu güncellendi',o.number+' · '+next,'/admin/teklifler');setToast('Teklif durumu güncellendi.')}
 const updateContractStatus=(order,next)=>{setOrders(list=>list.map(item=>item.id===order.id?{...item,contractStatus:next,contractUpdatedAt:new Date().toISOString()}:item));setActivity(list=>[{id:'act-contract-'+order.id+'-'+next,title:'Sözleşme durumu güncellendi',detail:order.number+' · '+next,actor:'Yönetim',createdAt:'Şimdi',category:'Sipariş',customerId:order.customerId,offerId:order.offerId,orderId:order.id},...list].slice(0,100));setToast('Sözleşme durumu güncellendi.')}
 const convertToOrder=o=>{
  if(o.status!=='Kabul edildi'){setToast('Dönüştürmeden önce teklif durumunu Kabul edildi olarak değiştirin.');setSelected(null);return}
  const existingOrder=orders.find(x=>x.offerId===o.id)
  if(existingOrder){setToast('Bu teklif daha önce siparişe dönüştürülmüş.');setSelected(null);return}
  const orderId='order-'+o.id
  const order={id:orderId,offerId:o.id,number:'SIP-'+new Date().getFullYear()+'-'+String(orders.length+1).padStart(3,'0'),customerId:o.customerId,title:o.title,total:total(o),status:'Onaylandı',contractStatus:'Hazırlanıyor',createdAt:new Date().toISOString().slice(0,10)}
  setOrders(list=>list.some(x=>x.offerId===o.id)?list:[order,...list])
  setActivity(list=>[{id:'act-ntf-order-'+o.id,title:'Sipariş oluşturuldu',detail:o.number+' · '+o.title,actor:'Yönetim',createdAt:'Şimdi',category:'Sipariş',customerId:o.customerId,offerId:o.id,orderId},...list].slice(0,100))
  notify('offerChanges','Sipariş','Teklif siparişe dönüştürüldü',o.number+' · '+o.title,'/admin/teklifler','order-'+o.id)
  setToast('Teklif sipariş kaydına dönüştürüldü.')
  setSelected(null)
 }
 const convertToProject=o=>{
  if(o.status!=='Kabul edildi'){setToast('Dönüştürmeden önce teklif durumunu Kabul edildi olarak değiştirin.');setSelected(null);return}
  const orderId='order-'+o.id
  const existingProject=projectsData.find(p=>p.offerId===o.id)
  const customer=customers.find(c=>c.id===o.customerId)
  if(!existingProject&&(!customer||customer.status==='Arşivlendi')){setToast('Arşivlenmiş veya bulunamayan müşteri için yeni proje oluşturulamaz. Müşteriyi aktifleştirin.');setSelected(null);return}
  const existingOrder=orders.find(x=>x.offerId===o.id)
  if(!existingOrder){
   const order={id:orderId,offerId:o.id,number:'SIP-'+new Date().getFullYear()+'-'+String(orders.length+1).padStart(3,'0'),customerId:o.customerId,title:o.title,total:total(o),status:'Onaylandı',contractStatus:'Hazırlanıyor',createdAt:new Date().toISOString().slice(0,10)}
   setOrders(list=>list.some(x=>x.offerId===o.id)?list:[order,...list])
  }
  if(existingProject){
   setProjects(list=>list.map(p=>p.id===existingProject.id?{...p,offerId:o.id,orderId:p.orderId||orderId}:p))
   setToast('İlişkili proje zaten mevcut; teklif ve sipariş bağlantısı eşitlendi.')
   setSelected(null)
   return
  }
  const projectId='project-offer-'+o.id
  const project={id:projectId,offerId:o.id,orderId,name:o.title,client:customer.name,customerId:o.customerId,status:'Planlandı',progress:0,dueDate:o.validUntil,owner:'Proje ekibi',priority:'Orta',description:'Kabul edilen '+o.number+' teklifinden oluşturuldu.'}
  setProjects(list=>list.some(p=>p.offerId===o.id)?list:[project,...list])
  setCustomers(list=>list.map(c=>c.id===o.customerId?{...c,projects:[...new Set([...(c.projects||[]),o.title])]}:c))
  setActivity(list=>list.some(item=>item.id==='act-ntf-project-'+o.id)?list:[{id:'act-ntf-project-'+o.id,title:'Proje oluşturuldu',detail:o.number+' · '+o.title,actor:'Yönetim',createdAt:'Şimdi',category:'Proje',customerId:o.customerId,offerId:o.id,orderId,projectId},...list].slice(0,100))
  notify('projectUpdates','Proje','Kabul edilen tekliften proje oluşturuldu',o.number+' · '+o.title,'/admin/projeler','project-'+o.id)
  setToast('Teklif, sipariş ve proje kayıtları birbirine bağlandı.')
  setSelected(null)
 }
 const accepted=offers.filter(o=>o.status==='Kabul edildi')
 const pending=offers.filter(o=>o.status==='Gönderildi')
 const draftCount=offers.filter(o=>o.status==='Taslak').length
 const acceptedValue=accepted.reduce((sum,o)=>sum+total(o),0)
 return <div className="admin-offers">
  <div className="page-title-row"><div><span className="eyebrow"><i/> COMMERCIAL / QUOTES & ORDERS</span><h1>Teklif ve sipariş yönetimi</h1><p>Teklifleri hazırlayın, durumlarını takip edin ve kabul edilen işleri siparişe veya projeye dönüştürün.</p></div><Button onClick={openNew}><Plus size={16}/> Teklif oluştur</Button></div>
  <div className="admin-offer-stats"><article><span>Toplam teklifler</span><b>{offers.length}</b><small>Tüm durumlar</small></article><article><span>Yanıt bekleyen</span><b>{pending.length}</b><small>Gönderilmiş teklifler</small></article><article><span>Taslaklar</span><b>{draftCount}</b><small>Henüz gönderilmedi</small></article><article><span>Kabul edilen tutar</span><b>{moneyValue(acceptedValue)}</b><small>Demo teklif toplamı</small></article></div>
  <section className="panel-card admin-offer-workspace"><div className="admin-offer-toolbar"><div><h3>Teklif kayıtları</h3><p>{filtered.length} kayıt listeleniyor · {orders.length} sipariş</p></div><div className="admin-offer-controls"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Teklif veya müşteri ara..." aria-label="Teklif ara"/></label><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Teklif durumuna göre filtrele"><option>Tümü</option>{states.map(x=><option key={x}>{x}</option>)}</select></div></div>
   <div className="admin-offer-list">{filtered.map(o=><article key={o.id} className="admin-offer-row"><div className="admin-offer-number"><span>{o.number}</span><b>{o.title}</b><small>{customerName(o.customerId)} · {o.createdAt||'Tarih yok'}</small></div><div className="admin-offer-total"><small>TEKLİF TOPLAMI</small><b>{moneyValue(total(o))}</b></div><div className="admin-offer-status"><select value={o.status} onChange={e=>updateStatus(o,e.target.value)} aria-label={o.number+' durumunu değiştir'}>{states.map(x=><option key={x}>{x}</option>)}</select><small>Son geçerlilik: {o.validUntil||'—'}</small></div><div className="admin-offer-actions"><button type="button" onClick={()=>setSelected(o)} aria-label={o.number+' detaylarını aç'}><Eye size={15}/></button><button type="button" onClick={()=>openEdit(o)} aria-label={o.number+' düzenle'}><MoreHorizontal size={16}/></button></div></article>)}{!filtered.length&&<div className="admin-offer-empty">Aramanızla eşleşen teklif bulunamadı.</div>}</div>
  </section>
  <section className="panel-card admin-order-panel"><div><span className="eyebrow"><i/> ORDER REGISTER</span><h3>Sipariş ve sözleşme takibi</h3><p>{orders.length} sipariş · Sözleşme hazırlık ve imza durumları.</p></div>{orders.length?<div className="admin-order-list">{orders.map(o=><article key={o.id}><span>{o.number}</span><b>{o.title}</b><small>{customerName(o.customerId)}</small><strong>{moneyValue(o.total)}</strong><em>{o.status}</em><label className="admin-order-contract"><small>SÖZLEŞME</small><select aria-label={o.number+' sözleşme durumu'} value={o.contractStatus||'Hazırlanıyor'} onChange={e=>updateContractStatus(o,e.target.value)}>{contractStates.map(x=><option key={x}>{x}</option>)}</select></label></article>)}</div>:<div className="admin-offer-empty">Henüz sipariş kaydı yok. Kabul edilen bir teklifi siparişe dönüştürebilirsiniz.</div>}</section>
  <div className="admin-offer-disclaimer"><Info size={15}/> Teklif, sipariş ve tutarlar yalnızca bu tarayıcıdaki demo verileridir. PDF/sözleşme çıktısı, e-posta gönderimi, faturalama ve tahsilat gerçek servis entegrasyonu gerektirir.</div>
  {toast&&<div className="toast" role="status" aria-live="polite"><CheckCircle2 size={16}/>{toast}</div>}
  {selected&&!editor&&<Modal title="Teklif detayları" close={()=>setSelected(null)}><div className="admin-offer-detail admin-offer-printable"><div className="admin-offer-print-brand"><img src="/kizil-dev-logo.png" alt=""/><span>kızıl.dev</span><small>FİKİRDEN TEKNOLOJİYE.</small></div><div className="admin-offer-print-heading"><small>TEKLİF BELGESİ · {selected.number}</small><h2>{selected.title}</h2><p>{customerName(selected.customerId)}</p><div><span>Düzenlenme: {selected.createdAt||'—'}</span><span>Geçerlilik: {selected.validUntil||'—'}</span><span>Durum: {selected.status}</span></div><p className="admin-offer-print-contact">{customers.find(c=>c.id===selected.customerId)?.contact||''}{customers.find(c=>c.id===selected.customerId)?.email?' · '+customers.find(c=>c.id===selected.customerId).email:''}{customers.find(c=>c.id===selected.customerId)?.phone?' · '+customers.find(c=>c.id===selected.customerId).phone:''}</p></div><div className="admin-offer-detail-items">{(selected.items||[]).map((x,i)=><div key={i}><span>{x.name} × {x.qty}</span><b>{moneyValue(x.qty*x.unitPrice)}</b></div>)}</div><div className="admin-offer-detail-total"><span>Genel toplam</span><b>{moneyValue(total(selected))}</b></div>{selected.notes&&<p className="muted">{selected.notes}</p>}<p className="admin-offer-print-footnote">Bu çıktı, kızıl.dev frontend prototipinde oluşturulmuş demo teklif belgesidir. Resmî sözleşme veya tahsilat belgesi değildir.</p>{selected.status!=='Kabul edildi'&&<div className="inline-alert" role="status"><Info size={15}/> Dönüştürme işlemlerini açmak için teklif durumunu önce <b>Kabul edildi</b> olarak değiştirin.</div>}<div className="admin-offer-detail-actions no-print"><Button variant="outline" onClick={()=>window.print()}><Download size={15}/> PDF olarak kaydet / yazdır</Button><Button variant="outline" onClick={()=>{setSelected(null);openEdit(selected)}}>Teklifi düzenle</Button><Button variant="outline" onClick={()=>convertToOrder(selected)} disabled={selected.status!=='Kabul edildi'}>Siparişe dönüştür</Button><Button onClick={()=>convertToProject(selected)} disabled={selected.status!=='Kabul edildi'}>Projeye dönüştür</Button></div></div></Modal>}
  {editor&&<Modal title={selected?'Teklifi düzenle':'Yeni teklif oluştur'} close={()=>setEditor(false)}><form className="admin-offer-form" onSubmit={saveOffer}><label>Teklif başlığı *<input required maxLength="120" value={draft.title} onChange={e=>setDraft(d=>({...d,title:e.target.value}))} placeholder="Örn. Kurumsal web projesi"/></label><div className="admin-offer-form-grid"><label>Müşteri *<select required value={draft.customerId} onChange={e=>setDraft(d=>({...d,customerId:e.target.value}))}>{customers.filter(c=>c.status!=='Arşivlendi'||c.id===draft.customerId).map(c=><option key={c.id} value={c.id}>{c.name}{c.status==='Arşivlendi'?' · Arşivlenmiş kayıt':''}</option>)}</select></label><label>Durum<select value={draft.status} onChange={e=>setDraft(d=>({...d,status:e.target.value}))}>{states.map(x=><option key={x}>{x}</option>)}</select></label><label>Geçerlilik tarihi<input type="date" value={draft.validUntil} onChange={e=>setDraft(d=>({...d,validUntil:e.target.value}))}/></label></div><div className="admin-offer-items-head"><b>Teklif kalemleri</b><button type="button" onClick={()=>setDraft(d=>({...d,items:[...d.items,{name:'',qty:1,unitPrice:0}]}))}><Plus size={14}/> Kalem ekle</button></div>{draft.items.map((item,i)=>{const linked=catalog.find(x=>x.id===item.catalogId);return <div className="admin-offer-item-wrap" key={i}><div className="admin-offer-item-catalog"><label>Katalogdan ekle<select value={item.catalogId||''} onChange={e=>selectCatalogItem(i,e.target.value)}><option value="">Serbest kalem</option>{catalog.filter(x=>x.status==='Yayında').map(x=><option key={x.id} value={x.id}>{x.type} · {x.name}</option>)}</select></label>{linked?.packages?.length>0&&<label>Paket seçeneği<select value={item.packageName||''} onChange={e=>selectCatalogPackage(i,linked,e.target.value)}><option value="">Standart fiyat · {moneyValue(linked.price)}</option>{linked.packages.map((pack,k)=><option key={k} value={pack.name}>{pack.name} · {moneyValue(pack.price)}</option>)}</select></label>}</div><div className="admin-offer-item"><label>Açıklama<input required value={item.name} onChange={e=>updateItem(i,'name',e.target.value)} placeholder="Hizmet veya ürün"/></label><label>Adet<input required type="number" min="1" value={item.qty} onChange={e=>updateItem(i,'qty',e.target.value)}/></label><label>Birim fiyat (₺)<input required type="number" min="0" value={item.unitPrice} onChange={e=>updateItem(i,'unitPrice',e.target.value)}/></label><button type="button" disabled={draft.items.length===1} onClick={()=>setDraft(d=>({...d,items:d.items.filter((_,j)=>j!==i)}))} aria-label={'Kalem '+(i+1)+' sil'}>×</button></div></div>})}<label>Notlar<textarea rows="2" maxLength="600" value={draft.notes} onChange={e=>setDraft(d=>({...d,notes:e.target.value}))} placeholder="Teklif koşulları ve notları..."/></label><div className="admin-offer-form-total"><span>Toplam teklif</span><b>{moneyValue(total(draft))}</b></div>{error&&<div className="inline-alert" role="alert" aria-live="assertive"><AlertCircle size={15}/>{error}</div>}<div className="admin-offer-form-actions"><Button type="button" variant="outline" onClick={()=>setEditor(false)}>Vazgeç</Button><Button type="submit"><Check size={15}/> Kaydet</Button></div></form></Modal>}
 </div>
}

