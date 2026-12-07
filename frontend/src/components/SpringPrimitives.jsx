import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  animated,
  useSpring,
  useTransition,
  useTrail,
  config
} from '@react-spring/web';

export function SpringNumber({ value, suffix = '', className = '' }) {
  const target = Number(value) || 0;
  const [{ num }, api] = useSpring(() => ({
    num: target,
    config: { mass: 1, tension: 180, friction: 22 }
  }));

  useEffect(() => {
    api.start({ num: target });
  }, [target, api]);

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
      ? 'scale(1) translate3d(0,0,0)'
      : pressed
      ? 'scale(0.93) translate3d(0,1.5px,0)'
      : hovered
      ? 'scale(1.03) translate3d(0,-1px,0)'
      : 'scale(1) translate3d(0,0,0)',
    config: { tension: 460, friction: 17 }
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
      onPointerCancel={() => setPressed(false)}
      className={`touch-manipulation ${className}`}
    >
      {children}
    </animated.button>
  );
}

export function SpringCard({ children, className = '', onClick, hoverLift = true, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const [mount] = useSpring(
    () => ({
      from: { y: 10, scale: 0.99 },
      to: { y: 0, scale: 1 },
      delay,
      config: { tension: 280, friction: 24 }
    }),
    []
  );

  const interact = useSpring({
    transform: pressed
      ? 'translate3d(0,1px,0) scale(0.98)'
      : hoverLift && hovered
      ? 'translate3d(0,-4px,0) scale(1.014)'
      : 'translate3d(0,0px,0) scale(1)',
    boxShadow:
      hoverLift && hovered
        ? '0 18px 34px -14px rgba(19, 38, 69, 0.22)'
        : '0 8px 22px -12px rgba(19, 38, 69, 0.12)',
    config: { tension: 360, friction: 20 }
  });

  return (
    <animated.div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => (onClick || hoverLift) && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={{ ...mount, ...interact }}
      className={`touch-manipulation ${className}`}
    >
      {children}
    </animated.div>
  );
}

export function SpringTiltCard({ children, className = '', onClick, delay = 0 }) {
  const [{ xys }, api] = useSpring(() => ({
    xys: [0, 0, 1],
    config: { mass: 1.2, tension: 360, friction: 20 }
  }));

  const [mount] = useSpring(
    () => ({
      from: { y: 12, scale: 0.99 },
      to: { y: 0, scale: 1 },
      delay,
      config: { tension: 260, friction: 22 }
    }),
    []
  );

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    api.start({ xys: [-y * 7, x * 7, 1.02] });
  };

  return (
    <animated.div
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => api.start({ xys: [0, 0, 1] })}
      onPointerDown={() => api.start({ xys: [2, 0, 0.975] })}
      onPointerUp={() => api.start({ xys: [0, 0, 1] })}
      onPointerCancel={() => api.start({ xys: [0, 0, 1] })}
      style={{
        ...mount,
        transform: xys.to((rx, ry, s) => `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`)
      }}
      className={`touch-manipulation ${className}`}
    >
      {children}
    </animated.div>
  );
}

