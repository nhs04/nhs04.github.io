import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { site } from "../content.js";
import { Tilt, ease, inkEase } from "../components/ui.jsx";
import { Bow, Cherry, Floaty, Heart, Sparkle, Star, Tape, TextRing } from "../components/decor.jsx";

/* layer that drifts with the mouse */
function MouseLayer({ mx, my, depth, className = "", children }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

/* 1 · Red-carpet entrance: cherry velvet curtains that part when you land */
function Curtains({ ready }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const velvet = {
    backgroundImage:
      "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(0,0,0,0.25)), repeating-linear-gradient(90deg, #7d0a14 0px, #b0101c 14px, #d42a36 26px, #b0101c 38px, #7d0a14 52px)",
  };
  const open = { duration: 1.7, delay: 0.15, ease: [0.76, 0, 0.24, 1] };
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[45] overflow-hidden">
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 origin-left border-r-4 border-champagne/70 shadow-[20px_0_40px_rgba(58,9,18,0.5)]"
        style={velvet}
        initial={{ x: 0, scaleX: 1 }}
        animate={ready ? { x: "-102%", scaleX: 0.55 } : {}}
        transition={open}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 origin-right border-l-4 border-champagne/70 shadow-[-20px_0_40px_rgba(58,9,18,0.5)]"
        style={velvet}
        initial={{ x: 0, scaleX: 1 }}
        animate={ready ? { x: "102%", scaleX: 0.55 } : {}}
        transition={open}
      />
      {/* valance with gold fringe */}
      <motion.div
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-wine to-burgundy shadow-[0_12px_30px_rgba(58,9,18,0.5)]"
        initial={{ y: 0 }}
        animate={ready ? { y: "-180%" } : {}}
        transition={{ duration: 1.1, delay: 1.2, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="absolute inset-x-0 -bottom-3 h-3 bg-[repeating-linear-gradient(90deg,#ecd5b2_0_3px,transparent_3px_7px)]" />
        <div className="scallop absolute inset-x-0 -bottom-[25px] rotate-180" style={{ "--scallop": "#5a0f1e" }} />
      </motion.div>
    </div>
  );
}

/* 2 · Paparazzi burst around the portrait, only on landing */
const BURST = [
  { left: "-18%", top: "8%", size: 220, delay: 0.75 },
  { left: "108%", top: "22%", size: 260, delay: 1.0 },
  { left: "-6%", top: "70%", size: 200, delay: 1.3 },
  { left: "96%", top: "82%", size: 230, delay: 1.55 },
  { left: "48%", top: "-14%", size: 180, delay: 1.85 },
];
function FlashBurst({ ready }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {BURST.map((f, k) => (
        <motion.span
          key={k}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: f.left, top: f.top, width: f.size, height: f.size }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={ready ? { opacity: [0, 1, 0.2, 0.9, 0], scale: [0.4, 1.1, 1, 1.05, 1.3] } : {}}
          transition={{ delay: f.delay, duration: 0.9, times: [0, 0.1, 0.25, 0.35, 1] }}
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#fff_0%,#fff_12%,rgba(236,213,178,0.95)_26%,rgba(241,180,188,0.45)_48%,rgba(248,215,218,0)_70%)]" />
          <Sparkle className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-[0_0_14px_rgba(236,213,178,1)]" />
        </motion.span>
      ))}
      {/* a soft whole-frame flash, like a camera going off */}
      <motion.span
        className="absolute -inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85),rgba(255,248,241,0)_60%)]"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: [0, 0.9, 0, 0.6, 0] } : {}}
        transition={{ delay: 1.05, duration: 0.8, times: [0, 0.12, 0.35, 0.45, 1] }}
      />
    </div>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"]);
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 50, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 50, damping: 18 });

  const onMove = (e) => {
    mxRaw.set(e.clientX / window.innerWidth - 0.5);
    myRaw.set(e.clientY / window.innerHeight - 0.5);
  };

  const show = (delay, extra = {}) => ({
    initial: { opacity: 0, y: 30, ...extra.from },
    animate: ready ? { opacity: 1, y: 0, ...extra.to } : {},
    transition: { duration: 1.2, delay, ease },
  });

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative overflow-hidden bg-blush-soft pb-20 pt-24 wide:pt-28 wide:pb-8">
      <Curtains ready={ready} />
      <div className="dots-bg absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-pink/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[28rem] w-[28rem] rounded-full bg-blush blur-3xl" />

      {/* floating decorations */}
      <MouseLayer mx={mx} my={my} depth={40} className="pointer-events-none absolute inset-0">
        <Floaty className="left-[5%] top-[18%] w-6 text-cherry" duration={6}><Sparkle className="w-full" /></Floaty>
        <Floaty className="left-[44%] top-[9%] w-4 text-cherry/70" duration={5} delay={1}><Star className="w-full" /></Floaty>
        <Floaty className="right-[17%] top-[8%] hidden w-14 wide:w-16 wide:block" duration={10}><Cherry className="w-full" /></Floaty>
        <Floaty className="bottom-[16%] left-[48%] hidden w-5 text-pink wide:block" duration={7}><Heart className="w-full" /></Floaty>
        <Floaty className="right-[30%] top-[14%] hidden w-8 text-champagne wide:block" duration={8} delay={2}><Sparkle className="w-full" /></Floaty>
        <Floaty className="bottom-[8%] right-[4%] w-5 text-cherry/60" duration={6} delay={0.5}><Sparkle className="w-full" /></Floaty>
      </MouseLayer>

      <div className="container-x relative">
        <h1 className="sr-only">
          {site.firstName} {site.lastName}, {site.role}
        </h1>

        <div className="relative flex flex-col items-center wide:block wide:h-[calc(100svh-8rem)]">
          {/* NOUR — back layer */}
          <motion.div style={{ y: yBack }} className="pointer-events-none relative z-20 w-full wide:hidden" aria-hidden="true">
            <MouseLayer mx={mx} my={my} depth={-18}>
              <span className="block overflow-hidden">
                <motion.span
                  className={`block font-display text-[min(26vw,13svh)] leading-[0.82] tracking-[-0.05em] shine-text ${ready ? "shine-run" : ""} wide:text-[min(15.5vw,30svh)]`}
                  initial={{ y: "100%" }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 1.4, delay: 0.1, ease }}
                >
                  Nour
                </motion.span>
              </span>
            </MouseLayer>
          </motion.div>

          {/* Oval portrait with rotating ring + bow (background removed, natural colours) */}
          <motion.div style={{ y: yMid }} className="relative z-10 mt-[min(9vw,4.5svh)] wide:absolute wide:left-[55%] wide:top-[calc(50%-min(23vw,38svh)*0.69)] wide:mt-0 wide:-translate-x-1/2">
            <MouseLayer mx={mx} my={my} depth={14}>
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 1.6, delay: 0.35, ease }}
                className="relative w-[min(50vw,27svh)] max-w-[300px] wide:w-[min(23vw,38svh)] wide:max-w-[420px]"
              >
                <TextRing text={site.ring.repeat(2)} fontSize={7.6} className="absolute left-1/2 top-1/2 w-[136%] -translate-x-1/2 -translate-y-1/2" />
                <Tilt max={7}>
                  <div className="rounded-[50%] bg-ivory p-2.5 shadow-[0_40px_80px_-30px_rgba(193,18,31,0.55)]">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[50%] bg-gradient-to-b from-blush-soft to-blush">
                      {/* framed from the cap to just above the knees */}
                      <img
                        src={site.heroPortrait}
                        alt={`Portrait of ${site.firstName} ${site.lastName}`}
                        draggable={false}
                        className="absolute left-1/2 top-[10%] h-[145%] w-auto max-w-none -translate-x-1/2 select-none drop-shadow-[0_14px_18px_rgba(90,15,30,0.25)]"
                      />
                    </div>
                  </div>
                </Tilt>
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={ready ? { scale: 1, rotate: -6 } : {}}
                  transition={{ delay: 1.3, type: "spring", stiffness: 180, damping: 9 }}
                  className="absolute -top-[9%] left-1/2 z-20 w-[42%] -translate-x-1/2 text-cherry drop-shadow-[0_10px_10px_rgba(90,15,30,0.25)]"
                >
                  <Bow className="w-full" />
                </motion.div>
                <FlashBurst ready={ready} />

                {/* "Nour" and "Safa" mirror each other around the portrait, the same distance from the ring */}
                <span aria-hidden="true" className="pointer-events-none absolute bottom-[92%] right-[107%] z-30 hidden overflow-hidden wide:block">
                  <motion.span
                    className={`block whitespace-nowrap font-display text-[calc(min(23vw,38svh)*0.62)] leading-[0.82] tracking-[-0.05em] shine-text ${ready ? "shine-run" : ""}`}
                    initial={{ y: "100%" }}
                    animate={ready ? { y: 0 } : {}}
                    transition={{ duration: 1.4, delay: 0.1, ease }}
                  >
                    Nour
                  </motion.span>
                </span>

                {/* "Safa" (wide screens) */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[103%] top-[66%] z-30 hidden whitespace-nowrap font-script text-[calc(min(23vw,38svh)*0.72)] leading-[0.9] text-cherry drop-shadow-[0_8px_0_rgba(255,248,241,0.9)] wide:block"
                  initial={{ clipPath: "inset(-30% 100% -30% -10%)" }}
                  animate={ready ? { clipPath: "inset(-30% -10% -30% -10%)" } : {}}
                  transition={{ duration: 2, delay: 1, ease: inkEase }}
                >
                  Safa
                </motion.span>
              </motion.div>
            </MouseLayer>
          </motion.div>

          {/* SAFA — front layer, handwritten */}
          <motion.div style={{ y: yFront }} className="relative z-20 -mt-1 self-end wide:hidden" aria-hidden="true">
            <MouseLayer mx={mx} my={my} depth={-32}>
              <motion.span
                className="block pr-2 font-script text-[min(34vw,16svh)] leading-[0.9] text-cherry drop-shadow-[0_8px_0_rgba(255,248,241,0.9)] wide:text-[min(15vw,27svh)] wide:leading-[0.9]"
                initial={{ clipPath: "inset(-30% 100% -30% -10%)" }}
                animate={ready ? { clipPath: "inset(-30% -10% -30% -10%)" } : {}}
                transition={{ duration: 2, delay: 1, ease: inkEase }}
              >
                Safa
              </motion.span>
            </MouseLayer>
          </motion.div>

          {/* Stickers */}
          <motion.div {...show(1.4, { from: { rotate: -20 }, to: { rotate: -8 } })} className="relative z-30 mt-2 self-start wide:absolute wide:left-[3%] wide:top-[39%] wide:mt-0">
            <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-cherry px-5 py-3 text-ivory shadow-[0_12px_30px_-12px_rgba(193,18,31,0.8)]">
              <Sparkle className="h-3 w-3 text-pink" /> {site.stickers[0]}
            </span>
          </motion.div>
          <motion.div {...show(1.55, { from: { rotate: 20 }, to: { rotate: 6 } })} className="relative z-30 -mt-1 self-start pl-16 wide:absolute wide:left-[9%] wide:top-[47%] wide:mt-0 wide:pl-0">
            <span className="eyebrow inline-block rounded-full border border-cherry bg-ivory px-5 py-3 text-cherry">{site.stickers[1]}</span>
          </motion.div>

          {/* Tagline */}
          <motion.div {...show(1.2)} className="relative z-30 mt-10 w-full text-center wide:absolute wide:bottom-[5%] wide:left-0 wide:mt-0 wide:w-auto wide:max-w-sm wide:text-left">
            <motion.p
              className="font-script text-[2.6rem] leading-[1.05] text-burgundy wide:text-5xl"
              initial={{ clipPath: "inset(-30% 100% -30% -5%)" }}
              animate={ready ? { clipPath: "inset(-30% -5% -30% -5%)" } : {}}
              transition={{ duration: 2.2, delay: 1.6, ease: inkEase }}
            >
              {site.tagline}
            </motion.p>
            <div className="mt-6 flex items-center justify-center gap-5 wide:justify-start">
              <a href="#projects" className="eyebrow rounded-full bg-ink px-6 py-3.5 text-ivory transition-all duration-500 hover:-rotate-2 hover:bg-cherry">
                See my work
              </a>
              <a href="#about" className="eyebrow link-line text-ink">Meet me</a>
            </div>
          </motion.div>

          {/* Scroll cue */}
          <motion.a
            href="#about"
            {...show(2)}
            className="absolute bottom-[3%] left-[54%] z-30 hidden -translate-x-1/2 flex-col items-center gap-1 text-cherry"
          >
            <span className="font-script text-2xl">scroll</span>
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <Heart className="h-4 w-4" />
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
