export function mergeCalendarSeed(stored,initial){
 const merged=new Map((Array.isArray(initial)?initial:[]).map(item=>[item.id,item]))
 ;(Array.isArray(stored)?stored:[]).forEach(item=>merged.set(item.id,item))
 return [...merged.values()]
}
