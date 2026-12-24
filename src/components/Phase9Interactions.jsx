import {Link} from 'react-router-dom'

export function InteractiveSurface({as:Element='article',className='',children,...props}) {
 return <Element className={['phase9-interactive-surface',className].filter(Boolean).join(' ')} {...props}>{children}</Element>
}

export function MicroAction({to,onClick,children,className='',...props}) {
 const classes=['phase9-micro-action',className].filter(Boolean).join(' ')
 return to
  ? <Link className={classes} to={to} {...props}>{children}</Link>
  : <button className={classes} type="button" onClick={onClick} {...props}>{children}</button>
}
