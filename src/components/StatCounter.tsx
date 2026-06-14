import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

export default function StatCounter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  return (
    <div ref={ref} className="glass card-hover p-6 text-center">
      <div className="font-display text-4xl font-bold text-foreground text-glow md:text-5xl">
        {inView ? <CountUp end={end} duration={2.2} /> : 0}
        {suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
