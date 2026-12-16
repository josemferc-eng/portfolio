export default function Stack(){
  return <svg className="stack" viewBox="-320 -245 640 490" aria-hidden="true">
    <defs>
      <pattern id="mesh" width="64" height="36" patternUnits="userSpaceOnUse">
        <path d="M0 0L64 36M0 36L64 0" stroke="#82cfc5" opacity=".16" strokeWidth=".7"/>
        <circle cx="32" cy="18" r="1.5" fill="#88cfbe" opacity=".32"/>
      </pattern>
      <radialGradient id="fade"><stop offset=".45" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="edge"><ellipse rx="320" ry="245" fill="url(#fade)"/></mask>
      <linearGradient id="surface" x2="1" y2="1"><stop stopColor="#345455"/><stop offset=".48" stopColor="#13272b"/><stop offset="1" stopColor="#1a353a"/></linearGradient>
      <linearGradient id="rim"><stop stopColor="#2c5151"/><stop offset=".45" stopColor="#0e181e"/><stop offset=".5" stopColor="#284345"/><stop offset=".54" stopColor="#142629"/><stop offset="1" stopColor="#102127"/></linearGradient>
      <filter id="halo" x="-80%" y="-100%" width="260%" height="300%"><feGaussianBlur stdDeviation="10"/></filter>
      <path id="plate" d="M-151 -8L-14 -85Q0 -93 14 -85L151 -8Q165 0 151 8L14 85Q0 93 -14 85L-151 8Q-165 0 -151 -8Z"/>
    </defs>
    <rect x="-320" y="-245" width="640" height="490" fill="url(#mesh)" mask="url(#edge)"/>
    {[1,-1].map(s=><g key={s} transform={`scale(${s} ${s})`}>
      {["M90 36l86 48h53l42 24","M60 60l95 54v27l57 32","M120 16l65 37h76","M22 90l85 48v36l34 19","M130 -35l93 -52v-30l42 -24"].map((d,i)=><g key={d}>
        <path d={d} fill="none" stroke="#438378" strokeWidth="1.3"/>
        <circle r="3" fill="#74ffcf"><animateMotion dur={4+i+"s"} path={d} repeatCount="indefinite"/></circle>
      </g>)}
      {[[271,108],[212,173],[261,53],[141,193],[265,-141],[-254,34]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}><circle r="7" stroke="#357b6f" fill="#0b1a1c"/><circle r="3" fill="#6affcf"/></g>)}
    </g>)}
    {[76,-4,-84].map((y,i)=><g key={y} transform={`translate(0 ${y})`}>
      <use href="#plate" y="26" fill="#48ffbe" opacity=".45" filter="url(#halo)"/>
      <use href="#plate" y="23" fill="#67fccc"/>
      <path d="M-158 0v18q0 5 7 9l137 77q14 8 28 0l137 -77q7 -4 7 -9V0" fill="url(#rim)" stroke="#63908b"/>
      <use href="#plate" fill="url(#surface)" stroke={i===2?"#9affdf":"#75b8ae"} strokeWidth="1.6"/>
      <use href="#plate" transform="scale(.9)" fill="url(#mesh)" stroke="#579089"/>
      {[0,1,2].map(n=><circle key={n} cx={-132+n*10} cy={27+n*5.6} r="2.6" fill="#79ffce"/>)}
      {Array.from({length:11},(_,n)=><path key={n} d={`M${80+n*5} ${54-n*2.8}v8`} stroke="#65968c" strokeWidth="2"/>)}
    </g>)}
    <g transform="translate(0 -84) scale(1 .68)" fill="none" stroke="#7fffd4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
      <path id="code" d="M-30 -24l-30 24 30 24M30 -24l30 24 -30 24M12 -42l-24 84"/>
      <use href="#code" filter="url(#halo)"/>
    </g>
  </svg>
}
