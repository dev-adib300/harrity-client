const LogoLoop = ({
    logos,                 // [{ src, alt, href }]
    duration = 30,         // seconds for one full loop (higher = slower)
    logoHeight = 48,       // px
    gap = 56,              // px between logos
    repeat = 2,            // increase if you see an empty gap on wide screens
    reverse = false,       // true = slide left to right
    pauseOnHover = true,
    fade = true,           // soft fade on left/right edges
    className = '',
}) => {
    // Repeat the list so one group is wider than the screen
    const group = Array.from({ length: repeat }).flatMap(() => logos);

    const mask = 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)';

    return (
        <div
            className={`overflow-hidden ${className}`}
            style={fade ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
        >
            <style>{`
                @keyframes logo-loop {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
            `}</style>

            {/* Moving track: two identical groups, slides by exactly half */}
            <div
                className={`flex w-max motion-reduce:[animation-play-state:paused] ${
                    pauseOnHover ? 'hover:[animation-play-state:paused]' : ''
                }`}
                style={{
                    animation: `logo-loop ${duration}s linear infinite`,
                    animationDirection: reverse ? 'reverse' : 'normal',
                }}
            >
                {[0, 1].map((copy) => (
                    <ul
                        key={copy}
                        className="flex shrink-0 items-center"
                        aria-hidden={copy === 1}
                    >
                        {group.map((logo, i) => {
                            const img = (
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    style={{ height: logoHeight }}
                                    className="w-auto select-none object-contain"
                                    draggable={false}
                                />
                            );
                            return (
                                <li key={i} className="shrink-0" style={{ paddingRight: gap }}>
                                    {logo.href ? (
                                        <a
                                            href={logo.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={copy === 1 ? -1 : undefined}
                                        >
                                            {img}
                                        </a>
                                    ) : (
                                        img
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                ))}
            </div>
        </div>
    );
};

export default LogoLoop;