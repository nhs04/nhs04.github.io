import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Sparkle } from "./decor.jsx";

const colors = ["#c1121f", "#f1b4bc", "#ecd5b2", "#e4626e"];

/* Custom cursor: dot + soft ring + a trail of sparkles. Fine pointers only. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(null); // null = nothing, "" = link, "text" = labelled
  const [sparks, setSparks] = useState([]);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 });
  const last = useRef({ x: 0, y: 0, t: 0 });
  const nextId = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const now = performance.now();
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      if (now - last.current.t > 50 && dx * dx + dy * dy > 1100) {
        last.current = { x: e.clientX, y: e.clientY, t: now };
        const id = ++nextId.current;
        setSparks((s) => [
          ...s.slice(-14),
          { id, x: e.clientX + (Math.random() - 0.5) * 14, y: e.clientY + (Math.random() - 0.5) * 14, c: colors[id % colors.length], r: 60 + Math.random() * 120, s: 7 + Math.random() * 9 },
        ]);
      }
    };
    const over = (e) => {
      const t = e.target.closest?.("[data-cursor], a, button");
      setHover(t ? t.dataset.cursor ?? "" : null);
    };
    const out = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", out);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", out);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const labelled = !!hover;

  return (
    <>
      {sparks.map((s) => (
        <motion.div
          key={s.id}
          className="pointer-events-none fixed left-0 top-0 z-[200]"
          style={{ x: s.x - s.s / 2, color: s.c }}
          initial={{ y: s.y - s.s / 2, opacity: 1, scale: 1, rotate: 0 }}
          animate={{ y: s.y - s.s / 2 + 26, opacity: 0, scale: 0.2, rotate: s.r }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          onAnimationComplete={() => setSparks((arr) => arr.filter((p) => p.id !== s.id))}
        >
          <Sparkle style={{ width: s.s, height: s.s }} />
        </motion.div>
      ))}

      <motion.div style={{ x: rx, y: ry }} className="pointer-events-none fixed left-0 top-0 z-[201]">
        <motion.div
          animate={{
            width: labelled ? 92 : hover === "" ? 58 : 34,
            height: labelled ? 92 : hover === "" ? 58 : 34,
            backgroundColor: labelled ? "rgba(193,18,31,0.92)" : hover === "" ? "rgba(248,215,218,0.35)" : "rgba(248,215,218,0)",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cherry/70"
        >
          {labelled && <span className="font-script text-2xl text-ivory">{hover}</span>}
        </motion.div>
      </motion.div>

      <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[202]">
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cherry" />
      </motion.div>
    </>
  );
}
