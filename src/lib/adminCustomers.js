export function filterAdminCustomers(customers,{query='',status='Tümü',segment='Tümü',sort='recent'}={}) {
 const normalized=String(query).trim().toLocaleLowerCase('tr')
 const filtered=customers.filter(customer=>
  (status==='Tümü'||customer.status===status)&&
  (segment==='Tümü'||customer.segment===segment)&&
  [customer.name,customer.contact,customer.email,customer.phone,customer.sector]
   .join(' ').toLocaleLowerCase('tr').includes(normalized)
 )
 return [...filtered].sort((a,b)=>
  sort==='name'?String(a.name||'').localeCompare(String(b.name||''),'tr'):
  sort==='status'?String(a.status||'').localeCompare(String(b.status||''),'tr'):
  String(b.createdAt||'').localeCompare(String(a.createdAt||''))
 )
}

export function paginateAdminCustomers(customers,page,pageSize=6) {
 const safePageSize=Math.max(1,Math.floor(Number(pageSize)||6))
 const pageCount=Math.max(1,Math.ceil(customers.length/safePageSize))
 const currentPage=Math.min(pageCount,Math.max(1,Math.floor(Number(page)||1)))
 return {
  page:currentPage,
  pageCount,
  visible:customers.slice((currentPage-1)*safePageSize,currentPage*safePageSize)
 }
}

export function validateAdminCustomerDraft(draft) {
 if(!String(draft.name||'').trim()||!String(draft.email||'').trim())
  return 'Firma adı ve e-posta alanları zorunludur.'
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(draft.email).trim()))
  return 'Geçerli bir e-posta adresi girin.'
 return ''
}
