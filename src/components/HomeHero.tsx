"use client";

import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Bot,
  ChartColumn,
  Globe,
  Inbox,
  Megaphone,
  Printer,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { useSite } from "@/components/SiteContext";
import { ChannelAppIcon, type ChannelId } from "@/components/HeroFlowVisual";

const LIME = "#78D400";
const HEADER_H = 64; // sticky site header
const MARK_RISE = 1.35; // the mark grows this much as it rises to the centre
const MARK_MAX = 1.6; // largest scale the mark ever reaches (it's drawn at this size, scaled down → stays crisp)

/* Scroll timeline — fractions of the pinned scroll distance */
const TEXT_OUT = [0, 0.2];
const RISE = [0, 0.28]; // ecosystem moves to the centre, fully in view
const FADE_START = 0.38; // …held for a moment, then the items fade away one after another
const FADE_STEP = 0.011;
const FADE_LEN = 0.07;
const MORPH = [0.6, 0.7]; // the mark closes into a green circle
const WAVE = [0.7, 0.92]; // the circle becomes a green wave that opens onto the next section

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Smoothstep from a → b. */
const ss = (a: number, b: number, v: number) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c = 1.7;
  const x = t - 1;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

type Layout = { W: number; H: number; cx: number; cy0: number; cy1: number; Ro: number; Ri: number; Rm: number; cover: number };

/**
 * Home page hero — one message, one action, and the Open Commerce mark with everything it
 * does orbiting around it (modules inside, sales channels outside).
 *
 * Scrolling plays one short, scrubbed sequence while the hero stays pinned:
 * the message lifts away → the whole ecosystem settles in the centre → the modules and
 * channels fade away one by one → the mark closes into a green circle → the circle turns
 * into a green wave whose centre opens straight onto the next section.
 * Everything is positioned per frame (no nested rotations), so labels always stay upright.
 */
