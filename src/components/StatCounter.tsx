import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

export default function StatCounter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 2200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);

  return (
    <div ref={ref} className="glass card-hover p-6 text-center">
      <div className="font-display text-4xl font-bold text-foreground text-glow md:text-5xl">
        {value}
        {suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
