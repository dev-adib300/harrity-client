'use client';

import { useEffect, useRef, useState } from 'react';

/*
  AccordionGallery: dependency-free (no GSAP, no install).
  Same props and look as the React Bits version, rebuilt on CSS transitions
  and tuned for touch devices.
*/

const DEFAULT_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

// Below this container width the mobile height/layout is used
const STACK_BREAKPOINT = 520;

// GSAP ease names mapped to CSS easings (a raw CSS easing string also works)
const EASES = {
  none: 'linear',
  linear: 'linear',
  'power1.out': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  'power2.out': 'cubic-bezier(0.5, 1, 0.89, 1)',
  'power3.out': 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  'power4.out': 'cubic-bezier(0.165, 0.84, 0.44, 1)',
  'expo.out': 'cubic-bezier(0.16, 1, 0.3, 1)',
  'power2.inOut': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
  'power3.inOut': 'cubic-bezier(0.83, 0, 0.17, 1)'
};
const resolveEase = e => EASES[e] || (typeof e === 'string' && /^(cubic-bezier|ease|steps)/.test(e) ? e : EASES['power3.out']);

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const AccordionGallery = ({
  items = DEFAULT_ITEMS,
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 660,
  mobileCardHeight = 220, // height of each static card on mobile (px)
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  className = ''
}) => {
  const rootRef = useRef(null);
  const touchRef = useRef(null);
  const swipedRef = useRef(false);

  const count = items.length;
  const [active, setActive] = useState(clamp(defaultIndex, 0, Math.max(count - 1, 0)));
  const [width, setWidth] = useState(0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Container width -> decides stacked layout
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => setWidth(Math.round(el.getBoundingClientRect().width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const raf = requestAnimationFrame(() => setReady(true)); // no animation on first paint
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Reduced motion preference
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // Keep active index valid if items change
  useEffect(() => {
    setActive(a => clamp(a, 0, Math.max(count - 1, 0)));
  }, [count]);

  const mobile = width > 0 && width < STACK_BREAKPOINT;
  const vertical = orientation === 'vertical';

  const containerHeight = vertical ? Math.round(height * 1.6) : height;
  const gapPx = gap;

  const r = clamp(expandRatio, 0.2, 0.9);
  const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;

  const total = vertical ? containerHeight : width || 600;
  const mediaSize = Math.max(140, Math.max(total - gapPx * (count - 1), 120) * r * 1.22);

  const dur = ready && !reduced ? duration : 0;
  const easing = resolveEase(ease);
  const tiltOn = !reduced && tilt !== 0;

  const handleEnter = (i, e) => {
    if (trigger === 'hover' && e.pointerType === 'mouse') setActive(i);
  };

  const handleClick = (i, e) => {
    if (swipedRef.current) {
      e.preventDefault();
      return;
    }
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleFocus = (i, e) => {
    // Only keyboard focus expands; a tap also focuses and would break two-step tap
    let kb = false;
    try {
      kb = e.currentTarget.matches(':focus-visible');
    } catch (_) {}
    if (kb) setActive(i);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const n = (i + 1) % count;
      setActive(n);
      rootRef.current?.children[n]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const n = (i - 1 + count) % count;
      setActive(n);
      rootRef.current?.children[n]?.focus();
    }
  };

  // Horizontal swipe on touch devices (side-by-side layout only)
  const onPointerDown = e => {
    if (e.pointerType === 'mouse' || vertical) return;
    touchRef.current = { x: e.clientX, y: e.clientY };
    swipedRef.current = false;
  };
  const onPointerUp = e => {
    const s = touchRef.current;
    touchRef.current = null;
    if (!s || vertical) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swipedRef.current = true;
      setActive(a => clamp(a + (dx < 0 ? 1 : -1), 0, count - 1));
      setTimeout(() => (swipedRef.current = false), 350);
    }
  };

  // Mobile: static, full-colour cards with the label over the image (no animation)
  if (mobile) {
    return (
      <div
        ref={rootRef}
        className={`grid w-full max-w-full grid-cols-1 gap-4 px-4 py-4 ${className}`}
        role="list"
        aria-label="Image gallery"
      >
        {items.map((item, i) => {
          const Tag = item.link ? 'a' : 'div';
          return (
            <Tag
              key={i}
              href={item.link || undefined}
              role="listitem"
              aria-label={item.label}
              draggable={false}
              className="relative block w-full overflow-hidden bg-[#0a0713] no-underline outline-none [-webkit-tap-highlight-color:transparent] focus-visible:[box-shadow:0_0_0_2px_var(--ag-accent)]"
              style={{
                height: `${mobileCardHeight}px`,
                borderRadius: `${radius}px`,
                '--ag-accent': accentColor,
                boxShadow: '0 10px 30px -18px rgba(0,0,0,0.8)'
              }}
            >
              <img
                src={item.image}
                alt={item.alt || item.label || ''}
                draggable="false"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 block h-full w-full select-none object-cover [-webkit-user-drag:none]"
              />
              <span
                className="pointer-events-none absolute inset-0"
                style={{ background: `linear-gradient(180deg, transparent 40%, ${overlayColor}cc 100%)` }}
                aria-hidden="true"
              />
              {showLabels && (
                <span className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <span
                    className="h-6 w-[3px] flex-none rounded-[3px]"
                    style={{ background: accentColor }}
                    aria-hidden="true"
                  />
                  <span
                    className="overflow-hidden text-ellipsis whitespace-nowrap text-lg font-semibold tracking-[0.01em] [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                    style={{ color: textColor }}
                  >
                    {item.label}
                  </span>
                </span>
              )}
            </Tag>
          );
        })}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`flex w-full max-w-full ${vertical ? 'flex-col' : 'flex-row'} ${className}`}
      style={{
        gap: `${gapPx}px`,
        height: `${containerHeight}px`,
        perspective: tiltOn ? '1400px' : 'none',
        touchAction: vertical ? 'auto' : 'pan-y'
      }}
      role="list"
      aria-label="Image accordion gallery"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (touchRef.current = null)}
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const Tag = item.link ? 'a' : 'div';

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const drift = clamp(active - i, -1.5, 1.5);
        const shift = isActive ? 0 : drift * parallax * mediaSize * 0.06;

        return (
          <Tag
            key={i}
            className="group relative block min-h-0 min-w-0 cursor-pointer overflow-hidden bg-[#0a0713] no-underline outline-none [-webkit-tap-highlight-color:transparent] [transform-origin:center] focus-visible:[box-shadow:0_0_0_2px_var(--ag-accent)]"
            style={{
              flex: `${isActive ? grow : 1} 1 0%`,
              borderRadius: `${radius}px`,
              '--ag-accent': accentColor,
              transformStyle: tiltOn ? 'preserve-3d' : 'flat',
              transform: tiltOn ? (vertical ? `rotateX(${-rot}deg)` : `rotateY(${rot}deg)`) : 'none',
              transition: `flex-grow ${dur}s ${easing}, transform ${dur}s ${easing}`,
              boxShadow: '0 10px 30px -18px rgba(0,0,0,0.8)',
              willChange: ready ? 'flex-grow, transform' : 'auto'
            }}
            href={item.link || undefined}
            onClick={e => handleClick(i, e)}
            onPointerEnter={e => handleEnter(i, e)}
            onFocus={e => handleFocus(i, e)}
            onKeyDown={e => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
            draggable={false}
          >
            <span className="absolute inset-0 overflow-hidden [border-radius:inherit]">
              <span
                className="absolute left-1/2 top-1/2"
                style={{
                  width: vertical ? '100%' : `${mediaSize}px`,
                  height: vertical ? `${mediaSize}px` : '100%',
                  transform: `translate3d(calc(-50% + ${vertical ? 0 : shift}px), calc(-50% + ${vertical ? shift : 0}px), 0)`,
                  filter: `grayscale(${grayscale && !isActive ? 1 : 0})`,
                  transition: `transform ${dur}s ${easing}, filter ${dur}s ${easing}`,
                  willChange: ready ? 'transform, filter' : 'auto'
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.label || ''}
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full select-none object-cover [-webkit-user-drag:none]"
                />
              </span>

              {/* dim layer for inactive panels */}
              <span
                className="pointer-events-none absolute inset-0"
                style={{
                  background: overlayColor,
                  opacity: isActive ? 0 : 0.35,
                  transition: `opacity ${dur}s ${easing}`
                }}
                aria-hidden="true"
              />
              {/* bottom gradient */}
              <span
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent 45%, ${overlayColor}c7 100%)`
                }}
                aria-hidden="true"
              />
            </span>

            {showLabels && (
              <span
                className="pointer-events-none absolute bottom-5 left-5 right-5 z-[2] flex items-center gap-3"
                aria-hidden="true"
              >
                <span
                  className="h-[26px] w-[3px] flex-none rounded-[3px]"
                  style={{
                    background: accentColor,
                    boxShadow: `0 0 12px ${accentColor}99`,
                    opacity: isActive ? 1 : 0,
                    transform: `translate3d(${isActive ? 0 : -14}px, 0, 0)`,
                    transition: `opacity ${isActive ? dur : dur * 0.6}s ${easing}, transform ${isActive ? dur : dur * 0.6}s ${easing}`
                  }}
                />
                <span
                  className="overflow-hidden text-ellipsis whitespace-nowrap font-semibold tracking-[0.01em] [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]"
                  style={{
                    color: textColor,
                    fontSize: 'clamp(1rem, 1.4vw, 1.4rem)',
                    opacity: isActive ? 1 : 0,
                    transform: `translate3d(${isActive ? 0 : -14}px, 0, 0)`,
                    transition: `opacity ${isActive ? dur : dur * 0.6}s ${easing} ${isActive && !reduced ? stagger : 0}s, transform ${isActive ? dur : dur * 0.6}s ${easing} ${isActive && !reduced ? stagger : 0}s`
                  }}
                >
                  {item.label}
                </span>
              </span>
            )}
          </Tag>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