export function SpringModal({ isOpen, onClose, children, maxWidth = 'max-w-lg' }) {
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;

  const transitions = useTransition(isOpen, {
    from: isSmallScreen
      ? { opacity: 0, scale: 0.98, y: 120 }
      : { opacity: 0, scale: 0.9, y: 24 },
    enter: { opacity: 1, scale: 1, y: 0 },
    leave: isSmallScreen
      ? { opacity: 0, scale: 0.98, y: 96 }
      : { opacity: 0, scale: 0.94, y: 12 },
    config: { tension: 340, friction: 26 }
  });

  const content = transitions((styles, item) =>
    item ? (
      <animated.div
        style={{ opacity: styles.opacity }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center overflow-y-auto p-0 sm:p-4 bg-slate-900/55 backdrop-blur-xs"
        onClick={onClose}
      >
        <animated.div
          style={{
            opacity: styles.opacity,
            transform: styles.scale.to((s) => `translate3d(0, ${styles.y.get()}px, 0) scale(${s})`)
          }}
          className={`w-full ${maxWidth} max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl sm:my-auto`}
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
  const prevKeyRef = useRef(viewKey);
  const [slide, api] = useSpring(() => ({
    y: 0,
    scale: 1,
    config: { tension: 340, friction: 26 }
  }));

  useEffect(() => {
    if (prevKeyRef.current !== viewKey) {
      prevKeyRef.current = viewKey;
      api.start({
        from: { y: 10, scale: 0.99 },
        to: { y: 0, scale: 1 }
      });
    }
  }, [viewKey, api]);

  return (
    <animated.div
      style={{
        transform: slide.y.to((y) => `translate3d(0, ${y}px, 0) scale(${slide.scale.get()})`)
      }}
      className="w-full"
    >
      {children}
    </animated.div>
  );
}

export function SpringSlideQuestion({ itemKey, children }) {
  const prevKeyRef = useRef(itemKey);
  const [slide, api] = useSpring(() => ({
    x: 0,
    config: { tension: 360, friction: 28 }
  }));

  useEffect(() => {
    if (prevKeyRef.current !== itemKey) {
      prevKeyRef.current = itemKey;
      api.start({
        from: { x: 14 },
        to: { x: 0 }
      });
    }
  }, [itemKey, api]);

  return (
    <animated.div
      style={{
        transform: slide.x.to((x) => `translate3d(${x}px, 0, 0)`)
      }}
    >
      {children}
    </animated.div>
  );
}

function SpringDockItem({ tab, active, label, onSelect, setRef }) {
  const Icon = tab.icon;
  const [pressed, setPressed] = useState(false);

  const itemSpring = useSpring({
    scale: pressed ? 0.88 : active ? 1.04 : 1,
    iconY: active ? -2 : 0,
    iconScale: pressed ? 0.9 : active ? 1.18 : 1,
    config: { tension: 420, friction: 16 }
  });

  return (
    <animated.button
      ref={setRef}
      type="button"
      onClick={onSelect}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={{
        transform: itemSpring.scale.to((s) => `scale(${s})`)
      }}
      className={`touch-manipulation min-w-0 w-full relative z-10 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-2xl py-2 px-1 text-[11px] sm:text-sm font-extrabold transition-colors select-none ${
        active ? 'text-white' : 'text-[var(--ink)] hover:text-[#0d7377]'
      }`}
    >
      <animated.span
        style={{
          transform: itemSpring.iconY.to(
            (y) => `translate3d(0, ${y}px, 0) scale(${itemSpring.iconScale.get()})`
          )
        }}
        className="inline-flex"
      >
        <Icon className="h-4 w-4 shrink-0" />
      </animated.span>
      <span className="max-w-full truncate">{label}</span>
    </animated.button>
  );
}

export function SpringBottomDock({ tabs, activeTab, onSelectTab, getLabel, dirKey }) {
  const containerRef = useRef(null);
  const btnRefs = useRef([]);
  const [pillRect, setPillRect] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const measure = () => {
      const idx = tabs.findIndex((t) => t.id === activeTab);
      const btn = btnRefs.current[idx];
      if (btn && btn.offsetWidth > 0) {
        setPillRect({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
      } else {
        setPillRect((prev) => ({ ...prev, ready: false }));
      }
    };
    const rafId = typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame(measure) : 0;
    measure();
    let ro;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(containerRef.current);
    }
    window.addEventListener('resize', measure);
    return () => {
      if (rafId && typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeTab, tabs, dirKey]);

  const pillSpring = useSpring({
    left: pillRect.left,
    width: pillRect.width,
    opacity: pillRect.ready ? 1 : 0,
    config: { tension: 340, friction: 24 }
  });

  return (
    <nav
      aria-label="Core English Skills"
      className="fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(15,23,42,0.1)]"
    >
      <div
        ref={containerRef}
        dir={dirKey}
        className="relative mx-auto grid max-w-2xl grid-cols-4 gap-1.5 px-2.5 py-2 sm:py-2.5"
      >
        {/* Sliding Spring Emerald Pill Backdrop (LTR + RTL safe) */}
        <animated.div
          aria-hidden="true"
          style={{
            opacity: pillSpring.opacity,
            width: pillSpring.width,
            transform: pillSpring.left.to((l) => `translate3d(${l}px, 0, 0)`)
          }}
          className="pointer-events-none absolute top-2 bottom-2 left-0 rounded-2xl bg-[#0d7377] shadow-md"
        />

        {tabs.map((tab, idx) => {
          const active = activeTab === tab.id;
          return (
            <SpringDockItem
              key={tab.id}
              tab={tab}
              active={active}
              label={getLabel(tab)}
              onSelect={() => onSelectTab(tab.id)}
              setRef={(el) => {
                btnRefs.current[idx] = el;
              }}
            />
          );
        })}
      </div>
    </nav>
  );
}

export function SpringModuleTabs({ tabs, activeTab, onSelectTab, getLabel }) {
  return (
    <nav
      aria-label="English Activities"
      className="grid grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2 rounded-2xl card-elevated p-2 sm:p-2.5"
    >
      {tabs.map((tab, idx) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        const mobileSpan =
          tabs.length === 5
            ? idx < 3
              ? 'col-span-2'
              : 'col-span-3'
            : tabs.length === 4
            ? 'col-span-3'
            : 'col-span-2';
        return (
          <SpringButton
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className={`${mobileSpan} min-w-0 w-full sm:w-auto inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl px-1.5 py-2 sm:px-3.5 sm:py-2.5 text-[11px] sm:text-sm font-extrabold leading-tight text-center transition-colors ${
              active
                ? 'bg-[#132645] dark:bg-[#0d7377] text-white shadow-sm'
                : 'text-[var(--ink)] bg-[var(--surface-soft)]/80 sm:bg-transparent hover:bg-[var(--surface-soft)]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="max-w-full break-words">{getLabel(tab)}</span>
          </SpringButton>
        );
      })}
    </nav>
  );
}

export function SpringChoiceButton({
  children,
  onClick,
  disabled = false,
  status = 'idle', // 'idle' | 'selected' | 'correct' | 'wrong'
  className = ''
}) {
  const [pressed, setPressed] = useState(false);

  const [spring, api] = useSpring(() => ({
    x: 0,
    scale: 1,
    config: { tension: 440, friction: 18 }
  }));

  useEffect(() => {
    if (status === 'wrong') {
      api.start({
        to: async (next) => {
          await next({ x: -7, scale: 0.99, config: { tension: 650, friction: 14 } });
          await next({ x: 7, scale: 0.99, config: { tension: 650, friction: 14 } });
          await next({ x: -4, scale: 1, config: { tension: 650, friction: 14 } });
          await next({ x: 0, scale: 1, config: { tension: 500, friction: 20 } });
        }
      });
    } else if (status === 'correct') {
      api.start({
        to: async (next) => {
          await next({ x: 0, scale: 1.035, config: { tension: 460, friction: 14 } });
          await next({ x: 0, scale: 1, config: { tension: 360, friction: 18 } });
        }
      });
    } else {
      api.start({
        x: 0,
        scale: pressed && !disabled ? 0.96 : 1,
        config: { tension: 440, friction: 18 }
      });
    }
  }, [status, pressed, disabled, api]);

  return (
    <animated.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onPointerDown={() => !disabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={{
        transform: spring.x.to((x) => `translate3d(${x}px, 0, 0) scale(${spring.scale.get()})`)
      }}
      className={`touch-manipulation ${className}`}
    >
      {children}
    </animated.button>
  );
}

export function SpringRecordingPulse({ active = false, children, className = '' }) {
  const [pulse, api] = useSpring(() => ({
    scale: 1,
    config: { tension: 200, friction: 12 }
  }));

  useEffect(() => {
    if (active) {
      api.start({
        from: { scale: 1 },
        to: async (next) => {
          await next({ scale: 1.05 });
          await next({ scale: 1 });
        },
        loop: true
      });
    } else {
      api.stop();
      api.start({ scale: 1 });
    }
  }, [active, api]);

  return (
    <animated.div
      style={{
        transform: active ? pulse.scale.to((s) => `scale(${s})`) : 'scale(1)'
      }}
      className={className}
    >
      {children}
    </animated.div>
  );
}

export function SpringStarPop({ value, children, className = '' }) {
  const numVal = Number(value) || 0;
  const prevRef = useRef(numVal);
  const [spring, api] = useSpring(() => ({
    scale: 1,
    config: { tension: 420, friction: 14 }
  }));

  useEffect(() => {
    if (prevRef.current !== numVal) {
      prevRef.current = numVal;
      api.start({ from: { scale: 1.22 }, to: { scale: 1 } });
    }
  }, [numVal, api]);

  return (
    <animated.span
      style={{ transform: spring.scale.to((s) => `scale(${s})`) }}
      className={`inline-flex items-center ${className}`}
    >
      {children}
    </animated.span>
  );
}

export function SpringTrailList({ items, renderItem, className = '' }) {
  const safeItems = items || [];
  const [trail] = useTrail(
    safeItems.length,
    () => ({
      from: { y: 10, scale: 0.99 },
      to: { y: 0, scale: 1 },
      config: { tension: 320, friction: 26 }
    }),
    [safeItems.length]
  );

  return (
    <div className={className}>
      {trail.map((style, idx) =>
        safeItems[idx] ? (
          <animated.div
            key={safeItems[idx]?.id || idx}
            style={{
              transform: style.y.to((y) => `translate3d(0, ${y}px, 0) scale(${style.scale.get()})`)
            }}
          >
            {renderItem(safeItems[idx], idx)}
          </animated.div>
        ) : null
      )}
    </div>
  );
}

export function SpringProgressBar({ percent = 0, barClass = 'bg-teal-700', heightClass = 'h-2.5' }) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
  const spring = useSpring({
    width: `${clamped}%`,
    config: { tension: 160, friction: 22 }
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

  const [{ progress }, api] = useSpring(() => ({
    progress: clamped,
    config: { mass: 1.1, tension: 120, friction: 20 }
  }));

  useEffect(() => {
    api.start({ progress: clamped });
  }, [clamped, api]);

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
  const [trail, api] = useTrail(CONFETTI_ITEMS.length, () => ({
    opacity: 0,
    y: 0,
    x: 0,
    scale: 0.4,
    rotate: 0,
    config: { tension: 180, friction: 16 }
  }));

  useEffect(() => {
    if (triggerKey) {
      api.start({
        from: { opacity: 1, y: 0, x: 0, scale: 0.4, rotate: 0 },
        to: { opacity: 0, y: -78, x: 0, scale: 1.35, rotate: 220 }
      });
    }
  }, [triggerKey, api]);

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
