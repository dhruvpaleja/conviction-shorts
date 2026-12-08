import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Arrow, easeOut } from "./motion.jsx";
import { SHOTS, ADS, HOOKS, BRIEF, PLAN, ROLE, SITE, AMB, REPO, MAIL } from "./data.js";

function useCopy() {
  const [k, setK] = useState(null);
  const copy = async (key, text) => { try { await navigator.clipboard.writeText(text); setK(key); setTimeout(() => setK(null), 1500); } catch { setK(null); } };
  return [k, copy];
}

function Label({ children }) {
  return <p className="mono text-[13px] uppercase tracking-wider text-gray">{children}</p>;
}

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-navy px-4 py-2 text-center text-[12.5px] font-medium text-white">
      <span className="sm:hidden">Job sample by Dhruv Paleja · not Conviction's site</span>
      <span className="hidden sm:inline">A job sample by Dhruv Paleja for Conviction's Head of Growth role. Not Conviction's site, not affiliated. No ads have been run.</span>
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-[34px] z-40 border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src="./img/logo.png" alt="Conviction" className="h-[22px] w-auto" />
          <span className="mono hidden text-[12px] uppercase text-gray sm:inline">/ shorts kit</span>
        </a>
        <nav className="flex items-center gap-5 text-[14px] font-medium text-gray sm:gap-7">
          <a href="#ads" className="hidden hover:text-ink sm:inline">Ads</a>
          <a href="#hooks" className="hidden hover:text-ink sm:inline">Hooks</a>
          <a href="#plan" className="hover:text-ink">Plan</a>
          <a href="#contact" className="btn bg-ink px-3.5 py-2 text-[13px] text-white">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export function Marquee() {
  const row = [...SHOTS, ...SHOTS];
  return (
    <section aria-label="Conviction pages used as source" className="overflow-hidden border-b border-line bg-white py-7">
      <div className="marq flex w-max gap-5">
        {row.map((s, k) => (
          <figure key={k} className="w-[170px] shrink-0 sm:w-[210px]">
            <img src={`./img/${s.src}`} alt={`Conviction: ${s.cap}`} loading="lazy" className="aspect-[4/5] w-full rounded-[10px] border border-line object-cover object-top" />
            <figcaption className="mono mt-2 text-[12px] text-gray">{s.cap}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Gap() {
  const rows = [
    ["Your YouTube", "Five wide-screen demos, none cut for a phone. The newest two have one view each."],
    ["Your ambassador rules", "Every application needs a 30 to 45 second video of a live agent."],
    ["Your news", "US stocks trade 23 hours a day since Sunday. Your page explains it; no video does."],
  ];
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <Label>What I noticed</Label>
        <h2 className="kin mt-4 max-w-4xl text-[clamp(2.2rem,5.2vw,4.4rem)]">You ask creators for short videos. <span className="ser text-navy">You don't post any.</span></h2>
      </Reveal>
      <div className="mt-12 grid border-t border-ink md:grid-cols-3 [&>*]:min-w-0">
        {rows.map(([a, b], i) => (
          <Reveal key={a} delay={i * 0.08}>
            <div className={`h-full border-b border-line py-6 md:border-b-0 md:py-8 ${i ? "md:border-l md:pl-8" : ""} md:pr-8`}>
              <p className="mono text-[12px] uppercase text-gray">{a}</p>
              <p className="mt-3 text-[22px] font-semibold leading-snug tracking-[-0.02em]">{b}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal><p className="mt-8 max-w-3xl text-[17px] leading-relaxed text-gray">A short video that shows a sentence turning into a running trade is the whole product in 30 seconds. You already have the footage. It just needs cutting for a phone.</p></Reveal>
    </section>
  );
}

export function Ads() {
  const [id, setId] = useState(ADS[0].id);
  const [k, copy] = useCopy();
  const ad = ADS.find((a) => a.id === id);
  const vid = useRef(null);
  useEffect(() => { const v = vid.current; if (v) { v.currentTime = 0; v.play().catch(() => {}); } }, [id]);
  return (
    <section id="ads" className="border-y border-line bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <Label>The three ads</Label>
          <h2 className="kin mt-4 max-w-4xl text-[clamp(2.2rem,5.2vw,4.4rem)]">Finished, not storyboards. <span className="ser text-navy">Press play.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-gray">1080×1920, 30 to 33 seconds, captioned for sound-off. Every frame is your product or your site. Each one ends with a risk line, because your footer links a client relationship summary and the hooks stay away from return numbers.</p>
        </Reveal>
        <div role="tablist" aria-label="Choose an ad" className="mt-10 flex flex-wrap gap-2">
          {ADS.map((a, i) => (
            <button key={a.id} role="tab" aria-selected={id === a.id} onClick={() => setId(a.id)}
              className={`rounded-[10px] border px-4 py-2.5 text-left text-[15px] font-semibold transition-colors ${id === a.id ? "border-navy bg-navy text-white" : "border-line bg-paper text-ink hover:border-gray2"}`}>
              <span className="mono mr-2 text-[12px] opacity-70">0{i + 1}</span>{a.title}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[360px_1fr] [&>*]:min-w-0">
          <div className="mx-auto w-full max-w-[360px]">
            <video ref={vid} key={ad.file} src={`./video/${ad.file}.mp4`} poster={`./img/poster-${ad.id}.jpg`} controls muted playsInline autoPlay loop preload="metadata" className="aspect-[9/16] w-full rounded-[14px] border border-line bg-paper object-cover" />
            <a href={`./video/${ad.file}.mp4`} download className="mono mt-3 block text-center text-[12.5px] text-navy underline underline-offset-2">download the mp4 · {ad.len}</a>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={ad.id} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: easeOut }}>
              <p className="mono text-[12px] uppercase text-gray">Hook</p>
              <p className="mt-2 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.04em]">{ad.hook}</p>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-gray">{ad.why}</p>
              <ol className="mt-7 border-t border-line">
                {ad.beats.map((b, i) => (
                  <li key={i} className="flex gap-4 border-b border-line py-2.5 text-[15.5px]"><span className="mono w-6 shrink-0 text-[12px] leading-6 text-gray2">{String(i + 1).padStart(2, "0")}</span><span>{b}</span></li>
                ))}
              </ol>
              <div className="mt-7 rounded-[12px] border border-line bg-paper">
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <span className="mono text-[12px] uppercase text-gray">Post caption</span>
                  <button onClick={() => copy(ad.id, ad.caption)} className="mono text-[12px] uppercase text-navy">{k === ad.id ? "copied ✓" : "copy"}</button>
                </div>
                <p className="whitespace-pre-line px-4 py-4 text-[15.5px] leading-relaxed">{ad.caption}</p>
              </div>
              <p className="mt-4 text-[15px] text-gray"><b className="text-ink">Where:</b> {ad.run}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Hooks() {
  const [k, copy] = useCopy();
  return (
    <section id="hooks" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <Reveal>
            <Label>Ten more hooks</Label>
            <h2 className="kin mt-4 text-[clamp(2rem,4.4vw,3.6rem)]">The first three seconds, <span className="ser text-navy">ready to test.</span></h2>
          </Reveal>
          <ul className="mt-8 border-t border-ink">
            {HOOKS.map((h, i) => (
              <Reveal key={h} delay={i * 0.03}>
                <li className="group flex items-start justify-between gap-4 border-b border-line py-3.5">
                  <span className="text-[17px] leading-snug"><span className="mono mr-3 text-[12px] text-gray2">{String(i + 1).padStart(2, "0")}</span>{h}</span>
                  <button onClick={() => copy(i, h)} className="mono shrink-0 text-[12px] uppercase text-navy opacity-70 group-hover:opacity-100">{k === i ? "✓" : "copy"}</button>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <Reveal>
            <Label>Brief for ambassadors</Label>
            <h2 className="kin mt-4 text-[clamp(2rem,4.4vw,3.6rem)]">One template, <span className="ser text-navy">45 seconds max.</span></h2>
            <p className="mt-5 text-[17px] leading-relaxed text-gray">Your <a href={AMB} className="underline underline-offset-2">ambassador page</a> asks for 30 to 45 seconds and a live deployment. This is the same shape as ad 3, so every creator video looks like it belongs to you.</p>
          </Reveal>
          <ol className="mt-8 border-t border-ink">
            {BRIEF.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05}>
                <li className="grid grid-cols-[84px_1fr] gap-4 border-b border-line py-4">
                  <span className="mono text-[13px] text-navy">{t}</span>
                  <span className="text-[16.5px] leading-relaxed">{d}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Plan() {
  const steps = ["Idea", "Strategy", "Backtest", "Live"];
  const [hot, setHot] = useState(2);
  return (
    <section id="plan" className="bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="mono text-[13px] uppercase tracking-wider text-white/60">Two-week test</p>
          <h2 className="kin mt-4 max-w-4xl text-[clamp(2.2rem,5.2vw,4.4rem)]">Judge every ad by <span className="ser text-[#b9c3f0]">step three,</span> not views.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-4 gap-2 sm:gap-3">
            {steps.map((s, i) => (
              <button key={s} onMouseEnter={() => setHot(i)} onFocus={() => setHot(i)} onClick={() => setHot(i)}
                className={`rounded-[10px] border px-2 py-4 text-left transition-colors sm:px-4 ${hot === i ? "border-white bg-white text-navy" : "border-white/25 text-white/80"}`}>
                <span className="mono block text-[11px] opacity-70">0{i + 1}</span>
                <span className="block text-[15px] font-semibold sm:text-[19px]">{s}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-white/75">
            {["Sign-ups are cheap. Count them, but don't trust them yet.", "A typed strategy means they understood the product.", "The backtest is the moment of magic. An ad wins here.", "Live or paper deploys are the real goal. Watch the ratio from step three."][hot]}
          </p>
        </Reveal>
        <div className="mt-12 grid gap-0 border-t border-white/30 md:grid-cols-2 [&>*]:min-w-0">
          {PLAN.map(([w, d], i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className={`border-b border-white/15 py-6 ${i % 2 ? "md:pl-8" : "md:pr-8"}`}>
                <p className="mono text-[12px] uppercase text-white/55">{w}</p>
                <p className="mt-2 text-[18px] leading-relaxed">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="mono mt-6 text-[12px] text-white/50">Budget is your call; I'd start small per platform and only scale the hook that wins on step three.</p></Reveal>
      </div>
    </section>
  );
}

export function Role() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-28">
      <Reveal>
        <Label>The role, line by line</Label>
        <h2 className="kin mt-4 max-w-3xl text-[clamp(2rem,4.4vw,3.6rem)]">What your Head of Growth post asks for, <span className="ser text-navy">and where it is here.</span></h2>
      </Reveal>
      <div className="mt-10 border-t border-ink">
        {ROLE.map(([a, b], i) => (
          <Reveal key={a} delay={i * 0.04}>
            <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-10">
              <p className="text-[19px] font-semibold tracking-[-0.02em]">{a}</p>
              <p className="text-[16.5px] leading-relaxed text-gray">{b}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2 [&>*]:min-w-0">
          <div>
            <Label>Who made this</Label>
            <p className="mt-3 text-[17px] leading-relaxed text-gray"><b className="text-ink">Dhruv Paleja</b>, 20, Mumbai. I make short videos and run paid ads on Meta and Google, with four years of SEO and five years building for the web. At Soul Yatri I built the Jyotish app that 5,000 astrologers use. Remote, and I can join immediately.</p>
          </div>
          <div>
            <Label>What I didn't do</Label>
            <p className="mt-3 text-[17px] leading-relaxed text-gray">No ads were run and no account was touched. The cuts are silent so you can add a trending sound in-app; I licensed no music. I used only your public clips and pages, and took the 23/5 hours from your own page.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Final() {
  return (
    <section id="contact" className="dots border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <h2 className="kin max-w-[15ch] text-[clamp(2.6rem,7vw,6rem)]">Got an idea? <span className="ser text-navy">I'll cut the next ten.</span></h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={MAIL} className="btn bg-navy text-white hover:bg-navy2">chindhru@gmail.com <Arrow className="h-4 w-4" /></a>
            <a href={REPO} className="btn border border-line bg-white text-ink">How the ads are made</a>
            <a href={SITE} className="btn border border-line bg-white text-ink">convictiontrade.ai</a>
          </div>
          <p className="mono mt-12 text-[12px] leading-relaxed text-gray">Not Conviction's site · footage, screens and logo are Conviction's, used only for this sample · noindex</p>
        </Reveal>
      </div>
    </section>
  );
}
