"use client";

import Image from "next/image";
import { personalities } from "./Quiz";

type PersonalityKey =
  | "boldAdventurer"
  | "socialButterfly"
  | "healthNut"
  | "artisanSnob"
  | "practicalPragmatist";

interface ResultsProps {
  scores: Record<PersonalityKey, number>;
  onRetake: () => void;
}

export default function Results({ scores, onRetake }: ResultsProps) {
  const totalQuestions = 6;

  const sorted = (Object.keys(scores) as PersonalityKey[])
    .map((key) => ({
      key,
      score: scores[key],
      percentage: Math.round((scores[key] / totalQuestions) * 100),
      ...personalities[key],
    }))
    .sort((a, b) => b.score - a.score);

  const top = sorted[0];
  const rest = sorted.slice(1);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: "var(--bg-warm)" }}>
      <div className="w-full max-w-2xl">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-bold mb-2"
            style={{ color: "var(--text-dark)", fontFamily: "var(--font-heading)" }}
          >
            Your Brew Personality
          </h1>
          <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
            Here's your full breakdown
          </p>
        </div>

        {/* Top result */}
        <div
          className="rounded-2xl overflow-hidden shadow-lg mb-6"
          style={{ border: "2px solid var(--accent)", background: "var(--bg-card)" }}
        >
          <div className="relative h-56 w-full">
            <Image
              src={top.image}
              alt={top.coffee}
              fill
              className="object-cover"
              priority
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(61,43,26,0.7) 0%, transparent 60%)" }}
            />
            <div className="absolute bottom-0 left-0 p-6">
              <span
                className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-2 inline-block"
                style={{ background: "var(--accent)", color: "#fffcf5", fontFamily: "var(--font-body)" }}
              >
                {top.percentage}% match
              </span>
              <h2
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {top.name}
              </h2>
            </div>
          </div>
          <div className="px-6 py-5">
            <p
              className="text-lg font-semibold mb-1"
              style={{ color: "var(--accent)", fontFamily: "var(--font-heading)" }}
            >
              {top.coffee}
            </p>
            <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
              "{top.tagline}"
            </p>
          </div>
        </div>

        {/* Remaining results */}
        <div className="flex flex-col gap-3 mb-8">
          {rest.map((p) => (
            <div
              key={p.key}
              className="flex items-center gap-4 rounded-xl px-5 py-4"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-warm)" }}
            >
              <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                <Image src={p.image} alt={p.coffee} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="font-semibold text-sm"
                    style={{ color: "var(--text-dark)", fontFamily: "var(--font-body)" }}
                  >
                    {p.name}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                  >
                    {p.percentage}%
                  </span>
                </div>
                <div
                  className="w-full h-1.5 rounded-full mb-1"
                  style={{ background: "var(--border-warm)" }}
                >
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${p.percentage}%`, background: "var(--accent-light)" }}
                  />
                </div>
                <span
                  className="text-xs"
                  style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}
                >
                  {p.coffee}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Retake button */}
        <div className="text-center">
          <button
            onClick={onRetake}
            className="px-8 py-3 rounded-full font-semibold transition-all duration-200 cursor-pointer"
            style={{
              background: "var(--accent)",
              color: "#fffcf5",
              fontFamily: "var(--font-body)",
              border: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "var(--accent-light)";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "var(--accent)";
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
            }}
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
