import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const EVENTS = [
  "He tried out and reviewed products.",
  "He commented on other posts.",
  "He got 10,000 followers.",
  "He posted videos every day.",
  "He set up his own YouTube channel.",
];

// Correct position (1 = first) for each event by index
const CORRECT: Record<number, number> = {
  0: 4, // reviewed products → 4th
  1: 2, // commented on posts → 2nd
  2: 5, // got 10,000 followers → 5th
  3: 3, // posted every day → 3rd
  4: 1, // set up channel → 1st
};

export const EventOrder = () => {
  const [positions, setPositions] = useState<Record<number, number | null>>(
    Object.fromEntries(EVENTS.map((_, i) => [i, null]))
  );
  const [checked, setChecked] = useState(false);

  const usedNums = Object.values(positions).filter((v) => v !== null) as number[];
  const allSet   = EVENTS.every((_, i) => positions[i] !== null);
  const score    = checked
    ? Object.entries(CORRECT).filter(([k, v]) => positions[Number(k)] === v).length
    : 0;

  const pick = (eventIdx: number, n: number) => {
    if (checked) return;
    setPositions((prev) => ({ ...prev, [eventIdx]: prev[eventIdx] === n ? null : n }));
  };

  return (
    <div className="space-y-3">
      <p className="font-sans text-xs text-olive/60">
        Tap a number (1 = first) for each event, then check your order.
      </p>

      {EVENTS.map((event, idx) => {
        const chosen  = positions[idx];
        const correct = CORRECT[idx];
        const isRight = checked && chosen === correct;
        const isWrong = checked && chosen !== null && chosen !== correct;

        return (
          <div
            key={idx}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 border transition-all ${
              isRight ? "bg-olive/8 border-olive/30"
              : isWrong ? "bg-red-50 border-red-200"
              : "bg-cream border-sage"
            }`}
          >
            {/* Number buttons */}
            <div className="flex gap-1.5 flex-shrink-0">
              {[1, 2, 3, 4, 5].map((n) => {
                const takenByOther = usedNums.includes(n) && positions[idx] !== n;
                return (
                  <button
                    key={n}
                    disabled={checked || takenByOther}
                    onClick={() => pick(idx, n)}
                    className={`w-7 h-7 rounded-full font-sans text-xs font-bold transition-all ${
                      chosen === n
                        ? "bg-terracotta text-cream shadow-sm"
                        : takenByOther
                        ? "bg-sage/30 text-olive/20 cursor-not-allowed"
                        : "bg-sage text-olive hover:bg-terracotta/20"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>

            <span className="flex-1 font-sans text-sm text-chocolate leading-snug">{event}</span>

            {checked && isRight && <CheckCircle2 className="w-4 h-4 text-olive flex-shrink-0" />}
            {checked && isWrong && (
              <>
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="font-sans text-xs font-semibold text-olive flex-shrink-0">→ {correct}</span>
              </>
            )}
          </div>
        );
      })}

      <div className="flex items-center gap-4 flex-wrap pt-1">
        {!checked ? (
          <button
            onClick={() => setChecked(true)}
            disabled={!allSet}
            className="px-6 py-2.5 rounded-full bg-olive text-cream font-sans font-semibold text-sm hover:bg-olive/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Check my order
          </button>
        ) : (
          <>
            <p className="font-sans text-sm font-semibold text-olive">{score} / {EVENTS.length} correct</p>
            <button
              onClick={() => { setPositions(Object.fromEntries(EVENTS.map((_, i) => [i, null]))); setChecked(false); }}
              className="px-5 py-2 rounded-full bg-sage text-olive font-sans text-sm font-semibold hover:bg-sage-2 transition-colors"
            >
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  );
};
