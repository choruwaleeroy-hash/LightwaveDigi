type IconProps = { size?: number; className?: string };

const Shadow = ({ cx=32,cy=58,rx=18,ry=3.5,opacity=0.45 }: any) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`rgba(0,0,0,${opacity})`} />;

const Shine = ({ id }: { id: string }) => (
  <>
    <defs><radialGradient id={`${id}-sh`} cx="30%" cy="15%" r="45%"><stop offset="0%" stopColor="white" stopOpacity="0.7"/><stop offset="60%" stopColor="white" stopOpacity="0.08"/><stop offset="100%" stopColor="white" stopOpacity="0"/></radialGradient></defs>
    <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#${id}-sh)`}/>
  </>
);

const Base = ({ id, from, to }: { id:string; from:string; to:string }) => (
  <>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={from}/><stop offset="100%" stopColor={to}/></linearGradient>
      <linearGradient id={`${id}-e`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(255,255,255,0.3)"/><stop offset="100%" stopColor="rgba(0,0,0,0.2)"/></linearGradient>
    </defs>
    <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#${id}-b)`}/>
    <rect x="6" y="6" width="52" height="52" rx="16" fill="none" stroke={`url(#${id}-e)`} strokeWidth="1"/>
  </>
);

export function Bolt3D({ size=44, className }: IconProps) {
  const id='bolt3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs><linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1B263B"/><stop offset="100%" stopColor="#2d3a52"/></linearGradient><linearGradient id={`${id}-bolt`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#d4956b"/></linearGradient></defs>
      <Shadow cx={32} cy={58} rx={16} ry={3}/>
      <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#${id}-bg)`}/>
      <rect x="6" y="6" width="52" height="52" rx="16" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
      <path d="M36 14 L20 36 L30 36 L28 50 L44 28 L34 28 Z" fill={`url(#${id}-bolt)`} stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
      <Shine id={id}/>
    </svg>
  );
}

export function Globe3D({ size=56, className }: IconProps) {
  const id='globe3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#1B263B" to="#2d3a52"/>
      <g><circle cx="32" cy="32" r="14" fill="none" stroke="white" strokeWidth="2"/><ellipse cx="32" cy="32" rx="6" ry="14" fill="none" stroke="white" strokeWidth="1.6"/><ellipse cx="32" cy="32" rx="14" ry="6" fill="none" stroke="white" strokeWidth="1.6"/><line x1="18" y1="32" x2="46" y2="32" stroke="white" strokeWidth="1.6"/><line x1="32" y1="18" x2="32" y2="46" stroke="white" strokeWidth="1.6"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Palette3D({ size=56, className }: IconProps) {
  const id='palette3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#B86333" to="#a05428"/>
      <g><path d="M32 18 C22 18 15 25 15 33 C15 41 22 47 30 47 C32 47 33 46 33 44 C33 42 32 41 32 39 C32 37 34 36 36 36 L40 36 C45 36 49 32 49 27 C49 21 42 18 32 18 Z" fill="white" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/><circle cx="23" cy="27" r="2.6" fill="#1B263B"/><circle cx="30" cy="23" r="2.6" fill="#B86333"/><circle cx="38" cy="25" r="2.6" fill="#d4956b"/><circle cx="25" cy="36" r="2.6" fill="#2d3a52"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Rocket3D({ size=56, className }: IconProps) {
  const id='rocket3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#1B263B" to="#2d3a52"/>
      <g><path d="M32 16 C38 22 42 30 42 38 L32 48 L22 38 C22 30 26 22 32 16 Z" fill="white" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/><circle cx="32" cy="30" r="3.5" fill="#B86333"/><path d="M22 38 L18 44 L24 42 Z" fill="#d4956b"/><path d="M42 38 L46 44 L40 42 Z" fill="#d4956b"/><path d="M28 46 L32 54 L36 46 Z" fill="#d4956b"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Target3D({ size=56, className }: IconProps) {
  const id='target3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#B86333" to="#a05428"/>
      <g fill="none" stroke="white" strokeWidth="2"><circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="8.5"/><circle cx="32" cy="32" r="3.5" fill="white"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Chart3D({ size=56, className }: IconProps) {
  const id='chart3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#1B263B" to="#2d3a52"/>
      <g fill="white"><rect x="18" y="36" width="5" height="12" rx="1.2"/><rect x="26" y="30" width="5" height="18" rx="1.2"/><rect x="34" y="24" width="5" height="24" rx="1.2"/><rect x="42" y="18" width="5" height="30" rx="1.2" fill="#d4956b"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Mail3D({ size=56, className }: IconProps) {
  const id='mail3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#B86333" to="#a05428"/>
      <g><rect x="16" y="22" width="32" height="22" rx="3.5" fill="white" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/><path d="M16 24 L32 36 L48 24" fill="none" stroke="#1B263B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Chat3D({ size=56, className }: IconProps) {
  const id='chat3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#1B263B" to="#2d3a52"/>
      <g><path d="M20 22 H44 C46 22 48 24 48 26 V38 C48 40 46 42 44 42 H30 L24 48 V42 H20 C18 42 16 40 16 38 V26 C16 24 18 22 20 22 Z" fill="white" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/><circle cx="26" cy="32" r="2" fill="#1B263B"/><circle cx="32" cy="32" r="2" fill="#B86333"/><circle cx="38" cy="32" r="2" fill="#d4956b"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Phone3D({ size=56, className }: IconProps) {
  const id='phone3d';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <Shadow/><Base id={id} from="#25D366" to="#128C7E"/>
      <g fill="white"><path d="M22 20 C22 18 24 16 26 16 L30 16 L33 24 L29 27 C31 32 34 35 39 37 L42 33 L50 36 L50 40 C50 42 48 44 46 44 C33 44 22 33 22 20 Z"/></g>
      <Shine id={id}/>
    </svg>
  );
}

export function Sparkle3D(_props: IconProps) { return null; }
