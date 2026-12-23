export function filterSupportTickets(tickets,{customerId='all',status='Tümü',priority='Tümü',query=''}={}) {
 const normalized=String(query).trim().toLocaleLowerCase('tr')
 return tickets.filter(ticket=>
  (customerId==='all'||(ticket.customerId||'studio')===customerId)&&
  (status==='Tümü'||ticket.status===status)&&
  (priority==='Tümü'||(ticket.priority||'Normal')===priority)&&
  [ticket.id,ticket.title,ticket.project,ticket.assignee].join(' ').toLocaleLowerCase('tr').includes(normalized)
 )
}

export function getSupportTicketStats(tickets) {
 const open=tickets.filter(ticket=>ticket.status!=='Kapatıldı')
 return {
  openCount:open.length,
  urgentCount:open.filter(ticket=>ticket.priority==='Yüksek').length,
  closedCount:tickets.length-open.length,
  totalCount:tickets.length
 }
}

export function validateSupportTicketDraft(draft,customers) {
 if(!String(draft.title||'').trim()||!String(draft.message||'').trim()||!draft.customerId)
  return 'Başlık, müşteri ve ilk mesaj alanları zorunludur.'
 const customer=customers.find(item=>item.id===draft.customerId)
 if(!customer||customer.status==='Arşivlendi')
  return 'Arşivlenmiş müşteri için yeni destek talebi açılamaz. Önce müşteriyi yeniden aktifleştirin.'
 return ''
}
