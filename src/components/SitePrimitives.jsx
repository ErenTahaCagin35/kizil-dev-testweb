import {Link} from 'react-router-dom'

export function Brand({light=false}){return <Link to="/" className={'brand '+(light?'brand-light':'')} aria-label="kızıl.dev ana sayfa"><img className="brand-logo" src="/kizil-dev-logo.png" alt="" /><span>kızıl<span className="brand-dot">.dev</span></span></Link>}
export function Button({children,to,onClick,variant='primary',className='',...p}){return to?<Link className={`btn ${variant} ${className}`} to={to} onClick={onClick} {...p}>{children}</Link>:<button className={`btn ${variant} ${className}`} onClick={onClick} {...p}>{children}</button>}
export function Orb({className=''}){return <div className={'orb '+className}/>}
export function SectionHead({eyebrow,title,desc,center=false}){return <div className={`section-head ${center?'center':''}`}><span className="eyebrow"><i/> {eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
