import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

/* ───────────────────────── CONFIG — edit these ───────────────────────── */
const HER_NAME = "LUV Jii";
const HIS_NAME = "Softy";
const PHOTOS = [
  { src: "/photos/IMG-20261214-WA0120.jpg", caption: "The night everything felt easy" },
  { src: "/photos/IMG-20261214-WA0121.jpg", caption: "You, laughing at me" },
  { src: "/photos/IMG-20261214-WA0123.jpg", caption: "My favourite quiet afternoon" },
  { src: "/photos/IMG-20261214-WA0125.jpg", caption: "Us, before I forgot to be careful" },
];
const LETTER = [
"Or jo message hoga (bby dekho manta hu galti hui hai tumhara gussa hona bhi smjhta hu lekin plzzz mujhe maaf krrdo dekho tumhara hi hu kasm se dil se sorry apni neend pe kaam kruga ache se or usse zada tumhe inform krne pe i miss you 🥺👉🏻👈🏻"  
];

/* ───────────────────────── Design tokens ───────────────────────── */
const C = {
  midnight: "#090708",
  charcoal: "#151012",
  burgundy: "#4A101F",
  wine: "#681B2D",
  rose: "#A45D6C",
  gold: "#C5A46D",
  ivory: "#F1E5D8",
  grey: "#A69A9C",
};
const serif = "'Cormorant Garamond', 'Playfair Display', Georgia, serif";
const sans = "'Manrope', 'Inter', system-ui, sans-serif";
const script = "'Caveat', 'Allura', cursive";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Manrope:wght@300;400;500&family=Caveat:wght@400;600&family=Allura&display=swap');
.ma-root{background:${C.midnight};color:${C.ivory};font-family:${sans};min-height:100vh;overflow-x:hidden;position:relative}
.ma-root *{box-sizing:border-box}
.ma-grain{position:fixed;inset:0;pointer-events:none;z-index:50;opacity:.08;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.ma-vignette{position:fixed;inset:0;pointer-events:none;z-index:49;box-shadow:inset 0 0 160px 40px rgba(0,0,0,.75)}
.ma-section{position:relative;min-height:100vh;padding:96px 24px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.ma-h{font-family:${serif};font-weight:300;line-height:1.08;letter-spacing:.01em;margin:0}
.ma-glow{position:absolute;border-radius:50%;filter:blur(90px);pointer-events:none}
@keyframes fall{0%{transform:translate3d(0,-10vh,0) rotate(0deg);opacity:0}10%{opacity:.85}90%{opacity:.7}100%{transform:translate3d(var(--dx),110vh,0) rotate(var(--rot));opacity:0}}
.ma-petal{position:absolute;top:0;width:var(--s);height:calc(var(--s)*1.3);border-radius:100% 0 100% 0;
  background:radial-gradient(circle at 30% 30%,${C.rose},${C.wine} 60%,${C.burgundy});
  animation:fall var(--d) linear var(--delay) infinite;will-change:transform}
.ma-btn{font-family:${sans};font-size:15px;letter-spacing:.08em;padding:16px 34px;border-radius:999px;cursor:pointer;transition:box-shadow .5s,background .5s,transform .3s}
.ma-gold{background:linear-gradient(135deg,${C.gold},#a8854f);color:${C.midnight};border:none;box-shadow:0 0 28px rgba(197,164,109,.35)}
.ma-gold:hover{box-shadow:0 0 48px rgba(197,164,109,.6)}
.ma-ghost{background:transparent;color:${C.rose};border:1px solid ${C.burgundy}}
.ma-ghost:hover{background:rgba(74,16,31,.4);border-color:${C.wine}}
.ma-btn:focus-visible{outline:2px solid ${C.gold};outline-offset:4px}
.ma-polaroid img{transition:transform .9s cubic-bezier(.2,.7,.2,1)}
.ma-polaroid:hover img{transform:scale(1.05)}
@media (prefers-reduced-motion:reduce){.ma-petal{animation:none;opacity:.4}}
`;

/* ───────────────────────── Atmosphere ───────────────────────── */
function Petals({ count = 14 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        s: 9 + Math.random() * 12,
        d: 16 + Math.random() * 14,
        delay: -Math.random() * 28,
        dx: (Math.random() - 0.5) * 160,
        rot: 180 + Math.random() * 360,
        k: i,
      })),
    [count]
  );
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {petals.map((p) => (
        <span
          key={p.k}
          className="ma-petal"
          style={{ left: `${p.left}%`, "--s": `${p.s}px`, "--d": `${p.d}s`, "--delay": `${p.delay}s`, "--dx": `${p.dx}px`, "--rot": `${p.rot}deg` }}
        />
      ))}
    </div>
  );
}

function Rose({ size = 220, glow = 0.5 }) {
  // Dark red rose, drawn as layered spiral petals — no cartoon hearts.
  return (
    <motion.svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-hidden
      animate={{ filter: [`drop-shadow(0 0 ${30 * glow}px rgba(104,27,45,.8))`, `drop-shadow(0 0 ${55 * glow}px rgba(164,93,108,.55))`, `drop-shadow(0 0 ${30 * glow}px rgba(104,27,45,.8))`] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <radialGradient id="rg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={C.rose} />
          <stop offset="55%" stopColor={C.wine} />
          <stop offset="100%" stopColor={C.burgundy} />
        </radialGradient>
      </defs>
      <path d="M100 196 C100 150 96 140 92 126" stroke="#1d2a1c" strokeWidth="4" fill="none" />
      <path d="M96 160 C70 150 58 158 54 170 C76 174 90 170 96 160Z" fill="#1d2a1c" />
      <g stroke={C.midnight} strokeOpacity=".55" strokeWidth="1.2" fill="url(#rg)">
        <path d="M100 30 C148 32 168 78 150 112 C136 138 64 138 50 112 C32 78 52 32 100 30Z" />
        <path d="M100 44 C136 46 150 80 138 104 C126 124 74 124 62 104 C50 80 64 46 100 44Z" fillOpacity=".92" />
        <path d="M100 58 C126 60 134 82 124 98 C114 110 86 110 76 98 C66 82 74 60 100 58Z" fillOpacity=".95" />
        <path d="M100 70 C116 72 120 86 112 94 C106 100 94 100 88 94 C80 86 84 72 100 70Z" />
        <path d="M100 80 C108 82 110 90 104 92 C98 94 92 90 94 84 C95 81 98 80 100 80Z" fill={C.burgundy} />
      </g>
    </motion.svg>
  );
}

function Glow({ style }) {
  return <div className="ma-glow" aria-hidden style={style} />;
}

const reveal = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: (i = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.4, delay: i * 0.35, ease: [0.2, 0.7, 0.2, 1] } }),
};

/* ───────────────────────── 1. Landing + envelope ───────────────────────── */
function Landing({ onOpen, opened }) {
  return (
    <section className="ma-section" style={{ background: `radial-gradient(ellipse at 50% 30%, ${C.burgundy}88 0%, ${C.midnight} 65%)` }}>
      <Glow style={{ width: 420, height: 420, background: C.wine, opacity: 0.28, top: "6%" }} />
      <Petals />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2 }} style={{ position: "relative" }}>
        <Rose size={190} />
      </motion.div>
      <motion.p variants={reveal} initial="hidden" animate="show" custom={2}
        style={{ fontFamily: serif, fontStyle: "italic", fontSize: "clamp(20px,5vw,28px)", color: C.grey, margin: "28px 0 10px", position: "relative" }}>
        For the girl who means everything to me.
      </motion.p>
      <motion.h1 className="ma-h" variants={reveal} initial="hidden" animate="show" custom={3}
        style={{ fontSize: "clamp(52px,14vw,120px)", color: C.gold, position: "relative" }}>
        {HER_NAME}
      </motion.h1>

      {/* Envelope */}
      <motion.div variants={reveal} initial="hidden" animate="show" custom={5} style={{ position: "relative", marginTop: 44 }}>
        <motion.div
          animate={opened ? { y: 40, opacity: 0, scale: 0.9 } : { boxShadow: ["0 0 30px rgba(197,164,109,.15)", "0 0 60px rgba(197,164,109,.35)", "0 0 30px rgba(197,164,109,.15)"] }}
          transition={opened ? { duration: 1.2 } : { duration: 4, repeat: Infinity }}
          style={{ width: 240, height: 156, background: `linear-gradient(160deg, ${C.wine}, ${C.burgundy})`, border: `1px solid ${C.gold}55`, borderRadius: 4, position: "relative", perspective: 800 }}>
          <motion.div
            animate={{ rotateX: opened ? 180 : 0 }}
            transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 90, transformOrigin: "top", background: `linear-gradient(180deg, #7a2236, ${C.wine})`, clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
          <motion.div
            animate={{ scale: opened ? 0 : 1, opacity: opened ? 0 : 1 }}
            style={{ position: "absolute", top: 68, left: "50%", marginLeft: -22, width: 44, height: 44, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #e2c58f, ${C.gold} 55%, #8a6d3c)`, boxShadow: "0 0 22px rgba(197,164,109,.6)", display: "grid", placeItems: "center", fontFamily: script, fontSize: 24, color: C.burgundy }}>
            {HIS_NAME[0]}
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.button className="ma-btn ma-gold" onClick={onOpen} variants={reveal} initial="hidden" animate="show" custom={6}
        whileTap={{ scale: 0.97 }} style={{ marginTop: 40, position: "relative" }}>
        Open My Heart
      </motion.button>
    </section>
  );
}

/* ───────────────────────── 2. Letter ───────────────────────── */
function Letter() {
  return (
    <section className="ma-section" style={{ background: `linear-gradient(180deg, ${C.midnight}, ${C.charcoal} 50%, ${C.midnight})` }}>
      <Glow style={{ width: 380, height: 380, background: C.burgundy, opacity: 0.35, top: "30%", left: "-10%" }} />
      <motion.article
        initial={{ opacity: 0, y: 80, rotateX: 25 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.8, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ position: "relative", maxWidth: 560, width: "100%", textAlign: "left", padding: "48px 32px", background: `linear-gradient(160deg, ${C.ivory}, #e6d6c4)`, color: "#2a1a1d", borderRadius: 3, boxShadow: `0 30px 90px rgba(0,0,0,.7), 0 0 70px rgba(104,27,45,.4)` }}>
        <div aria-hidden style={{ position: "absolute", inset: 10, border: `1px solid ${C.gold}`, pointerEvents: "none" }} />
        <h2 className="ma-h" style={{ fontSize: 34, color: C.burgundy, marginBottom: 24 }}>My love,</h2>
        {LETTER.map((p, i) => (
          <motion.p key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.6, delay: 0.2 }}
            style={{ fontFamily: serif, fontSize: 20, lineHeight: 1.7, margin: "0 0 20px" }}>{p}</motion.p>
        ))}
        <p style={{ fontFamily: script, fontSize: 30, color: C.wine, margin: "32px 0 0", textAlign: "right" }}>{HIS_NAME}</p>
      </motion.article>
    </section>
  );
}

/* ───────────────────────── 3. Gallery ───────────────────────── */
function Gallery() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return (
    <section ref={ref} className="ma-section" style={{ background: `radial-gradient(ellipse at 50% 50%, ${C.burgundy}55, ${C.midnight} 70%)`, justifyContent: "flex-start" }}>
      <motion.h2 className="ma-h" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}
        style={{ fontSize: "clamp(34px,8vw,64px)", marginBottom: 12 }}>
        Moments I would <em style={{ color: C.gold }}>never</em> trade
      </motion.h2>
      <p style={{ color: C.grey, maxWidth: 420, margin: "0 0 56px", lineHeight: 1.7 }}>Some of the best of us, kept safe.</p>
      <motion.div style={{ y: drift, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 36, width: "100%", maxWidth: 960 }}>
        {PHOTOS.map((p, i) => (
          <motion.figure key={i} className="ma-polaroid"
            initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2.5 : -2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 1.3, delay: (i % 2) * 0.2 }}
            style={{ margin: 0, padding: "12px 12px 18px", background: C.charcoal, border: `1px solid ${C.gold}88`, boxShadow: `0 18px 40px rgba(0,0,0,.6), 0 0 36px rgba(104,27,45,.35)` }}>
            <div style={{ overflow: "hidden", aspectRatio: "4/5", background: C.burgundy }}>
              <img src={p.src} alt={p.caption} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <figcaption style={{ fontFamily: script, fontSize: 24, color: C.ivory, marginTop: 14 }}>{p.caption}</figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}

/* ───────────────────────── 4. Forgiveness ───────────────────────── */
function Forgiveness() {
  const [answer, setAnswer] = useState(null);
  return (
    <section className="ma-section" style={{ background: `radial-gradient(ellipse at 50% 35%, ${C.wine}55 0%, ${C.midnight} 60%)` }}>
      <Glow style={{ width: 520, height: 520, background: C.wine, opacity: 0.3, top: "4%" }} />
      <Petals count={20} />
      <motion.div initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.4 }} style={{ position: "relative" }}>
        <Rose size={260} glow={0.9} />
      </motion.div>
      <motion.h2 className="ma-h" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}
        style={{ fontSize: "clamp(44px,12vw,96px)", color: C.gold, margin: "24px 0", position: "relative" }}>{HER_NAME}</motion.h2>

      <AnimatePresence mode="wait">
        {!answer ? (
          <motion.div key="ask" exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.8 }} style={{ position: "relative", maxWidth: 560 }}>
            <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}
              style={{ fontFamily: serif, fontSize: "clamp(22px,5vw,32px)", lineHeight: 1.4, color: C.ivory, margin: "0 0 28px" }}>
              Even in the middle of our imperfect moments, you remain someone incredibly special to me.
            </motion.p>
            <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={4}
              style={{ fontFamily: serif, fontStyle: "italic", fontSize: "clamp(22px,5vw,30px)", lineHeight: 1.4, color: C.rose, margin: "0 0 44px" }}>
              Will you give us a chance to make things beautiful again?
            </motion.p>
            <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={6}
              style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
              <button className="ma-btn ma-gold" onClick={() => setAnswer("yes")}>I Forgive You ❤️</button>
              <button className="ma-btn ma-ghost" onClick={() => setAnswer("time")}>I Need Some Time</button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div key={answer} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6 }}
            style={{ position: "relative", maxWidth: 520 }}>
            <p style={{ fontFamily: serif, fontSize: "clamp(24px,5.5vw,34px)", lineHeight: 1.45, color: C.ivory, margin: 0 }}>
              {answer === "yes"
                ? "Thank you. I will spend every day showing you that this chance matters to me."
                : "Take all the time you need. I will be here, and I will respect whatever you decide."}
            </p>
            <p style={{ fontFamily: script, fontSize: 30, color: C.gold, marginTop: 24 }}>{HIS_NAME}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────────────────────── App ───────────────────────── */
export default function Apology() {
  const [opened, setOpened] = useState(false);
  const open = () => {
    setOpened(true);
    setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" }), 1500);
  };
  return (
    <div className="ma-root">
      <style>{css}</style>
      <div className="ma-grain" aria-hidden />
      <div className="ma-vignette" aria-hidden />
      <Landing onOpen={open} opened={opened} />
      <div id="letter"><Letter /></div>
      <Gallery />
      <Forgiveness />
    </div>
  );
}