export function HomeHero({ lang }: { lang: Lang }) {
  const bn = lang === "bn";
  const { openSignup } = useSite();

  const wrapRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const orbitLayerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const outerRingRef = useRef<HTMLDivElement | null>(null);
  const innerRingRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const arcsRef = useRef<SVGGElement | null>(null);
  const fillBottomRef = useRef<SVGGElement | null>(null);
  const fullRef = useRef<SVGCircleElement | null>(null);
  const waveRef = useRef<HTMLDivElement | null>(null);

  const modules: { icon: LucideIcon; label: string }[] = bn
    ? [
        { icon: Inbox, label: "ইনবক্স" },
        { icon: ShoppingBag, label: "অর্ডার" },
        { icon: Truck, label: "কুরিয়ার" },
        { icon: Printer, label: "প্রিন্টিং" },
        { icon: Bot, label: "এআই এজেন্ট" },
        { icon: Globe, label: "ওয়েবসাইট" },
        { icon: Megaphone, label: "বিজ্ঞাপন" },
        { icon: ChartColumn, label: "রিপোর্ট" },
      ]
    : [
        { icon: Inbox, label: "Inbox" },
        { icon: ShoppingBag, label: "Orders" },
        { icon: Truck, label: "Courier" },
        { icon: Printer, label: "Printing" },
        { icon: Bot, label: "AI agent" },
        { icon: Globe, label: "Website" },
        { icon: Megaphone, label: "Ads" },
        { icon: ChartColumn, label: "Reports" },
      ];
  const channels: ChannelId[] = ["fb", "ig", "wa", "web", "fb", "ig", "wa", "web"];

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const orbitLayer = orbitLayerRef.current;
    const text = textRef.current;
    const outerRing = outerRingRef.current;
    const innerRing = innerRingRef.current;
    const glow = glowRef.current;
    const rippleEl = rippleRef.current;
    const mark = markRef.current;
    const arcs = arcsRef.current;
    const fillBottom = fillBottomRef.current;
    const full = fullRef.current;
    const wave = waveRef.current;
    if (!wrap || !stage || !orbitLayer || !text || !outerRing || !innerRing || !glow || !rippleEl) return;
    if (!mark || !arcs || !fillBottom || !full || !wave) return;
    const items = itemRefs.current;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let L: Layout | null = null;

    /* ---------- Layout: biggest orbit that fits under the message, mark fully in view ---------- */
    const measure = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const mobile = W < 640;
      const textBottom = text.offsetTop + text.offsetHeight;
      const itemR = mobile ? 22 : 28;
      const top0 = textBottom + (mobile ? 26 : 34) + itemR; // where the outer ring may start
      const pad = mobile ? 26 : Math.max(28, H * 0.04);
      // never bigger than what fits when centred (so the whole ecosystem can be seen at once)
      const maxRo = Math.min(mobile ? W * 0.62 : Math.min(560, W * 0.46), H / 2 - itemR - 12);
      const guess = Math.min(maxRo, (H - pad - top0) / 1.3);
      const Rm = Math.max(40, Math.min(mobile ? 64 : 124, guess * 0.3));
      const cy0Floor = H - pad - Rm;
      const Ro = Math.max(140, Math.min(maxRo, cy0Floor - top0));
      const cy0 = Math.min(cy0Floor, top0 + Ro);
      const Ri = Ro * (mobile ? 0.6 : 0.62);
      L = { W, H, cx: W / 2, cy0, cy1: H / 2, Ro, Ri, Rm, cover: Math.hypot(W / 2, H / 2) };

      outerRing.style.width = outerRing.style.height = `${2 * Ro}px`;
      innerRing.style.width = innerRing.style.height = `${2 * Ri}px`;
      glow.style.width = glow.style.height = `${Rm * 6.4}px`;
      mark.style.width = mark.style.height = `${2 * Rm * MARK_MAX * 1.04}px`;
    };

    const readProgress = () => {
      const scrollable = wrap.offsetHeight - stage.offsetHeight;
      if (reduce || scrollable <= 0) return 0;
      return clamp01((HEADER_H - wrap.getBoundingClientRect().top) / scrollable);
    };

    const ripple = (x: number, y: number, r: number) => {
      if (reduce) return;
      rippleEl.style.width = rippleEl.style.height = `${2 * r}px`;
      rippleEl.animate(
        [
          { transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(1)`, opacity: 0.7 },
          { transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(2.4)`, opacity: 0 },
        ],
        { duration: 800, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
      );
    };

    const t0 = performance.now();
    let morphed = false;

    /* ---------- Draw one frame for scroll progress p ---------- */
    const draw = (now: number, p: number) => {
      if (!L) return;
      const { cx, cy0, cy1, Ro, Ri, Rm, cover } = L;
      const t = reduce ? 0 : (now - t0) / 1000;
      const intro = reduce ? 1e9 : now - t0;

      // 1 · the message lifts away
      const tx = ss(TEXT_OUT[0], TEXT_OUT[1], p);
      text.style.transform = tx > 0 ? `translate3d(0, ${-56 * tx}px, 0) scale(${1 - 0.05 * tx})` : "";
      text.style.opacity = String(1 - tx);
      text.style.filter = tx > 0.01 ? `blur(${6 * tx}px)` : "";
      text.style.pointerEvents = tx > 0.4 ? "none" : "";

      // 2 · the ecosystem settles in the centre; the bottom fade melts away so it's all in view
      const rise = easeInOut(clamp01((p - RISE[0]) / (RISE[1] - RISE[0])));
      const cy = lerp(cy0, cy1, rise);
      const fadePx = Math.round(180 * (1 - rise));
      const mask = fadePx > 0 ? `linear-gradient(to bottom, #000 calc(100% - ${fadePx}px), transparent)` : "none";
      orbitLayer.style.setProperty("mask-image", mask);
      orbitLayer.style.setProperty("-webkit-mask-image", mask);

      // 3 · the mark → a green circle
      const m = ss(MORPH[0], MORPH[1], p);
      const dl = clamp01((p - WAVE[0]) / (WAVE[1] - WAVE[0]));
      const mi = clamp01(intro / 800);
      const s = lerp(1, MARK_RISE, rise) * lerp(0.55, 1, easeOutBack(mi)) * (1 + 0.12 * Math.sin(Math.PI * m));
      mark.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(${180 * easeInOut(m)}deg) scale(${s / MARK_MAX})`;
      mark.style.opacity = dl > 0 ? "0" : String(mi);
      arcs.style.opacity = String(1 - ss(0, 0.75, m));
      fillBottom.setAttribute("transform", `scale(1 ${m.toFixed(4)})`);
      full.style.opacity = String(ss(0.65, 1, m));
      const isMorphed = m >= 0.999;
      if (isMorphed && !morphed) ripple(cx, cy, Rm * s);
      morphed = isMorphed;

      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${lerp(1, 1.2, rise)})`;
      glow.style.opacity = String(mi * (1 - ss(0, 0.3, dl)));

      // 4 · rings + items orbit; after a short hold they fade away in place, one after another
      const ri = easeOut(clamp01((intro - 100) / 900));
      const spinO = t * 3;
      const spinI = -t * 4;
      const ringOp = String(ri * (1 - ss(FADE_START + 0.06, FADE_START + 0.22, p)));
      const ringScale = lerp(0.4, 1, ri);
      outerRing.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(${spinO}deg) scale(${ringScale})`;
      outerRing.style.opacity = ringOp;
      innerRing.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) rotate(${spinI}deg) scale(${ringScale})`;
      innerRing.style.opacity = ringOp;

      for (let i = 0; i < 16; i++) {
        const el = items[i];
        if (!el) continue;
        const outer = i < 8;
        const j = outer ? i : i - 8;
        const order = outer ? j * 2 : j * 2 + 1; // alternate channel / module
        const f = ss(0, 1, (p - FADE_START - order * FADE_STEP) / FADE_LEN); // 0 → 1: fading away
        const ii = clamp01((intro - 250 - order * 45) / 850); // load-in: pops out of the mark
        const r = (outer ? Ro : Ri) * easeOutBack(ii) * (1 + 0.06 * f);
        const deg = (outer ? j * 45 - 90 + spinO : j * 45 - 67.5 + spinI) * (Math.PI / 180);
        const x = cx + r * Math.cos(deg);
        const y = cy + r * Math.sin(deg);
        const sc = lerp(0.3, 1, ss(0, 0.6, ii)) * (1 - 0.25 * f);
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${sc})`;
        el.style.opacity = String((1 - f) * clamp01(ii * 2.5));
        el.style.filter = f > 0.01 ? `blur(${4 * f}px)` : "";
      }

      // 5 · the green circle becomes an expanding wave; its centre opens onto the next section
      //     (the stage is masked away inside the wave, so whatever is underneath shows through)
      if (dl > 0) {
        const R0 = Rm * MARK_RISE;
        const outerR = lerp(R0, cover * 1.12, easeInOut(dl));
        const holeR = lerp(0, cover * 1.12, easeInOut(clamp01((dl - 0.1) / 0.9)));
        const holePct = (holeR / outerR) * 100;
        wave.style.width = wave.style.height = `${2 * outerR}px`;
        wave.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
        wave.style.background =
          holeR > 0.5
            ? `radial-gradient(circle closest-side, transparent ${holePct.toFixed(2)}%, ${LIME} ${Math.min(100, holePct + 0.4).toFixed(2)}%)`
            : LIME;
        wave.style.opacity = "1";
        const stageMask =
          holeR > 0.5 ? `radial-gradient(circle at ${cx}px ${cy}px, transparent ${holeR.toFixed(1)}px, #000 ${(holeR + 1).toFixed(1)}px)` : "";
        stage.style.setProperty("mask-image", stageMask);
        stage.style.setProperty("-webkit-mask-image", stageMask);
        stage.style.visibility = holeR >= cover + 2 ? "hidden" : "";
      } else {
        wave.style.opacity = "0";
        stage.style.removeProperty("mask-image");
        stage.style.removeProperty("-webkit-mask-image");
        stage.style.visibility = "";
      }
    };

    /* ---------- Loop: runs only while the hero is on screen ---------- */
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let sp = readProgress();
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(100, now - last);
      last = now;
      const target = readProgress();
      sp += (target - sp) * (1 - Math.exp(-dt / 60)); // eases toward the scroll position
      if (Math.abs(target - sp) < 0.0004) sp = target;
      draw(now, sp);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const ro = new ResizeObserver(() => {
      measure();
      if (reduce) draw(performance.now(), 0);
      else start();
    });
    ro.observe(stage);
    ro.observe(text);
    measure();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);

    if (reduce) draw(performance.now(), 0);
    else start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    /* Tall track so the stage stays pinned while the sequence plays. The next section slides in
       underneath the last stretch (negative margin), so the opening wave reveals it: on lg it is
       already pinned in place when the wave opens; below lg (not pinned) it lands as the wave ends. */
    <section
      id="home"
      ref={wrapRef}
      className="pointer-events-none relative z-10 -mb-[calc((100svh_-_64px)*1.072)] h-[calc((100svh_-_64px)*1.9)] w-full motion-reduce:mb-0 motion-reduce:h-auto sm:-mb-[calc((100svh_-_64px)*1.08)] sm:h-[calc((100svh_-_64px)*2)] sm:motion-reduce:mb-0 lg:-mb-[calc((100svh_-_64px)*1.278)] lg:motion-reduce:mb-0"
    >
      <div
        ref={stageRef}
        className="sticky top-16 flex h-[calc(100svh-64px)] w-full flex-col items-center overflow-hidden bg-[#FAF9F5]"
      >
        {/* ---------- Orbits (soft fade at the bottom instead of a hard edge) ---------- */}
        <div
          ref={orbitLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_calc(100%_-_180px),transparent)]"
        >
          <div
            ref={outerRingRef}
            className="absolute top-0 left-0 rounded-full border border-dashed border-black/[0.13] opacity-0 will-change-transform"
          />
          <div
            ref={innerRingRef}
            className="absolute top-0 left-0 rounded-full border border-black/[0.08] opacity-0 will-change-transform"
          />

          {/* Sales channels — outer orbit */}
          {channels.map((c, i) => (
            <div
              key={`c${i}`}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="absolute top-0 left-0 opacity-0 will-change-transform"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.06] bg-white shadow-[0_8px_20px_-10px_rgba(20,20,20,0.35)] sm:h-14 sm:w-14">
                <ChannelAppIcon id={c} />
              </span>
            </div>
          ))}

          {/* What Open Commerce does — inner orbit */}
          {modules.map(({ icon: Icon, label }, i) => (
            <div
              key={`m${i}`}
              ref={(el) => {
                itemRefs.current[i + 8] = el;
              }}
              className="absolute top-0 left-0 opacity-0 will-change-transform"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white p-1.5 text-[13px] font-semibold whitespace-nowrap text-[#141414] shadow-[0_8px_20px_-10px_rgba(20,20,20,0.35)] sm:pr-3.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141414] text-[#78D400]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="hidden sm:inline">{label}</span>
              </span>
            </div>
          ))}
        </div>

        {/* ---------- The mark (green half on top) + its glow, ripple and the green wave ---------- */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            ref={glowRef}
            className="absolute top-0 left-0 rounded-full bg-[radial-gradient(closest-side,rgba(120,212,0,0.30),rgba(120,212,0,0.08)_55%,transparent)] opacity-0"
          />
          <div ref={rippleRef} className="absolute top-0 left-0 rounded-full border-2 border-[#78D400] opacity-0" />
          <div ref={markRef} className="absolute top-0 left-0 opacity-0 will-change-transform">
            <svg viewBox="-104 -104 208 208" className="h-full w-full overflow-visible">
              {/* lower half that grows in when the mark closes into a circle */}
              <g ref={fillBottomRef} transform="scale(1 0)">
                <path d="M -87.31 11 A 88 88 0 0 0 87.31 11 Z" fill={LIME} stroke={LIME} strokeWidth="24" strokeLinejoin="round" />
              </g>
              {/* the "C" arcs */}
              <g ref={arcsRef} fill="none" stroke="#1C1C1C" strokeWidth="20" strokeLinecap="round">
                <path d="M 86.04 29.63 A 91 91 0 0 1 22.02 88.3" />
                <path d="M -22.02 88.3 A 91 91 0 0 1 -86.04 29.63" />
              </g>
              {/* the green half */}
              <path d="M -87.31 -11 A 88 88 0 0 1 87.31 -11 Z" fill={LIME} stroke={LIME} strokeWidth="24" strokeLinejoin="round" />
              <circle ref={fullRef} r="100" fill={LIME} opacity="0" />
            </svg>
          </div>
          <div ref={waveRef} className="absolute top-0 left-0 rounded-full opacity-0" />
        </div>

        {/* ---------- Message ---------- */}
        <div
          ref={textRef}
          className="pointer-events-auto relative z-10 w-full px-5 pt-12 text-center will-change-transform sm:px-8 md:pt-14 lg:pt-16 [@media(max-height:800px)]:pt-10"
        >
          <h1
            className={`mx-auto max-w-5xl font-bold text-[#141414] ${
              bn
                ? "text-[36px] sm:text-[54px] lg:text-[62px] xl:text-[68px]"
                : "text-[32px] leading-[1.08] tracking-[-0.035em] sm:text-[52px] lg:text-[66px] xl:text-[72px]"
            }`}
          >
            {bn ? (
              <>
                <span className="block">সোশ্যাল মিডিয়ার পুরো ব্যবসা</span>
                <span className="oc-light block text-[#4D9100]">চালান একটি অ্যাপ থেকে।</span>
              </>
            ) : (
              <>
                <span className="block">Run your social‑media business</span>
                <span className="oc-light block text-[#4D9100]">from one app.</span>
              </>
            )}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[16px] text-[#575C54] sm:text-[18px]">
            {bn ? "মেসেজ থেকে ডেলিভারি — ওয়েবসাইট ছাড়াই, ফ্রিতে শুরু।" : "From message to delivery — no website needed, free to start."}
          </p>

          <button
            type="button"
            onClick={() => openSignup()}
            className="mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141414] px-8 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-14px_rgba(20,20,20,0.6)] transition-colors hover:bg-[#2A2A2A]"
          >
            {bn ? "স্টোর তৈরি করুন" : "Create Store"}
            <ArrowRight className="h-4 w-4 text-[#78D400]" />
          </button>
        </div>
      </div>
    </section>
  );
}
