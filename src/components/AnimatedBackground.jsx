import './AnimatedBackground.css';

export default function AnimatedBackground() {
  // One "metro train" = a cluster of streaks close together at the same vertical band
  // We have 3 metro passes — each is a group of parallel lines
  const metros = [
    // Metro train 1 — upper portion
    { top: '18%', delay: '0s',   dur: '5s',  w: '45%', opacity: 0.90, thick: 2 },
    { top: '19.4%', delay: '0s', dur: '5s',  w: '62%', opacity: 0.55, thick: 1 },
    { top: '20.8%', delay: '0s', dur: '5s',  w: '30%', opacity: 0.35, thick: 1 },

    // Metro train 2 — middle
    { top: '48%', delay: '1.8s', dur: '5s',  w: '55%', opacity: 0.85, thick: 2 },
    { top: '49.4%', delay: '1.8s', dur: '5s', w: '70%', opacity: 0.50, thick: 1 },
    { top: '50.8%', delay: '1.8s', dur: '5s', w: '35%', opacity: 0.30, thick: 1 },

    // Metro train 3 — lower
    { top: '75%', delay: '3.4s', dur: '5s',  w: '50%', opacity: 0.80, thick: 2 },
    { top: '76.4%', delay: '3.4s', dur: '5s', w: '65%', opacity: 0.45, thick: 1 },
    { top: '77.8%', delay: '3.4s', dur: '5s', w: '28%', opacity: 0.28, thick: 1 },
  ];

  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="streaks-layer">
        {metros.map((s, i) => (
          <div
            key={i}
            className="streak"
            style={{
              top: s.top,
              width: s.w,
              opacity: s.opacity,
              height: `${s.thick}px`,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
