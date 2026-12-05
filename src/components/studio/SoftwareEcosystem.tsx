type PanelProps = { x: number; y: number; tilt: number; variant: "web" | "software" | "mobile" | "automation" };
function Panel({ x, y, tilt, variant }: PanelProps) {
  const mobile = variant === "mobile";
  const w = mobile ? 76 : 146;
  return <g transform={`translate(${x} ${y}) skewY(${tilt})`}>
    <rect width={w} height={mobile ? 112 : 100} rx="7" fill="url(#eco-glass)" stroke="#fff" strokeWidth="1.5" filter="url(#eco-shadow)"/>
    <path d={`M7 0 H${w-7} Q${w} 0 ${w} 7 V20 H0 V7 Q0 0 7 0Z`} fill="url(#eco-header)"/>
    {[9,17,25].map(cx=><circle key={cx} cx={cx} cy="10" r="2" fill="#e2f2ff" opacity=".8"/>)}
    {variant==="web" && <><rect x="9" y="28" width="128" height="32" rx="3" fill="url(#eco-photo)"/><path d="M9 58 L39 36 62 52 84 31 137 60" fill="#d7e7f7" opacity=".65"/>{[0,1,2].map(i=><g key={i} transform={`translate(${9+i*44} 68)`}><rect width="39" height="16" rx="3" fill="#c7d9eb"/><rect y="20" width="29" height="3" rx="1.5" fill="#83a1bc"/></g>)}</>}
    {variant==="software" && <><rect x="7" y="27" width="29" height="65" rx="3" fill="#24415e"/>{[0,1,2,3].map(i=><rect key={i} x="12" y={33+i*12} width="18" height="3" rx="1.5" fill="#a9c5dd"/>)}{[0,1,2].map(i=><rect key={i} x={43+i*32} y="28" width="27" height="15" rx="3" fill="#bfd9ee"/>)}{[0,1,2,3].map(i=><g key={i}><rect x="43" y={49+i*10} width="94" height="8" rx="2" fill={i%2?"#d8e7f4":"#eef5fc"}/><rect x="48" y={52+i*10} width="34" height="2" rx="1" fill="#7298b9"/><rect x="110" y={52+i*10} width="20" height="2" rx="1" fill="#6ca2c8"/></g>)}</>}
    {variant==="mobile" && <><rect x="9" y="28" width="58" height="28" rx="4" fill="#a9cbea"/><path d="M17 49 29 39 39 46 58 35" stroke="#fff" strokeWidth="2" fill="none"/>{[0,1,2].map(i=><g key={i}><circle cx="16" cy={67+i*13} r="4" fill="#86aacc"/><rect x="24" y={65+i*13} width="35" height="3" rx="1.5" fill="#9bb6ce"/></g>)}</>}
    {variant==="automation" && <><path d="M73 43 V53 H30 V68 M73 53 H116 V68" stroke="#5f9cc9" strokeWidth="1.7" fill="none"/><rect x="54" y="28" width="38" height="19" rx="4" fill="#416f99"/><path d="M70 33 79 37.5 70 42Z" fill="#fff"/>{[13,99].map(x=><g key={x}><rect x={x} y="68" width="34" height="20" rx="4" fill="#b6d5eb"/><path d={`M${x+10} 78 l4 4 9 -9`} fill="none" stroke="#3676a2" strokeWidth="2" strokeLinecap="round"/></g>)}</>}
  </g>;
}
function Platform({ x, y, width = 166 }: { x: number; y: number; width?: number }) {
  const h=width*.31;
  const points=`${x-width/2},${y} ${x},${y-h/2} ${x+width/2},${y} ${x},${y+h/2}`;
  return <g filter="url(#eco-shadow)"><path d={`M${x-width/2} ${y} L${x} ${y+h/2} L${x+width/2} ${y} V${y+10} L${x} ${y+h/2+10} L${x-width/2} ${y+10}Z`} fill="#101d31"/><polygon points={points} fill="url(#eco-platform)" stroke="#526b87" strokeWidth="1"/><path d={`M${x-width/2+10} ${y} L${x} ${y+h/2-3} L${x+width/2-10} ${y}`} stroke="#639cce" strokeOpacity=".35" fill="none"/></g>;
}
const connections = [
 "M132 195 L132 218 Q132 230 145 234 L237 264 L284 292",
 "M510 195 L510 218 Q510 230 497 234 L403 264 L356 292",
 "M132 403 L132 372 Q132 360 146 355 L245 326 L285 308",
 "M510 403 L510 372 Q510 360 496 355 L395 326 L355 308"
];
export function SoftwareEcosystem() {
  return <div className="home-ecosystem"><svg viewBox="0 0 640 500" role="img" aria-label="Illustration of connected websites, business software, mobile apps and automated workflows" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eco-platform" x2=".15" y2="1"><stop stopColor="#456484"/><stop offset="1" stopColor="#1c304a"/></linearGradient>
      <linearGradient id="eco-glass" x2=".2" y2="1"><stop stopColor="#fff" stopOpacity=".97"/><stop offset="1" stopColor="#d7e6f5" stopOpacity=".94"/></linearGradient>
      <linearGradient id="eco-header" x2="1" y2=".9"><stop stopColor="#7eb5e3"/><stop offset="1" stopColor="#365f89"/></linearGradient>
      <linearGradient id="eco-photo" x2="0" y2="1"><stop stopColor="#5194cf"/><stop offset="1" stopColor="#e5eff8"/></linearGradient>
      <linearGradient id="eco-core" x2=".8" y2="1"><stop stopColor="#9de6ff"/><stop offset=".5" stopColor="#4d9fda"/><stop offset="1" stopColor="#214c83"/></linearGradient>
      <radialGradient id="eco-halo"><stop stopColor="#a0d2fb" stopOpacity=".5"/><stop offset="1" stopColor="#c7ddf3" stopOpacity="0"/></radialGradient>
      <filter id="eco-shadow" x="-35%" y="-35%" width="170%" height="190%"><feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#1c426c" floodOpacity=".16"/></filter>
      <filter id="eco-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <ellipse cx="320" cy="283" rx="315" ry="213" fill="url(#eco-halo)"/>
    <g fill="none" stroke="#b8cde1" strokeWidth="1" opacity=".36">{[0,1,2].map(i=><ellipse key={i} cx="320" cy="309" rx={150+i*49} ry={65+i*22}/>)}</g>
    <g fill="none" strokeLinecap="round">{connections.map((d,i)=><g key={d}><path d={d} stroke="#97bddb" strokeWidth="2"/><path d={d} className="eco-signal" style={{animationDelay:`${-i*1.05}s`}} stroke="#5dc9f5" strokeWidth="3" pathLength="100" strokeDasharray="12 88" filter="url(#eco-glow)"/></g>)}</g>
    <Platform x={132} y={195}/><Platform x={510} y={195}/><Platform x={132} y={403} width={190}/><Platform x={510} y={403} width={174}/>
    <g fill="#8cddf8" stroke="#c8f5ff" strokeWidth="1.5" filter="url(#eco-glow)">{[[132,195],[510,195],[132,403],[510,403]].map(([x,y])=><path key={x+":"+y} d={`M${x-14} ${y} L${x} ${y-7} L${x+14} ${y} L${x} ${y+7}Z`}/>)}</g>
    <Panel x={59} y={79} tilt={-13} variant="web"/><Panel x={437} y={49} tilt={13} variant="software"/>
    <Panel x={53} y={286} tilt={13} variant="automation"/><Panel x={474} y={287} tilt={-13} variant="mobile"/>
    <g fill="none"><ellipse cx="320" cy="320" rx="121" ry="54" stroke="#81b5dc" strokeWidth="2" opacity=".7"/><ellipse cx="320" cy="320" rx="121" ry="54" className="eco-orbit" stroke="#77d9ff" strokeWidth="4" pathLength="100" strokeDasharray="18 32 8 42" strokeLinecap="round" filter="url(#eco-glow)"/></g>
    <Platform x={320} y={309} width={194}/><Platform x={320} y={293} width={166}/>
    <path d="M251 282 320 257 389 282 320 308Z" fill="#a1dfff" opacity=".84" stroke="#c7f3ff" strokeWidth="2"/>
    <path d="M251 282 320 308 389 282 V296 L320 322 251 296Z" fill="#3b7caf" opacity=".82"/>
    <g filter="url(#eco-shadow)"><path d="M320 155 374 185 374 244 320 275 266 244 266 185Z" fill="url(#eco-core)" opacity=".93"/><path d="M320 155 374 185 320 215 266 185Z" fill="#b0e7ff"/><path d="M320 215 374 185 374 244 320 275Z" fill="#306ca4"/><path d="M320 155 374 185 374 244 320 275 266 244 266 185Z" fill="none" stroke="#c3ecff" strokeWidth="1.5"/><path d="M288 185 320 167 352 185 320 203Z" fill="#e9f9ff" opacity=".7"/></g>
    <path d="M282 245 320 267 358 245" fill="none" stroke="#87d8ff" strokeWidth="1.5" opacity=".75"/>
  </svg></div>;
}
