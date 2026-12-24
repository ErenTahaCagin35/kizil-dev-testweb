export function TechnologyAtmosphere({variant='mesh'}) {
 return <div className={'phase9-atmosphere phase9-atmosphere-'+variant} aria-hidden="true">
  <div className="phase9-atmosphere-grid"/>
  <div className="phase9-atmosphere-orbit orbit-a"/>
  <div className="phase9-atmosphere-orbit orbit-b"/>
  <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid meet">
   <path d="M40 330 160 210 260 270 390 110 590 185" />
   <path d="M80 90 215 160 360 45 545 105" />
   <circle cx="160" cy="210" r="5"/><circle cx="390" cy="110" r="6"/><circle cx="545" cy="105" r="4"/>
  </svg>
 </div>
}
