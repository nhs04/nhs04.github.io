import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { Monogram, Sparkle, Bow } from "../components/decor.jsx";
import { inkEase } from "../components/ui.jsx";

const curtain = { duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.25 };

export default function Loader() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const c = animate(0, 100, { duration: 2.3, ease: inkEase, onUpdate: (v) => setCount(Math.round(v)) });
    return () => c.stop();
  }, []);

  return (
    <motion.div className="fixed inset-0 z-[150]" exit={{ pointerEvents: "none" }}>
      <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-blush" exit={{ y: "-100%", transition: curtain }} />
      <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-blush" exit={{ y: "100%", transition: curtain }} />
      <motion.div className="dots-bg absolute inset-0 opacity-60" exit={{ opacity: 0, transition: { duration: 0.3 } }} />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.35 } }}
      >
        <div className="relative">
          {[
            "-left-10 top-2 h-5 w-5",
            "-right-8 top-10 h-3 w-3",
            "-left-4 bottom-4 h-3 w-3",
            "-right-12 bottom-10 h-6 w-6",
          ].map((cls, i) => (
            <motion.span
              key={cls}
              className={`absolute text-cherry ${cls}`}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: [0, 1.2, 1], rotate: 0 }}
              transition={{ delay: 0.8 + i * 0.15, duration: 0.8 }}
            >
              <Sparkle className="animate-twinkle h-full w-full" />
            </motion.span>
          ))}
          <motion.div initial={{ y: -20, opacity: 0, rotate: -20 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ delay: 1.3, type: "spring", stiffness: 160, damping: 10 }} className="absolute -top-9 left-1/2 w-16 -translate-x-1/2 text-cherry">
            <Bow className="w-full" />
          </motion.div>
          <Monogram draw className="h-44 w-44 text-burgundy md:h-56 md:w-56" />
        </div>

        <motion.p
          className="mt-6 font-script text-3xl text-cherry md:text-4xl"
          initial={{ clipPath: "inset(-40% 100% -40% -10%)" }}
          animate={{ clipPath: "inset(-40% -10% -40% -10%)" }}
          transition={{ delay: 0.6, duration: 1.6, ease: inkEase }}
        >
          something beautiful is loading
        </motion.p>
        <p className="mt-4 font-display text-5xl tabular-nums text-burgundy">
          {count}
          <span className="font-script text-3xl text-cherry">%</span>
        </p>
      </motion.div>
    </motion.div>
  );
}
