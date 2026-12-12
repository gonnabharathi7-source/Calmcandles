import { BookOpen, Briefcase, GraduationCap, CandlestickChart } from 'lucide-react';
import type { TabId } from '../types';

const TABS: { id: TabId; label: string; icon: typeof BookOpen }[] = [
  { id: 'stories', label: 'Stories', icon: BookOpen },
  { id: 'business', label: 'Business', icon: Briefcase },
  { id: 'learn', label: 'Learn', icon: GraduationCap },
  { id: 'sim', label: 'Simulator', icon: CandlestickChart },
];

export function Nav({ tab, setTab }: { tab: TabId; setTab: (t: TabId) => void }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-forest-950/95 backdrop-blur border-t border-forest-700" aria-label="Main navigation">
      <div className="max-w-2xl mx-auto px-4 py-2 grid grid-cols-4 gap-1">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-current={active ? 'page' : undefined}
              className={`tab-btn ${active ? 'bg-emeraldx/12 text-emeraldx' : 'text-offwhite/45 hover:text-offwhite/80 hover:bg-forest-850'}`}
            >
              <Icon size={19} strokeWidth={active ? 2.2 : 1.8} />
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
