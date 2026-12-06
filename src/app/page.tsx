"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DISCIPLINES = [
  {
    num: "01",
    tag: "STRENGTH & HYPERTROPHY",
    title: "IRON ARCHITECTURE",
    desc: "Olympic barbells, calibrated plates, squat racks, and plate-loaded machines built for progressive overload.",
  },
  {
    num: "02",
    tag: "METABOLIC CONDITIONING",
    title: "FAT LOSS & HIIT",
    desc: "Structured high-output circuits and cardio conditioning designed to strip body fat while preserving lean muscle.",
  },
  {
    num: "03",
    tag: "1-ON-1 COACHING",
    title: "PERSONAL TRANSFORMATION",
    desc: "Dedicated floor coaches guiding form, split design, and sustainable nutrition for measurable results.",
  },
];

const PLANS = [
  {
    name: "Monthly Pass",
    price: "₹1,500",
    period: "/ month",
    features: [
      "Full strength & cardio floor access",
      "General floor trainer guidance",
      "Morning & evening flexibility (6AM – 10PM)",
    ],
    featured: false,
  },
  {
    name: "Quarterly Transformation",
    price: "₹3,999",
    period: "/ 3 months",
    features: [
      "Full gym & functional zone access",
      "Custom workout split & progression",
      "Monthly body composition check-in",
    ],
    featured: true,
  },
  {
    name: "Annual Elite",
    price: "₹12,999",
    period: "/ year",
    features: [
      "12 months unlimited floor access",
      "Priority personal training rates",
      "Nutrition & supplement roadmap",
    ],
    featured: false,
  },
];

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".scroll-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* SECTION A — CINEMATIC HERO WITH GYM VIDEO */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0e0e10] py-20 md:py-32">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        >
          <source
            src="https://videos.pexels.com/video-files/4761426/4761426-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0e0e10]/80 via-[#0e0e10]/65 to-[#0e0e10]" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-8">
            <p className="hero-reveal font-mono-tech mb-6 flex items-center gap-3 text-xs tracking-[0.2em] text-[#38bdf8] uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-[#ffb703]" />
              Dwaraka Nagar · Guwahati · 90 Silarai Path
            </p>
            <h1 className="hero-reveal font-display text-[clamp(3.2rem,9vw,7.2rem)] leading-[0.86] font-black tracking-[-0.04em] text-[#ffb703] uppercase">
              BUILT FOR <span className="text-[#38bdf8]">IRON.</span>
              <br />
              FORGED IN GUWAHATI.
            </h1>
            <p className="hero-reveal mt-8 max-w-xl text-base leading-relaxed text-[#38bdf8] md:text-lg">
              KK Fitness Gym is a high-discipline training ground built for strength, hypertrophy,
              and real physical transformation—backed by heavy-duty equipment and hands-on floor coaching.
            </p>
            <div className="hero-reveal mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="font-mono-tech inline-flex items-center justify-center bg-[#ffb703] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#0e0e10] uppercase transition hover:bg-[#f59e0b]"
              >
                Book a Free Trial
              </Link>
              <Link
                href="/programs"
                className="font-mono-tech inline-flex items-center justify-center border border-[#38bdf8]/60 px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#38bdf8] uppercase transition hover:border-[#38bdf8]"
              >
                Explore Training
              </Link>
            </div>
          </div>

          <div className="hero-reveal md:col-span-4">
            <div className="border border-white/15 bg-[#17171b] p-7">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.jpg"
                  alt="KK Fitness Gym Official Logo"
                  className="h-20 w-20 rounded-md border-2 border-[#ff4b2b] object-cover"
                />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#ff4b2b] uppercase">
                    Official Mark
                  </p>
                  <p className="font-display text-2xl font-extrabold tracking-tight text-[#f4f3ef]">
                    KK FITNESS
                  </p>
                  <p className="font-mono-tech text-xs text-[#9e9e98]">@kkfitnessfit.ghy</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9e9e98] uppercase">
                    Hours
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-[#f4f3ef]">06:00 – 22:00</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9e9e98] uppercase">
                    Days
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-[#f4f3ef]">MON – SAT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B — BRAND PHILOSOPHY (ARCHITECTURAL LIGHT) */}
      <section className="bg-[#f4f3ef] py-20 text-[#0e0e10] md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="scroll-reveal grid gap-10 border-b border-black/15 pb-14 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#c9341a] uppercase">
                01 / Philosophy
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.94] font-black tracking-[-0.03em] uppercase">
                NO SHORTCUTS. JUST CONSISTENCY, HEAVY IRON, AND MEASURABLE PROGRESS.
              </h2>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm leading-relaxed text-[#585852]">
                Every square foot of our Dwaraka Nagar floor is laid out for serious training—whether
                you are stepping into a gym for the first time or chasing a new personal record.
              </p>
            </div>
          </div>

          {/* SECTION C — TRAINING EXPERIENCES */}
          <div className="scroll-reveal mt-14 grid border border-black/15 bg-black/15 gap-px md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div key={d.num} className="flex flex-col justify-between bg-[#f4f3ef] p-8 md:p-10">
                <p className="font-mono-tech text-xs tracking-[0.16em] text-[#c9341a] uppercase">
                  {d.num} — {d.tag}
                </p>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight uppercase">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#585852]">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D — MEMBERSHIP PLANS */}
      <section className="border-t border-white/10 bg-[#0e0e10] py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="scroll-reveal mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <p className="font-mono-tech mb-3 text-xs tracking-[0.18em] text-[#ff4b2b] uppercase">
                02 / Membership
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase">
                TRANSPARENT PLANS
              </h2>
            </div>
            <Link
              href="/membership"
              className="font-mono-tech text-xs tracking-[0.14em] text-[#9e9e98] uppercase underline underline-offset-4 hover:text-white"
            >
              Compare all plans →
            </Link>
          </div>

          <div className="scroll-reveal grid gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between border p-8 ${
                  plan.featured
                    ? "border-[#ff4b2b] bg-[#17171b]"
                    : "border-white/10 bg-[#141418]"
                }`}
              >
                <div>
                  <p className="font-mono-tech text-xs tracking-[0.16em] text-[#ff4b2b] uppercase">
                    {plan.name}
                  </p>
                  <p className="font-display mt-4 text-5xl font-black tracking-tight text-[#f4f3ef]">
                    {plan.price}{" "}
                    <span className="font-mono-tech text-xs font-normal text-[#9e9e98]">
                      {plan.period}
                    </span>
                  </p>
                  <ul className="mt-8 space-y-3 text-sm text-[#9e9e98]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="text-[#ff4b2b]">→</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className={`font-mono-tech mt-8 inline-flex w-full items-center justify-center py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    plan.featured
                      ? "bg-[#ff4b2b] text-white hover:bg-[#e03e20]"
                      : "border border-white/20 text-[#f4f3ef] hover:border-white"
                  }`}
                >
                  Select Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E — FINAL CALL TO ACTION */}
      <section className="bg-[#f4f3ef] py-20 text-[#0e0e10] md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-end md:px-10">
          <div className="scroll-reveal">
            <p className="font-mono-tech mb-3 text-xs tracking-[0.18em] text-[#c9341a] uppercase">
              03 / Start Today
            </p>
            <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] font-black tracking-[-0.03em] uppercase">
              YOUR NEXT REP
              <br />
              STARTS HERE.
            </h2>
          </div>
          <div className="scroll-reveal flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="font-mono-tech inline-flex items-center justify-center bg-[#0e0e10] px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#f4f3ef] uppercase transition hover:bg-[#292929]"
            >
              Book Free Trial
            </Link>
            <a
              href="https://www.instagram.com/kkfitnessfit.ghy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center justify-center border border-black/25 px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#0e0e10] uppercase transition hover:border-black"
            >
              Instagram DM
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
