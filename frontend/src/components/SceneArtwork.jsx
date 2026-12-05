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
      <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id="oasisSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="60%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#oasisSky)" />
        <circle cx="315" cy="42" r="24" fill="#fef3c7" opacity="0.9" />
        <path d="M0 112 Q110 82 220 108 T400 98 L400 150 L0 150 Z" fill="#d97706" opacity="0.85" />
        <path d="M0 128 Q160 108 400 124 L400 150 L0 150 Z" fill="#92400e" opacity="0.7" />
        {/* Palm Tree Left */}
        <rect x="34" y="64" width="7" height="70" fill="#78350f" />
        <path d="M37 64 Q14 48 6 66 M37 64 Q36 38 56 44 M37 64 Q62 54 68 72" stroke="#15803d" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="0" y="0" width="400" height="150" fill="rgba(19, 38, 69, 0.25)" />
      </svg>
    );
  }

  if (variant === 'harbour') {
    return (
      <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id="harbourSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0d7377" />
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#harbourSky)" />
        <path d="M0 84 L90 52 L190 80 L290 48 L400 84 L400 112 L0 112 Z" fill="#78350f" opacity="0.45" />
        <rect x="0" y="100" width="400" height="50" fill="#0e7490" />
        {/* Wooden Dhow Sailboat */}
        <path d="M210 105 L288 105 L276 122 L222 122 Z" fill="#78350f" />
        <line x1="250" y1="54" x2="250" y2="105" stroke="#fef3c7" strokeWidth="2.5" />
        <polygon points="250,56 286,96 250,96" fill="#fef3c7" opacity="0.95" />
        <rect x="0" y="0" width="400" height="150" fill="rgba(13, 62, 66, 0.28)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="fortSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#132645" />
          <stop offset="55%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <rect width="400" height="150" fill="url(#fortSky)" />
      <path d="M0 100 L120 62 L240 88 L350 56 L400 85 L400 150 L0 150 Z" fill="#475569" opacity="0.45" />
      {/* Historic Round Fortress */}
      <rect x="155" y="46" width="90" height="86" rx="4" fill="#d6b892" />
      <rect x="112" y="76" width="176" height="56" rx="4" fill="#bfa07a" />
      {[155, 173, 191, 209, 227].map((bx) => (
        <rect key={bx} x={bx} y="38" width="12" height="10" fill="#e7d3b7" />
      ))}
      <rect x="0" y="122" width="400" height="28" fill="#15803d" opacity="0.65" />
      <rect x="0" y="0" width="400" height="150" fill="rgba(19, 38, 69, 0.34)" />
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
