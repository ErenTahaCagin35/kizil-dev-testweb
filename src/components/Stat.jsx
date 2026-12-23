export function Stat({label,value,change,ic:Icon}){
 return <div className="stat-card">
  <div className="stat-top"><span>{label}</span><Icon size={18}/></div>
  <strong>{value}</strong>
  <small className="stat-change">{change}</small>
 </div>
}
