export function normalizeAdminEmail(value){
 return String(value??'').trim().toLocaleLowerCase('en')
}

export function isAdminEmailTaken(email,profileEmail,team=[]){
 const normalized=normalizeAdminEmail(email)
 if(!normalized)return false
 return normalized===normalizeAdminEmail(profileEmail)||team.some(member=>normalizeAdminEmail(member.email)===normalized)
}

export function createAdminAuditEntry({id,action,actor,createdAt='Şimdi'}){
 return {id,action,actor:actor||'Yönetici',createdAt}
}

export function prependAdminAudit(audit,entry,limit=40){
 return [entry,...(Array.isArray(audit)?audit:[])].slice(0,Math.max(0,limit))
}

export function updateAdminTeamMember(team,id,patch){
 const current=(team||[]).find(member=>member.id===id)
 if(!current)return {team, current:null, changed:false}
 const changed=Object.keys(patch||{}).some(key=>current[key]!==patch[key])
 if(!changed)return {team,current,changed:false}
 return {team:team.map(member=>member.id===id?{...member,...patch}:member),current,changed:true}
}

export function toggleAdminPermission(permissions,role,permission){
 const current=permissions?.[role]||[]
 const enabled=!current.includes(permission)
 return {
  enabled,
  permissions:{
   ...(permissions||{}),
   [role]:enabled?[...current,permission]:current.filter(item=>item!==permission)
  }
 }
}
