"use client";

import { useState } from "react";
import Results from "./Results";

type PersonalityKey =
  | "boldAdventurer"
  | "socialButterfly"
  | "healthNut"
  | "artisanSnob"
  | "practicalPragmatist";

export const personalities: Record<
  PersonalityKey,
  { name: string; coffee: string; tagline: string; image: string }
> = {
  boldAdventurer: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/espresso.jpg",
  },
  socialButterfly: {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    image: "/cappuccino.jpg",
  },
  healthNut: {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    image: "/oat-americano.jpg",
  },
  artisanSnob: {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "/pour-over.jpg",
  },
  practicalPragmatist: {
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    image: "/drip-coffee.jpg",
  },
};

const questions = [
  {
    text: "Your ideal Saturday morning looks like...",
    answers: [
      { icon: "🏋️", text: "An early workout or intense run", personality: "boldAdventurer" as PersonalityKey },
      { icon: "🤝", text: "Brunch plans with a big group of friends", personality: "socialButterfly" as PersonalityKey },
      { icon: "🥗", text: "Meal prep, a yoga class, and a walk outside", personality: "healthNut" as PersonalityKey },
      { icon: "☕", text: "A slow pour-over and a browse through the farmers market", personality: "artisanSnob" as PersonalityKey },
      { icon: "📋", text: "Knocking out your to-do list so the rest of the day is free", personality: "practicalPragmatist" as PersonalityKey },
    ],
  },
  {
    text: "How do you pick a restaurant when going out?",
    answers: [
      { icon: "🌶️", text: "Somewhere new and adventurous - the spicier the better", personality: "boldAdventurer" as PersonalityKey },
      { icon: "👥", text: "Wherever works for the whole group", personality: "socialButterfly" as PersonalityKey },
      { icon: "🥦", text: "Somewhere with solid healthy options", personality: "healthNut" as PersonalityKey },
      { icon: "⭐", text: "That hidden gem with a 4.9 rating and a 3-month wait", personality: "artisanSnob" as PersonalityKey },
      { icon: "🗺️", text: "Yelp top 10, close by, done", personality: "practicalPragmatist" as PersonalityKey },
    ],
  },
  {
    text: "When you travel, you tend to...",
    answers: [
      { icon: "🪂", text: "Pack your days with activities and push your limits", personality: "boldAdventurer" as PersonalityKey },
      { icon: "🎉", text: "Travel with a crew and stay somewhere social", personality: "socialButterfly" as PersonalityKey },
      { icon: "🚴", text: "Research the best trails, markets, and local spots", personality: "healthNut" as PersonalityKey },
      { icon: "🏛️", text: "Go deep on one place - culture, history, craft", personality: "artisanSnob" as PersonalityKey },
      { icon: "✈️", text: "Book the direct flight and a well-reviewed hotel, sorted", personality: "practicalPragmatist" as PersonalityKey },
    ],
  },
  {
    text: "Your ideal work setup is...",
    answers: [
      { icon: "🎧", text: "Headphones in, high stakes deadline, full focus", personality: "boldAdventurer" as PersonalityKey },
      { icon: "💬", text: "Open office or cafe - energy from people around you", personality: "socialButterfly" as PersonalityKey },
      { icon: "🌿", text: "Natural light, a standing desk, water bottle nearby", personality: "healthNut" as PersonalityKey },
      { icon: "🖥️", text: "A perfectly arranged desk with exactly the right tools", personality: "artisanSnob" as PersonalityKey },
      { icon: "📬", text: "Clear inbox, clean desk, getting things done", personality: "practicalPragmatist" as PersonalityKey },
    ],
  },
  {
    text: "On a Friday night you're most likely...",
    answers: [
      { icon: "🥊", text: "At a late spin class or trying a new sport", personality: "boldAdventurer" as PersonalityKey },
      { icon: "🍻", text: "Out with friends, staying out later than planned", personality: "socialButterfly" as PersonalityKey },
      { icon: "🛁", text: "Early dinner, bath, bed by 10 - recovery matters", personality: "healthNut" as PersonalityKey },
      { icon: "🎵", text: "At a small gig, gallery opening, or craft cocktail bar", personality: "artisanSnob" as PersonalityKey },
      { icon: "📺", text: "Catching up on something good, decompressing", personality: "practicalPragmatist" as PersonalityKey },
    ],
  },
  {
    text: "Your relationship with your phone is...",
    answers: [
      { icon: "📈", text: "It's a tool - fitness tracking, travel booking, done", personality: "boldAdventurer" as PersonalityKey },
      { icon: "💬", text: "Constantly texting - you're the one who organizes everything", personality: "socialButterfly" as PersonalityKey },
      { icon: "🌱", text: "Screen time limits on, wellness apps, mindful", personality: "healthNut" as PersonalityKey },
      { icon: "📷", text: "Curated feed, niche follows, quality over quantity", personality: "artisanSnob" as PersonalityKey },
      { icon: "✅", text: "Notifications off, apps organized, functional", personality: "practicalPragmatist" as PersonalityKey },
    ],
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<PersonalityKey, number>>({
    boldAdventurer: 0,
    socialButterfly: 0,
    healthNut: 0,
    artisanSnob: 0,
    practicalPragmatist: 0,
  });
  const [quizComplete, setQuizComplete] = useState(false);

  function handleAnswer(personality: PersonalityKey) {
    const updated = { ...answers, [personality]: answers[personality] + 1 };
    setAnswers(updated);
    if (currentQuestion + 1 >= questions.length) {
      setQuizComplete(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function handleRetake() {
    setCurrentQuestion(0);
    setAnswers({
      boldAdventurer: 0,
      socialButterfly: 0,
      healthNut: 0,
      artisanSnob: 0,
      practicalPragmatist: 0,
    });
    setQuizComplete(false);
  }

  if (quizComplete) {
    return <Results scores={answers} onRetake={handleRetake} />;
  }

  const question = questions[currentQuestion];
  const progressPercent = Math.round((currentQuestion / questions.length) * 100);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: "var(--bg-warm)" }}>
      <div
        className="w-full max-w-2xl rounded-2xl shadow-md p-8"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border-warm)" }}
      >
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full" style={{ background: "var(--border-warm)" }}>
            <div
              className="h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%`, background: "var(--accent)" }}
            />
          </div>
        </div>

        {/* Question */}
        <h2
          className="text-2xl font-bold mb-8 leading-snug"
          style={{ color: "var(--text-dark)", fontFamily: "var(--font-heading)" }}
        >
          {question.text}
        </h2>

        {/* Answers */}
        <div className="flex flex-col gap-3">
          {question.answers.map((answer) => (
            <button
              key={answer.personality}
              onClick={() => handleAnswer(answer.personality)}
              className="group flex items-center gap-4 w-full text-left rounded-xl px-5 py-4 transition-all duration-200 cursor-pointer"
              style={{
                background: "var(--bg-warm)",
                border: "1px solid var(--border-warm)",
                color: "var(--text-dark)",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateX(6px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 8px rgba(200,133,58,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-warm)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateX(0)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              <span className="text-2xl">{answer.icon}</span>
              <span className="text-base">{answer.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
