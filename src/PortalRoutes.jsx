import {Routes,Route} from 'react-router-dom'
import CustomerWorkspace from './CustomerWorkspace.jsx'
import {NotFound} from './components/NotFound.jsx'
import {AdminActivityCenter} from './components/AdminActivityCenter.jsx'
import {AdminMediaLibrary} from './components/AdminMediaLibrary.jsx'
import {AdminContentStudio} from './components/AdminContentStudio.jsx'
import {AdminCatalog} from './components/AdminCatalog.jsx'
import {AdminOffers} from './components/AdminOffers.jsx'
import {AdminProjects} from './components/AdminProjects.jsx'
import {AdminSettingsCenter} from './components/AdminSettingsCenter.jsx'
import {AdminCustomers} from './components/AdminCustomers.jsx'
import {AdminSupport} from './components/AdminSupport.jsx'
import {AdminDashboard} from './components/AdminDashboard.jsx'
import {AdminOperations} from './components/AdminOperations.jsx'
import {DataPage} from './components/DataPage.jsx'
import {addAdminNotification} from './lib/adminNotificationService.js'
import './admin-operations.css'

export function PortalRoutes(){
 return <Routes>
  <Route path="/panel" element={<CustomerWorkspace page="overview"/>}/>
  <Route path="/panel/zaman-cizelgesi" element={<CustomerWorkspace page="timeline"/>}/>
  <Route path="/panel/gorevler" element={<CustomerWorkspace page="tasks"/>}/>
  <Route path="/panel/dosya-merkezi" element={<CustomerWorkspace page="files"/>}/>
  <Route path="/panel/destek" element={<CustomerWorkspace page="support"/>}/>
  <Route path="/panel/aktiviteler" element={<CustomerWorkspace page="activity"/>}/>
  <Route path="/panel/hizmetlerim" element={<CustomerWorkspace page="services"/>}/>
  <Route path="/panel/takvim" element={<CustomerWorkspace page="calendar"/>}/>
  <Route path="/panel/faturalar" element={<CustomerWorkspace page="billing"/>}/>
  <Route path="/panel/ayarlar" element={<CustomerWorkspace page="settings"/>}/>
  <Route path="/panel/projeler" element={<DataPage type="projeler"/>}/>
  <Route path="/panel/dosyalar" element={<CustomerWorkspace page="files"/>}/>
  <Route path="/admin" element={<AdminDashboard/>}/>
  <Route path="/admin/gorevler" element={<AdminOperations type="tasks"/>}/>
  <Route path="/admin/etkinlikler" element={<AdminOperations type="events"/>}/>
  <Route path="/admin/cizelge" element={<AdminOperations type="timeline"/>}/>
  {['musteriler','projeler','teklifler','hizmetler','talepler','leadler','icerik','medya','aktivite-merkezi','ayarlar'].map(x=><Route key={x} path={'/admin/'+x} element={x==='talepler'?<AdminSupport notify={addAdminNotification}/>:x==='musteriler'?<AdminCustomers notify={addAdminNotification}/>:x==='projeler'?<AdminProjects notify={addAdminNotification}/>:x==='teklifler'?<AdminOffers notify={addAdminNotification}/>:x==='hizmetler'?<AdminCatalog/>:x==='icerik'?<AdminContentStudio/>:x==='medya'?<AdminMediaLibrary/>:x==='aktivite-merkezi'?<AdminActivityCenter/>:x==='ayarlar'?<AdminSettingsCenter/>:<DataPage key={x} type={x} admin/>}/>)}
  <Route path="*" element={<NotFound/>}/>
 </Routes>
}
