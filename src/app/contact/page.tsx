"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Strength & Muscle");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, goal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setName("");
      setPhone("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or DM @kkfitnessfit.ghy.");
    }
  }

  return (
    <div className="bg-[#0e0e10] py-20 text-[#f4f3ef] md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#ff4b2b] uppercase">
            Book a Free Trial
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
            STEP ONTO THE FLOOR.
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-[#9e9e98]">
            90, Silarai Path, Dwaraka Nagar, Bormotoria, Guwahati, Assam – 781022
            <br />
            Monday – Saturday: 6:00 AM – 10:00 PM
          </p>
          <div className="mt-8">
            <a
              href="https://www.instagram.com/kkfitnessfit.ghy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex border border-white/20 px-6 py-3.5 text-xs tracking-[0.14em] text-[#f4f3ef] uppercase hover:border-white"
            >
              DM @kkfitnessfit.ghy on Instagram
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-white/15 bg-[#17171b] p-8 md:col-span-6"
        >
          <div className="space-y-5">
            <div>
              <label className="font-mono-tech mb-2 block text-xs text-[#9e9e98] uppercase">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-white/15 bg-[#0e0e10] px-4 py-3 text-sm text-white outline-none focus:border-[#ff4b2b]"
              />
            </div>
            <div>
              <label className="font-mono-tech mb-2 block text-xs text-[#9e9e98] uppercase">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full border border-white/15 bg-[#0e0e10] px-4 py-3 text-sm text-white outline-none focus:border-[#ff4b2b]"
              />
            </div>
            <div>
              <label className="font-mono-tech mb-2 block text-xs text-[#9e9e98] uppercase">
                Primary Goal
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full border border-white/15 bg-[#0e0e10] px-4 py-3 text-sm text-white outline-none focus:border-[#ff4b2b]"
              >
                <option>Strength & Muscle</option>
                <option>Fat Loss & Conditioning</option>
                <option>Personal Training</option>
                <option>General Fitness</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="font-mono-tech w-full bg-[#ff4b2b] py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#e03e20] disabled:opacity-50"
            >
              {status === "loading" ? "Submitting..." : "Request Trial Session"}
            </button>
            {message && (
              <p
                className={`text-sm ${
                  status === "success" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
