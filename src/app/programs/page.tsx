import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Training Programs",
  description: "Strength, hypertrophy, fat loss, and personal training at KK Fitness Gym, Guwahati.",
};

const PROGRAMS = [
  {
    code: "01",
    name: "Strength & Hypertrophy",
    detail: "Compound barbell lifts, progressive overload splits, and targeted muscle development.",
  },
  {
    code: "02",
    name: "Fat Loss & Conditioning",
    detail: "High-intensity intervals, metabolic circuits, and structured cardio programming.",
  },
  {
    code: "03",
    name: "Personal Transformation",
    detail: "1-on-1 coaching, form correction, and sustainable nutrition guidance.",
  },
  {
    code: "04",
    name: "Functional & Mobility",
    detail: "Core stability, athletic movement patterns, and injury-prevention warmups.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="bg-[#f4f3ef] py-20 text-[#0e0e10] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#c9341a] uppercase">
          Training Programs
        </p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
          BUILT AROUND YOUR GOALS.
        </h1>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <div key={p.code} className="border border-black/15 bg-white p-8">
              <p className="font-mono-tech text-xs text-[#c9341a]">PROGRAM {p.code}</p>
              <h2 className="font-display mt-3 text-2xl font-extrabold uppercase">{p.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#585852]">{p.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link
            href="/contact"
            className="font-mono-tech inline-flex bg-[#0e0e10] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#f4f3ef] uppercase"
          >
            Start Your Program
          </Link>
        </div>
      </div>
    </div>
  );
}
