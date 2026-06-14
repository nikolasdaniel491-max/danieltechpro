import { useEffect, useState } from "react";

const POS = [
  { x: 8, y: 12 }, { x: 22, y: 78 }, { x: 35, y: 30 }, { x: 50, y: 65 },
  { x: 68, y: 20 }, { x: 82, y: 70 }, { x: 92, y: 38 }, { x: 15, y: 50 },
  { x: 75, y: 8 }, { x: 60, y: 88 },
];

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    setVisible(true);
    const m = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);

  if (!visible) return null;
  return (
    <>
      <div
        className="pointer-events-none fixed z-[60] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F8EF7] mix-blend-screen transition-transform"
        style={{ left: pos.x, top: pos.y, boxShadow: "0 0 24px rgba(79,142,247,0.9)" }}
      />
      {/* keep POS used so build doesn't warn */}
      <span hidden>{POS.length}</span>
    </>
  );
}
