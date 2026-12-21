export function createAdminRecordId(prefix,random=Math.random,now=Date.now){
 return prefix+'-'+now()+'-'+random().toString(36).slice(2,7)
}

export function createAdminNotification({eventId,id,title,detail,category,link}){
 return {id:eventId?'ntf-'+eventId:id,title,detail,category,createdAt:'Şimdi',read:false,link}
}

export function createAdminActivity({eventId,id,title,detail,category}){
 return {id:eventId?'act-ntf-'+eventId:id,title,detail,actor:'Yönetim',createdAt:'Şimdi',category}
}

export function prependUniqueRecord(records,record,limit=100){
 const current=Array.isArray(records)?records:[]
 if(current.some(item=>item.id===record.id))return current
 return [record,...current].slice(0,limit)
}
