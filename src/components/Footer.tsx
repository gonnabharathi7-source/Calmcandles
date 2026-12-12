import { useState } from 'react';
import { Leaf, ShieldCheck, HeartHandshake } from 'lucide-react';
import { WelcomeModal } from './WelcomeModal';

export function Footer({ onOpenGuide }: { onOpenGuide: () => void }) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <footer className="border-t border-forest-700/70 bg-forest-900/50">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setGuideOpen(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-emeraldx border border-emeraldx/30 bg-emeraldx/10 rounded-full px-3 py-1.5 hover:bg-emeraldx/20 transition-colors"
          >
            <ShieldCheck size={13} />
            Usage &amp; Disclaimer
          </button>
          <span className="flex items-center gap-1.5 text-xs text-offwhite/60 border border-forest-600 rounded-full px-3 py-1.5">
            <Leaf size={13} className="text-emeraldx" />
            Eco-Mode Active: Low Data &amp; Battery Saver
          </span>
        </div>
        <p className="text-[11px] text-offwhite/40 leading-relaxed flex gap-1.5">
          <HeartHandshake size={13} className="shrink-0 mt-0.5 text-offwhite/40" />
          CalmCandles is a 100% educational, zero-real-money platform. All points and trades are virtual. Nothing here is financial advice - always consult a certified professional or trusted guardian before real-world money decisions.
        </p>
        <p className="text-[11px] text-offwhite/30">
          © {new Date().getFullYear()} CalmCandles · Created &amp; owned by <span className="text-offwhite/60 font-medium">Gnanakeerthana</span> · Built for calm minds
        </p>
      </div>
      {guideOpen && <WelcomeModal forceOpen onClose={() => setGuideOpen(false)} />}
    </footer>
  );
}
