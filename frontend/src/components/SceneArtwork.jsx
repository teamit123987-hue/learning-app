import React from 'react';
import { animated, useSpring } from '@react-spring/web';

export function CampusHeroScene() {
  return (
    <div className="relative h-full min-h-[260px] w-full overflow-hidden bg-gradient-to-b from-amber-300 via-orange-200 to-amber-100">
      {/* Golden-hour sky & sun glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 24%, rgba(255,244,196,0.95) 0%, rgba(245,158,11,0.45) 38%, rgba(19,38,69,0.28) 100%)'
        }}
      />

      {/* Illustrated IPS School Campus */}
      <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMax slice" className="relative h-full w-full">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#fde68a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e7d9c4" />
            <stop offset="100%" stopColor="#cbb598" />
          </linearGradient>
        </defs>

        <rect width="560" height="320" fill="url(#skyGrad)" />
        {/* Warm clouds */}
        <ellipse cx="140" cy="54" rx="85" ry="18" fill="#ffffff" opacity="0.55" />
        <ellipse cx="420" cy="46" rx="105" ry="20" fill="#ffffff" opacity="0.5" />
        <circle cx="430" cy="86" r="34" fill="#fffbeb" opacity="0.85" />

        {/* Distant hills */}
        <path d="M0 245 Q130 190 280 230 T560 215 L560 320 L0 320 Z" fill="#c2a382" opacity="0.5" />

        {/* Main IPS Campus Building */}
        <rect x="64" y="106" width="432" height="174" rx="6" fill="url(#wallGrad)" stroke="#8c7256" strokeWidth="2" />
        {/* Side decorative sandstone pillars */}
        <rect x="64" y="106" width="44" height="174" fill="#a88c6d" />
        <rect x="452" y="106" width="44" height="174" fill="#a88c6d" />
        {/* Roof parapet */}
        <rect x="56" y="96" width="448" height="14" rx="4" fill="#6d4c3d" />

        {/* IPS Navy Signboard on Campus Facade */}
        <rect x="148" y="114" width="264" height="52" rx="6" fill="#132645" stroke="#b8862b" strokeWidth="2.5" />
        <text x="280" y="135" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800" fontFamily="serif">
          INTERNATIONAL PIONEERS SCHOOL
        </text>
        <text x="280" y="152" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700" letterSpacing="1.5">
          CAMBRIDGE PRIMARY &amp; LOWER SECONDARY
        </text>

        {/* Balcony & Windows */}
        <rect x="190" y="178" width="180" height="30" rx="3" fill="#f8f5ee" stroke="#8c7256" strokeWidth="1.5" />
        {[120, 152, 376, 408].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="176" width="24" height="34" rx="2" fill="#1e3a68" stroke="#f8f5ee" strokeWidth="2" />
            <rect x={wx} y="226" width="24" height="34" rx="2" fill="#1e3a68" stroke="#f8f5ee" strokeWidth="2" />
          </g>
        ))}

        {/* Grand Wooden Entrance Doors */}
        <rect x="242" y="218" width="76" height="62" rx="4" fill="#6b2b1f" stroke="#b8862b" strokeWidth="2" />
        <line x1="280" y1="218" x2="280" y2="280" stroke="#b8862b" strokeWidth="2" />
        <circle cx="272" cy="252" r="2.5" fill="#fbbf24" />
        <circle cx="288" cy="252" r="2.5" fill="#fbbf24" />

        {/* Campus Flagpole */}
        <line x1="518" y1="44" x2="518" y2="280" stroke="#475569" strokeWidth="3.5" />
        <path d="M518 48 L552 58 L518 70 Z" fill="#8f1d21" />

        {/* Courtyard Foreground */}
        <rect x="0" y="280" width="560" height="40" fill="#475569" />
        <rect x="0" y="280" width="560" height="8" fill="#cbd5e1" />
        {/* Palm silhouettes */}
        <rect x="26" y="175" width="8" height="105" fill="#5c4033" />
        <path d="M30 176 Q10 154 -4 170 M30 176 Q18 144 36 142 M30 176 Q52 152 62 170" stroke="#1a5e56" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>

      {/* Bottom Pill Badges matching learning-app-tau-seven */}
      <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#132645]/85 px-3.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs shadow">
          International Pioneers School • IPS
        </span>
        <span className="rounded-full bg-[#1a5e56]/90 px-3.5 py-1.5 text-[11px] font-bold text-emerald-50 backdrop-blur-xs shadow">
          Cambridge Stages 1–9
        </span>
      </div>
    </div>
  );
}

