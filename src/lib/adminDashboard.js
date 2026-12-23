export function getDashboardCriticalAlerts({tickets=[],projects=[],offers=[],todayISO=''}) {
 const activeProjects=projects.filter(project=>project.status!=='Tamamlandı'&&project.status!=='Arşivlendi')
 const openTickets=tickets.filter(ticket=>ticket.status!=='Kapatıldı')
 const urgentTickets=openTickets.filter(ticket=>ticket.priority==='Yüksek')
 const overdueProjects=activeProjects.filter(project=>/^\\d{4}-\\d{2}-\\d{2}$/.test(project.dueDate||'')&&project.dueDate<todayISO)
 const expiredOffers=offers.filter(offer=>offer.status==='Gönderildi'&&offer.validUntil&&offer.validUntil<todayISO)
 return [
  ...(urgentTickets.length?[{id:'urgent-support',title:'Yüksek öncelikli destek talepleri',detail:urgentTickets.length+' açık talep hızlı yanıt bekliyor.',count:urgentTickets.length,to:'/admin/talepler',tone:'urgent'}]:[]),
  ...(overdueProjects.length?[{id:'overdue-projects',title:'Teslim tarihi geçmiş projeler',detail:overdueProjects.length+' proje için teslim tarihi kontrol edilmeli.',count:overdueProjects.length,to:'/admin/projeler',tone:'warning'}]:[]),
  ...(expiredOffers.length?[{id:'expired-offers',title:'Geçerliliği dolan teklifler',detail:expiredOffers.length+' gönderilmiş teklifin geçerlilik tarihi geçti.',count:expiredOffers.length,to:'/admin/teklifler',tone:'warning'}]:[])
 ]
}

export function filterDashboardProjects(projects,query='') {
 const normalized=String(query).toLocaleLowerCase('tr')
 return projects.map(project=>({
  id:project.id,
  name:project.name,
  owner:project.owner||project.client||'Proje ekibi',
  date:project.dueDate||project.date||'Tarih yok',
  status:project.status||'Planlandı',
  progress:Math.max(0,Math.min(100,Number(project.progress)||0))
 })).filter(project=>(project.name+' '+project.owner+' '+project.status).toLocaleLowerCase('tr').includes(normalized)).slice(0,5)
}
