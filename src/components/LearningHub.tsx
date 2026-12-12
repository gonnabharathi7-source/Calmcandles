import { CheckCircle2, XCircle } from 'lucide-react';
import { MISTAKES, QUIZ_BANK } from '../data/seed';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CandleSvg } from './CandleSvg';
import { CANDLE_PATTERNS } from '../data/seed';
import type { ReactNode } from 'react';

function PatternCard({ children, name, hint, emotion }: { children: ReactNode; name: string; hint: string; emotion: string }) {
  return (
    <div className="card p-4 space-y-3 animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold">{name}</h3>
          <span className="text-[11px] font-medium text-emeraldx bg-emeraldx/10 border border-emeraldx/25 rounded-full px-2 py-0.5 inline-block mt-1">
            {hint}
          </span>
        </div>
        <div className="bg-forest-900 rounded-xl px-2 py-1.5 border border-forest-700">{children}</div>
      </div>
      <p className="text-[13px] text-offwhite/70 leading-relaxed">{emotion}</p>
    </div>
  );
}

export function LearningHub() {
  const [answers, setAnswers] = useLocalStorage<Record<number, number>>('cc_quiz_v1', {});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_BANK.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-bold">Mistake-Correction &amp; Learning Hub</h2>
        <p className="text-xs text-offwhite/50 mt-1 leading-relaxed">
          Fix the emotional and chart-reading errors almost every beginner makes.
        </p>
      </div>

      <section className="space-y-3" aria-label="Candlestick pattern guide">
        <h3 className="text-sm font-semibold text-offwhite/80 uppercase tracking-wide">Candlestick Pattern Visual Guide</h3>
        {CANDLE_PATTERNS.map((p) => (
          <PatternCard key={p.name} name={p.name} hint={p.hint} emotion={p.emotion}>
            <CandleSvg candles={p.candles.map((c) => ({ ...c }))} />
          </PatternCard>
        ))}
      </section>

      <section className="space-y-3" aria-label="Common mistakes">
        <h3 className="text-sm font-semibold text-offwhite/80 uppercase tracking-wide">Common Mistakes &amp; Calm Corrections</h3>
        {MISTAKES.map((m) => (
          <div key={m.title} className="card p-4 space-y-2.5 animate-fade-up">
            <h4 className="text-sm font-semibold">{m.title}</h4>
            <div className="flex gap-2.5">
              <XCircle size={16} className="text-coral shrink-0 mt-0.5" />
              <p className="text-[13px] text-offwhite/65 leading-relaxed">{m.wrong}</p>
            </div>
            <div className="flex gap-2.5">
              <CheckCircle2 size={16} className="text-emeraldx shrink-0 mt-0.5" />
              <p className="text-[13px] text-offwhite/75 leading-relaxed">{m.right}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-3" aria-label="Quiz">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-offwhite/80 uppercase tracking-wide">Quick Quiz</h3>
          <span className="text-xs text-emeraldx font-medium">
            {correctCount}/{QUIZ_BANK.length} correct
          </span>
        </div>
        {QUIZ_BANK.map((q, qi) => {
          const picked = answers[qi];
          const answered = picked !== undefined;
          return (
            <div key={q.q.slice(0, 20)} className="card p-4 space-y-3 animate-fade-up">
              <p className="text-sm font-medium leading-snug">
                {qi + 1}. {q.q}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isPicked = picked === oi;
                  const isCorrect = q.answer === oi;
                  let cls = 'border-forest-600 hover:border-emeraldx/50 hover:bg-forest-800 text-offwhite/75';
                  if (answered && isCorrect) cls = 'border-emeraldx/60 bg-emeraldx/10 text-emeraldx';
                  else if (answered && isPicked) cls = 'border-coral/60 bg-coral/10 text-coral';
                  else if (answered) cls = 'border-forest-700 text-offwhite/40';
                  return (
                    <button
                      key={oi}
                      disabled={answered}
                      onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                      className={`w-full text-left text-[13px] leading-relaxed rounded-lg border px-3 py-2.5 transition-all duration-200 ${cls} ${answered ? 'cursor-default' : 'active:scale-[0.99]'}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <p className="text-[12px] text-offwhite/60 leading-relaxed bg-forest-900/70 rounded-lg px-3 py-2.5 animate-fade-up">
                  {picked === q.answer ? 'Correct. ' : 'Not quite. '}
                  {q.why}
                </p>
              )}
            </div>
          );
        })}
        {answeredCount === QUIZ_BANK.length && (
          <div className="card p-4 text-center bg-emeraldx/8 border-emeraldx/30 animate-fade-up">
            <p className="text-sm text-emeraldx font-semibold">
              Quiz complete - {correctCount}/{QUIZ_BANK.length} correct. Progress saved on this device.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