export function StageSceneBanner({ variant = 'oasis' }) {
  if (variant === 'oasis') {
    return (
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id="oasisSkyRich" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="45%" stopColor="#7dd3fc" />
            <stop offset="78%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="sandBack" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="sandFront" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="60%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="oasisPool" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
        </defs>
        <rect width="400" height="160" fill="url(#oasisSkyRich)" />
        <ellipse cx="105" cy="34" rx="58" ry="12" fill="#ffffff" opacity="0.55" />
        <ellipse cx="290" cy="40" rx="70" ry="14" fill="#ffffff" opacity="0.5" />
        <circle cx="215" cy="64" r="24" fill="#fef3c7" opacity="0.9" />
        {/* Warm desert dunes */}
        <path d="M0 98 Q85 72 195 96 T400 84 L400 160 L0 160 Z" fill="url(#sandBack)" />
        {/* Shimmering Oasis Water */}
        <ellipse cx="165" cy="126" rx="115" ry="18" fill="url(#oasisPool)" opacity="0.9" />
        <ellipse cx="155" cy="126" rx="75" ry="6" fill="#bae6fd" opacity="0.4" />
        {/* Grass & sandy path foreground */}
        <path d="M0 120 Q120 134 250 118 T400 124 L400 160 L0 160 Z" fill="url(#sandFront)" />
        <path d="M0 132 Q60 116 120 138 L0 160 Z" fill="#15803d" opacity="0.85" />
        <path d="M310 136 Q355 112 400 128 L400 160 L300 160 Z" fill="#166534" opacity="0.85" />
        {/* Left & Right Date Palm Trees */}
        <path d="M36 142 Q42 96 46 56" stroke="#78350f" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M46 56 Q16 40 2 56 M46 56 Q22 24 44 18 M46 56 Q68 28 84 46 M46 56 Q72 48 80 68" stroke="#16a34a" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        <path d="M112 114 Q114 90 116 68" stroke="#92400e" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M116 68 Q94 58 84 70 M116 68 Q106 46 122 44 M116 68 Q138 52 146 68" stroke="#22c55e" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M358 148 Q350 96 346 46" stroke="#78350f" strokeWidth="7.5" fill="none" strokeLinecap="round" />
        <path d="M346 46 Q312 34 300 50 M346 46 Q334 16 354 14 M346 46 Q378 24 394 44 M346 46 Q378 52 388 70" stroke="#15803d" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        {/* Illustrated Standing Arabian Camel matching reference */}
        <g transform="translate(238, 68)">
          <ellipse cx="32" cy="40" rx="22" ry="15" fill="#d97706" />
          <path d="M16 32 Q30 12 46 32 Z" fill="#b45309" />
          {/* Neck & friendly head */}
          <path d="M46 40 Q62 42 64 18 L72 14 L74 22 Q68 26 60 44 Z" fill="#d97706" />
          <circle cx="71" cy="15" r="7" fill="#d97706" />
          <ellipse cx="76" cy="17" rx="4.5" ry="3.5" fill="#f59e0b" />
          <circle cx="71" cy="14" r="1.4" fill="#1e293b" />
          {/* 4 Camel legs */}
          <line x1="18" y1="48" x2="15" y2="74" stroke="#b45309" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="25" y1="49" x2="27" y2="74" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          <line x1="40" y1="49" x2="39" y2="74" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          <line x1="47" y1="48" x2="52" y2="74" stroke="#b45309" strokeWidth="4.2" strokeLinecap="round" />
        </g>
        <rect x="0" y="0" width="400" height="160" fill="rgba(19, 38, 69, 0.22)" />
      </svg>
    );
  }

  if (variant === 'harbour') {
    return (
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id="harbourSkyRich" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="65%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
          <linearGradient id="seaRich" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="50%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#132645" />
          </linearGradient>
        </defs>
        <rect width="400" height="160" fill="url(#harbourSkyRich)" />
        <ellipse cx="140" cy="30" rx="68" ry="13" fill="#ffffff" opacity="0.65" />
        <ellipse cx="320" cy="36" rx="54" ry="11" fill="#ffffff" opacity="0.55" />
        {/* Warm rocky coastal hills */}
        <path d="M0 94 L62 56 L132 82 L212 48 L295 80 L365 52 L400 72 L400 105 L0 105 Z" fill="#b45309" opacity="0.55" />
        <path d="M0 98 L45 78 L92 94 L165 76 L245 96 L400 88 L400 106 L0 106 Z" fill="#92400e" opacity="0.65" />
        {/* Town waterfront buildings */}
        <rect x="110" y="84" width="22" height="16" fill="#fef3c7" opacity="0.88" />
        <rect x="136" y="80" width="28" height="20" fill="#fde68a" opacity="0.88" />
        <rect x="168" y="86" width="20" height="14" fill="#fef3c7" opacity="0.88" />
        {/* Turquoise Bay Sea */}
        <rect x="0" y="98" width="400" height="62" fill="url(#seaRich)" />
        <path d="M18 128 Q58 122 96 128 M120 144 Q165 138 212 144 M295 132 Q338 126 378 132" stroke="#bae6fd" strokeWidth="2" fill="none" opacity="0.55" />
        {/* Grand Traditional Wooden Dhow Sailboat */}
        <g transform="translate(175, 18)">
          <path d="M22 94 L118 92 Q105 114 88 116 L36 116 Q22 108 22 94 Z" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
          <path d="M28 98 L112 96" stroke="#b45309" strokeWidth="3" />
          {/* Tall wooden mast & booming lateen white sail */}
          <line x1="74" y1="16" x2="74" y2="94" stroke="#451a03" strokeWidth="3.5" />
          <line x1="20" y1="8" x2="108" y2="80" stroke="#78350f" strokeWidth="2.5" />
          <path d="M74 18 Q112 42 108 82 L44 86 Q62 52 74 18 Z" fill="#fffbeb" opacity="0.96" />
          <path d="M72 26 Q52 54 34 78 L72 78 Z" fill="#fef3c7" opacity="0.9" />
          {/* Flag */}
          <polygon points="74,10 88,15 74,20" fill="#dc2626" />
        </g>
        <rect x="0" y="0" width="400" height="160" fill="rgba(13, 62, 66, 0.2)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="fortSkyRich" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="60%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
        <linearGradient id="fortWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7cfa8" />
          <stop offset="100%" stopColor="#b89467" />
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#fortSkyRich)" />
      <ellipse cx="92" cy="30" rx="64" ry="13" fill="#ffffff" opacity="0.65" />
      <ellipse cx="325" cy="26" rx="52" ry="12" fill="#ffffff" opacity="0.6" />
      {/* Warm mountain ridge behind fort */}
      <path d="M0 98 L75 56 L160 80 L255 46 L345 78 L400 58 L400 128 L0 128 Z" fill="#9a3412" opacity="0.48" />
      {/* Lush Oasis Palm Canopy */}
      <path d="M0 120 Q120 105 400 120 L400 160 L0 160 Z" fill="#15803d" opacity="0.85" />
      {[28, 72, 326, 368].map((px) => (
        <g key={px}>
          <rect x={px} y="92" width="6" height="44" fill="#78350f" />
          <path d={`M${px + 3} 92 Q${px - 18} 82 ${px - 24} 96 M${px + 3} 92 Q${px + 3} 70 ${px + 18} 74 M${px + 3} 92 Q${px + 24} 84 ${px + 28} 98`} stroke="#16a34a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* Grand Round Sandstone Fort matching reference */}
      <rect x="96" y="84" width="208" height="58" rx="4" fill="#c7a57b" stroke="#9a774e" strokeWidth="1.5" />
      <rect x="148" y="38" width="104" height="104" rx="8" fill="url(#fortWall)" stroke="#8c673e" strokeWidth="1.8" />
      {[150, 166, 182, 198, 214, 230, 246].map((bx) => (
        <rect key={bx} x={bx - 4} y="30" width="10" height="10" rx="1.5" fill="#f3dfc1" />
      ))}
      {[100, 120, 268, 288].map((bx) => (
        <rect key={bx} x={bx} y="76" width="11" height="9" rx="1.5" fill="#e7cfa8" />
      ))}
      {/* Arched wooden fort gate */}
      <path d="M186 142 L186 106 Q200 92 214 106 L214 142 Z" fill="#5c2b1c" stroke="#92400e" strokeWidth="2" />
      <rect x="0" y="138" width="400" height="22" fill="#d97706" opacity="0.55" />
      <rect x="0" y="0" width="400" height="160" fill="rgba(19, 38, 69, 0.25)" />
    </svg>
  );
}

export function SalemMascot({ outfit = 'classic_kuma', size = 44 }) {
  const float = useSpring({
    from: { y: 0 },
    to: async (next) => {
      while (true) {
        await next({ y: -3 });
        await next({ y: 2 });
      }
    },
    config: { mass: 1.8, tension: 90, friction: 12 }
  });

  const accessory =
    outfit === 'desert_explorer'
      ? '🥽'
      : outfit === 'science_lab'
      ? '🥼'
      : outfit === 'golden_cape'
      ? '👑'
      : outfit === 'scholar_specs'
      ? '👓'
      : '🧢';

  return (
    <animated.div
      style={{ width: size, height: size, transform: float.y.to((y) => `translateY(${y}px)`) }}
      className="relative flex shrink-0 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-900/40 border border-amber-300/60 shadow-xs select-none"
    >
      <span className="text-2xl leading-none">🦊</span>
      <span className="absolute -top-2 -right-1.5 text-sm leading-none drop-shadow">{accessory}</span>
    </animated.div>
  );
}
