
'use client';

import { useEffect, useRef, useState } from 'react';

const STATS = [
  {
    value: 20,
    suffix: '+',
    title: 'Years Experience',
    text: 'Serving Philadelphia since 2003'
  },
  {
    value: 50,
    prefix: '$',
    suffix: 'M+',
    title: 'Recovered for Clients',
    text: 'Successful settlements and verdicts'
  },
  {
    value: 98,
    suffix: '%',
    title: 'Success Rate',
    text: 'Cases resolved favorably'
  },
  {
    value: 500,
    suffix: '+',
    title: 'Happy Clients',
    text: 'Satisfied with our service'
  }
];

const CountUp = ({ end, prefix = '', suffix = '', duration = 2000 }) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduce) {
      setN(end);
      return;
    }

    let raf = 0;

    const run = () => {
      const start = performance.now();

      const tick = now => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        setN(Math.round(end * eased));

        if (t < 1) {
          raf = requestAnimationFrame(tick);
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n}
      {suffix}
    </span>
  );
};

const TrustStats = ({
  subtitle = "Our track record speaks for itself. We've helped hundreds of clients recover millions in compensation while providing personalized, professional service.",
  stats = STATS
}) => {
  return (
    <section className="relative isolate w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

      {/* Philadelphia Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.squarespace-cdn.com/content/v1/5eb038ca139e57587775dd6b/59069d48-8656-43e6-ad8b-b6f9ea97cea0/AdobeStock_336134136.jpeg')"
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#3d405b]/75 via-[#3d405b]/55 to-[#3d405b]/15" />

      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Trusted by <span className='text-[#fed9b7]'>Philadelphia</span> Residents
          </h2>

          <p className="mt-4 text-base leading-relaxed text-white md:text-xl">
            {subtitle}
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-12 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((s, i) => (
            <div
              key={i}
              className="mx-5 rounded-xl border-2 border-transparent bg-[#3d405b]/90 px-6 py-8 text-center shadow-lg shadow-black/40 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#fed9b7] md:mx-0"
            >
              <div className="text-4xl font-extrabold text-[#fed9b7] sm:text-5xl">
                <CountUp
                  end={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                />
              </div>

              <h3 className="mt-3 text-lg font-semibold text-white">
                {s.title}
              </h3>

              <p className="mt-2 text-sm text-white/80">
                {s.text}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default TrustStats;
