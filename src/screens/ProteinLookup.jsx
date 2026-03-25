// src/screens/ProteinLookup.jsx
import React from "react";

const TIPS = [
  "Start your day with 12–16 oz of water.",
  "Drink steadily through the day instead of chugging all at once.",
  "Add electrolytes if you sweat a lot or train hard.",
  "Thirst usually means you’re already behind.",
  "Light-colored urine is a simple hydration signal.",
];

export default function ProteinLookup() {
  return (
    <div className="min-h-screen bg-[#f6f9fc] text-slate-900">
      <div className="max-w-2xl mx-auto px-4 pt-8 pb-16">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-extrabold tracking-tight">Hydration Tips</h1>
          <a href="#" className="text-sm text-blue-600 hover:underline">← Back</a>
        </div>

        <p className="text-slate-600 mb-4">
          Quick tips to help you stay on top of your hydration.
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <ul className="divide-y divide-slate-100 text-sm">
            {TIPS.map((tip, i) => (
              <li key={i} className="p-4">
                {tip}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-slate-500 mt-3">
          Tip: Start early and sip consistently so you are not trying to catch up at night.
        </p>
      </div>
    </div>
  );
}