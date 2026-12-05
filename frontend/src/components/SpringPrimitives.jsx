import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  animated,
  useSpring,
  useTransition,
  useTrail,
  config
} from '@react-spring/web';

export function SpringNumber({ value, suffix = '', className = '' }) {
  const { num } = useSpring({
    from: { num: 0 },
    to: { num: Number(value) || 0 },
    config: { mass: 1, tension: 170, friction: 22 }
  });
  return (
    <animated.span className={className}>
      {num.to((n) => `${Math.round(n)}${suffix}`)}
    </animated.span>
  );
}

export function SpringButton({
  children,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  title,
  'aria-label': ariaLabel
}) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const style = useSpring({
    transform: disabled
      ? 'scale(1) translateY(0px)'
      : pressed
      ? 'scale(0.95) translateY(1px)'
      : hovered
      ? 'scale(1.025) translateY(-1px)'
      : 'scale(1) translateY(0px)',
    config: { tension: 420, friction: 20 }
  });

  return (
    <animated.button
      type={type}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      style={style}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => !disabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      className={className}
    >
      {children}
    </animated.button>
  );
}

export function SpringCard({ children, className = '', onClick, hoverLift = true, delay = 0 }) {
  const [hovered, setHovered] = useState(false);

  const mount = useSpring({
    from: { opacity: 0, y: 18, scale: 0.98 },
    to: { opacity: 1, y: 0, scale: 1 },
    delay,
    config: config.gentle
  });

  const interact = useSpring({
    transform: hoverLift && hovered ? 'translateY(-4px) scale(1.012)' : 'translateY(0px) scale(1)',
    boxShadow:
      hoverLift && hovered
        ? '0 18px 34px -14px rgba(19, 38, 69, 0.22)'
        : '0 8px 22px -12px rgba(19, 38, 69, 0.12)',
    config: { tension: 320, friction: 22 }
  });

  return (
    <animated.div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ...mount, ...interact }}
      className={className}
    >
      {children}
    </animated.div>
  );
}

export function SpringTiltCard({ children, className = '', onClick, delay = 0 }) {
  const [{ xys }, api] = useSpring(() => ({
    xys: [0, 0, 1],
    config: { mass: 1.5, tension: 320, friction: 24 }
  }));

  const mount = useSpring({
    from: { opacity: 0, y: 20 },
    to: { opacity: 1, y: 0 },
    delay,
    config: config.gentle
  });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    api.start({ xys: [-y * 8, x * 8, 1.018] });
  };

  return (
    <animated.div
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => api.start({ xys: [0, 0, 1] })}
      style={{
        ...mount,
        transform: xys.to((rx, ry, s) => `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`)
      }}
      className={className}
    >
      {children}
    </animated.div>
  );
}

export function SpringModal({ isOpen, onClose, children, maxWidth = 'max-w-lg' }) {
  const transitions = useTransition(isOpen, {
    from: { opacity: 0, scale: 0.9, y: 24 },
    enter: { opacity: 1, scale: 1, y: 0 },
    leave: { opacity: 0, scale: 0.94, y: 12 },
    config: { tension: 320, friction: 24 }
  });

  const content = transitions((styles, item) =>
    item ? (
      <animated.div
        style={{ opacity: styles.opacity }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-slate-900/55 backdrop-blur-xs"
        onClick={onClose}
      >
        <animated.div
          style={{
            opacity: styles.opacity,
            transform: styles.scale.to((s) => `scale(${s}) translateY(${styles.y.get()}px)`)
          }}
          className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl my-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </animated.div>
      </animated.div>
    ) : null
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}

export function SpringTabPanel({ viewKey, children }) {
  const transitions = useTransition(viewKey, {
    from: { opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.992)' },
    enter: { opacity: 1, transform: 'translate3d(0, 0px, 0) scale(1)' },
    leave: { opacity: 0, position: 'absolute', width: '100%', transform: 'translate3d(0, -10px, 0) scale(0.992)' },
    exitBeforeEnter: true,
    config: { tension: 280, friction: 26 }
  });

  return transitions((style, key) => (
    <animated.div key={key} style={style} className="w-full">
      {children}
    </animated.div>
  ));
}

export function SpringTrailList({ items, renderItem, className = '' }) {
  const trail = useTrail(items.length, {
    from: { opacity: 0, y: 16, scale: 0.97 },
    to: { opacity: 1, y: 0, scale: 1 },
    config: { tension: 280, friction: 24 }
  });

  return (
    <div className={className}>
      {trail.map((style, idx) => (
        <animated.div key={items[idx]?.id || idx} style={style}>
          {renderItem(items[idx], idx)}
        </animated.div>
      ))}
    </div>
  );
}

export function SpringProgressBar({ percent = 0, barClass = 'bg-teal-700', heightClass = 'h-2.5' }) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
  const spring = useSpring({
    width: `${clamped}%`,
    config: { tension: 140, friction: 22 }
  });
  return (
    <div className={`w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700 ${heightClass}`}>
      <animated.div style={spring} className={`${heightClass} rounded-full ${barClass}`} />
    </div>
  );
}

export function SpringMasteryRing({ value = 0, size = 128, stroke = 11, color = '#1a5e56', label = 'SmartScore' }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const { progress } = useSpring({
    from: { progress: 0 },
    to: { progress: clamped },
    config: { mass: 1.1, tension: 120, friction: 20 }
  });

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-slate-200 dark:text-slate-700"
        />
        <animated.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progress.to((p) => circumference - (p / 100) * circumference)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <SpringNumber value={clamped} className="text-2xl font-extrabold leading-none" />
        <span className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">{label}</span>
      </div>
    </div>
  );
}

const CONFETTI_ITEMS = ['⭐', '✨', '🎉', '🌟', '💫', '🎊', '🏆', '🎈'];

export function SpringCelebrationBurst({ triggerKey }) {
  const show = Boolean(triggerKey);
  const trail = useTrail(show ? CONFETTI_ITEMS.length : 0, {
    from: { opacity: 1, y: 0, x: 0, scale: 0.4, rotate: 0 },
    to: { opacity: 0, y: -78, x: 0, scale: 1.35, rotate: 220 },
    reset: true,
    config: { tension: 180, friction: 16 }
  });

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center overflow-visible">
      <div className="relative h-10 w-64">
        {trail.map((style, i) => {
          const angleOffset = (i - 3.5) * 38;
          return (
            <animated.span
              key={`${triggerKey}-${i}`}
              style={{
                opacity: style.opacity,
                left: `calc(50% + ${angleOffset}px)`,
                transform: style.y.to(
                  (y) => `translate3d(${(i % 2 === 0 ? 1 : -1) * 14}px, ${y}px, 0) scale(${style.scale.get()}) rotate(${style.rotate.get()}deg)`
                )
              }}
              className="absolute top-0 text-2xl select-none"
            >
              {CONFETTI_ITEMS[i]}
            </animated.span>
          );
        })}
      </div>
    </div>
  );
}
