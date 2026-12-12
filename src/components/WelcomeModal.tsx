import { useState } from 'react';
import { Flame, ShieldCheck, Heart, GraduationCap, Sparkles, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const RULES = [
  {
    icon: GraduationCap,
    title: 'Educational Purpose Only',
    body: 'CalmCandles is a brain-exercise, emotional wellness, and business-learning platform. It is not a SEBI-registered investment advisor, broker, or financial tip service.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Real Money',
    body: 'All points, charts, and trades inside the simulator are 100% virtual and fictional. No real money is deposited, risked, or earned.',
  },
  {
    icon: Heart,
    title: 'How to Use Responsibly',
    list: [
      'Use the Psychology Stories tab to learn how others manage fear and stay calm during setbacks - never copy someone else\u2019s financial decisions.',
      'Use the Business Breakdowns tab to study how companies and industries operate, not as buy/sell stock recommendations.',
      'Use the Learning Hub and Brain-Exercise Simulator to practice patience, spot your own emotional habits, and double-check your thinking before ever making real-world plans.',
    ],
  },
  {
    icon: Sparkles,
    title: 'Youth & Family Friendly',
    body: 'Built for both students and adults to practice calm decision-making safely. Always consult a certified financial professional or trusted guardian before making real-world money decisions.',
  },
];

export function WelcomeModal({ forceOpen, onClose }: { forceOpen: boolean; onClose: () => void }) {
  const [acknowledged, setAcknowledged] = useLocalStorage('cc_ack_v1', false);
  const [open, setOpen] = useState(!acknowledged);
  const [dismissedGuide, setDismissedGuide] = useState(false);

  const visible = forceOpen ? !dismissedGuide && open : open;
  const close = () => {
    if (forceOpen) setDismissedGuide(true);
    else setOpen(false);
  };

  return (
    <div className={`fixed inset-0 z-[60] flex items-center justify-center p-4 ${visible ? '' : 'hidden'}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div className="relative card w-full max-w-lg max-h-[88vh] overflow-y-auto animate-scale-in shadow-2xl shadow-black/60">
        <div className="sticky top-0 bg-forest-850/95 backdrop-blur border-b border-forest-700 px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emeraldx/15 border border-emeraldx/30 flex items-center justify-center shrink-0">
              <Flame className="text-emeraldx" size={22} />
            </div>
            <div>
              <h2 id="welcome-title" className="text-lg font-bold leading-tight">Welcome &amp; Safe Usage Guide</h2>
              <p className="text-xs text-offwhite/50 mt-0.5">Please read before you begin - it only takes a minute.</p>
            </div>
          </div>
          {forceOpen && (
            <button onClick={close} aria-label="Close" className="absolute top-4 right-4 p-2 rounded-lg text-offwhite/50 hover:text-offwhite hover:bg-forest-800 transition-colors">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="px-6 py-5 space-y-4">
          {RULES.map((r, i) => (
            <div key={r.title} className="bg-forest-900/70 border border-forest-700/70 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <r.icon size={16} className="text-emeraldx shrink-0" />
                <h3 className="text-sm font-semibold text-offwhite">
                  <span className="text-emeraldx mr-1">{i + 1}.</span>
                  {r.title}
                </h3>
              </div>
              {r.body && <p className="text-[13px] text-offwhite/70 leading-relaxed">{r.body}</p>}
              {r.list && (
                <ul className="space-y-1.5 mt-1">
                  {r.list.map((li) => (
                    <li key={li.slice(0, 24)} className="text-[13px] text-offwhite/70 leading-relaxed flex gap-2">
                      <span className="text-emeraldx mt-0.5 shrink-0">•</span>
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <p className="text-[11px] text-offwhite/40 text-center leading-relaxed px-2">
            This notice stays available anytime via the "Usage &amp; Disclaimer" button in the footer.
          </p>
        </div>

        {!forceOpen && (
          <div className="sticky bottom-0 bg-forest-850/95 backdrop-blur border-t border-forest-700 px-6 py-4">
            <button
              className="btn-primary w-full flex items-center justify-center gap-2"
              onClick={() => {
                setAcknowledged(true);
                setOpen(false);
              }}
            >
              <ShieldCheck size={17} />
              I Understand &amp; Enter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
