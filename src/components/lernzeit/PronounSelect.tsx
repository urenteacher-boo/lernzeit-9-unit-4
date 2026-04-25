import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

interface Sentence {
  before: string;
  after: string;
  options: string[];
  answer: string;
}

const SENTENCES: Sentence[] = [
  {
    before: "Jerome set up his YouTube channel all by",
    after: "when he was still at school.",
    options: ["himself", "themselves", "yourself"],
    answer: "himself",
  },
  {
    before: "",
    after: "who watches his vlogs learns something about online safety.",
    options: ["Everyone", "Anyone", "Someone"],
    answer: "Everyone",
  },
  {
    before: "His followers helped",
    after: "discover new games by sharing tips in the comments.",
    options: ["each other", "themselves", "himself"],
    answer: "each other",
  },
  {
    before: "There was",
    after: "stopping him from posting a new video every single day.",
    options: ["nothing", "something", "anything"],
    answer: "nothing",
  },
  {
    before: "Always ask",
    after: "before you post: "Would I be happy for everyone to see this?"",
    options: ["yourself", "himself", "themselves"],
    answer: "yourself",
  },
  {
    before: "The companies",
    after: "contacted Jerome once he had reached 10,000 subscribers.",
    options: ["themselves", "himself", "yourself"],
    answer: "themselves",
  },
];

export const PronounSelect = () => {
  const [picks, setPicks]     = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const allPicked = SENTENCES.every((_, i) => picks[i]);
  const score = checked
    ? SENTENCES.filter((s, i) => picks[i] === s.answer).length
    : 0;

  return (
    <div className="space-y-4">
      {SENTENCES.map((s, i) => {
        const picked  = picks[i];
        const isRight = checked && picked === s.answer;
        const isWrong = checked && picked && picked !== s.answer;

        return (
          <div
            key={i}
            className={`rounded-xl border px-4 py-3.5 transition-all ${
              isRight ? "bg-olive/8 border-olive/30"
              : isWrong ? "bg-red-50 border-red-200"
              : "bg-cream border-sage"
            }`}
          >
            <p className="font-sans text-sm text-chocolate leading-relaxed mb-3">
              <span className="font-bold text-olive/50 mr-2 text-xs">{i + 1}.</span>
              {s.before && <>{s.before} </>}
              <span className="inline-flex items-center gap-1">
                {s.options.map((opt) => {
                  const isSelected = picked === opt;
                  const showCorrect = checked && opt === s.answer;
                  const showWrong   = checked && isSelected && opt !== s.answer;
                  return (
                    <button
                      key={opt}
                      disabled={checked}
                      onClick={() => setPicks((p) => ({ ...p, [i]: opt }))}
                      className={`px-2.5 py-0.5 rounded-lg font-sans text-sm font-semibold transition-all border ${
                        showCorrect ? "bg-olive text-cream border-olive"
                        : showWrong  ? "bg-red-100 text-red-600 border-red-300"
                        : isSelected ? "bg-terracotta text-cream border-terracotta"
                        : "bg-sage/60 text-chocolate border-sage hover:bg-terracotta/15"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </span>
              {s.after && <> {s.after}</>}
            </p>

            {checked && (
              <div className="flex items-center gap-1.5">
                {isRight
                  ? <><CheckCircle2 className="w-3.5 h-3.5 text-olive" /><span className="font-sans text-xs text-olive font-semibold">Correct</span></>
                  : <><XCircle className="w-3.5 h-3.5 text-red-400" /><span className="font-sans text-xs text-red-500">The answer is <strong>{s.answer}</strong></span></>
                }
              </div>
            )}
          </div>
        );
      })}

      <div className="flex items-center gap-4 flex-wrap pt-1">
        {!checked ? (
          <button
            onClick={() => setChecked(true)}
            disabled={!allPicked}
            className="px-6 py-2.5 rounded-full bg-olive text-cream font-sans font-semibold text-sm hover:bg-olive/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Check answers
          </button>
        ) : (
          <>
            <p className="font-sans text-sm font-semibold text-olive">{score} / {SENTENCES.length} correct</p>
            <button
              onClick={() => { setPicks({}); setChecked(false); }}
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
