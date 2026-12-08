import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeOut, Arrow } from "./motion.jsx";
import { H235 } from "./data.js";

// US session state on the new 23/5 week (per Conviction's own 23/5 page):
// Sun 9 PM ET to Fri 8 PM ET, with a pause 8-9 PM ET each weekday evening.
function session(d) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(d).map((x) => [x.type, x.value]));
  const day = p.weekday, h = Number(p.hour) % 24, m = Number(p.minute), mins = h * 60 + m;
  const clock = `${String(h).padStart(2, "0")}:${p.minute}:${p.second}`;
  if (day === "Sat" || (day === "Sun" && h < 21) || (day === "Fri" && h >= 20)) return { clock, state: "closed for the weekend", open: false };
  if (h === 20) return { clock, state: "in the one-hour evening pause", open: false };
  if (h >= 21 || mins < 240) return { clock, state: "open, overnight session", open: true };
  if (mins < 570) return { clock, state: "open, pre-market", open: true };
  if (mins < 960) return { clock, state: "open, regular hours", open: true };
  return { clock, state: "open, after hours", open: true };
}

function Clock() {
  const [s, setS] = useState(() => session(new Date()));
  useEffect(() => { const id = setInterval(() => setS(session(new Date())), 1000); return () => clearInterval(id); }, []);
  return (
    <a href={H235} className="mono inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[10px] border border-line bg-white/70 px-3 py-2 text-[12.5px] text-ink2 hover:border-gray2">
      <i className={`blip h-2 w-2 rounded-full ${s.open ? "bg-green" : "bg-gray2"}`} />
      <span>New York {s.clock}</span>
      <span className="text-gray">US stocks: {s.state}</span>
    </a>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yVid = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, -3]);
  const line1 = "Your ambassadors need a 30-second video.".split(" ");
  return (
    <section ref={ref} className="dots relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[1.25fr_0.75fr] [&>*]:min-w-0">
        <motion.div style={{ y: yText }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}><Clock /></motion.div>
          <h1 className="kin mt-8 text-[clamp(2.8rem,7.2vw,6.6rem)]">
            {line1.map((w, i) => (
              <motion.span key={i} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.12 + i * 0.07, ease: easeOut }}>{w}</motion.span>
            ))}
            <motion.span className="ser inline-block text-navy" initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, delay: 0.75, ease: easeOut }}>I cut three.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease: easeOut }}
            className="mt-8 max-w-[38rem] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-relaxed text-gray">
            US stocks started trading overnight this week, and your own videos are all wide-screen demos. So I cut three finished vertical ads, 30 to 45 seconds like your ambassador rules ask, from your own product clips and site. Plus the hooks, a brief for creators, and a two-week test plan.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#ads" className="btn bg-navy text-white hover:bg-navy2">Watch the three ads <Arrow className="h-4 w-4" /></a>
            <a href="#plan" className="btn border border-line bg-white text-ink hover:border-gray2">The test plan</a>
          </motion.div>
        </motion.div>
        <motion.div style={{ y: yVid, rotate: rot }} initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: 0.4, ease: easeOut }}
          className="mx-auto w-full max-w-[240px] sm:max-w-[340px]">
          <video src="./video/conviction-23-5.mp4" poster="./img/poster-night.jpg" autoPlay muted loop playsInline className="aspect-[9/16] w-full rounded-[14px] border border-line bg-white object-cover shadow-[0_30px_80px_-30px_#101b4655]" />
          <p className="mono mt-3 text-center text-[12px] text-gray">ad 1 of 3 · sound off · 32 s</p>
        </motion.div>
      </div>
    </section>
  );
}
