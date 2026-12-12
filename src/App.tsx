import { useState } from 'react';
import { WelcomeModal } from './components/WelcomeModal';
import { Nav } from './components/Nav';
import { StoriesTab } from './components/StoriesTab';
import { BusinessTab } from './components/BusinessTab';
import { LearningHub } from './components/LearningHub';
import { SimulatorTab } from './components/SimulatorTab';
import { Footer } from './components/Footer';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { TabId } from './types';

function App() {
  const [tab, setTab] = useState<TabId>('stories');
  const [showGuide, setShowGuide] = useLocalStorage('cc_guide_open', false);

  return (
    <div className="min-h-screen flex flex-col">
      <WelcomeModal forceOpen={showGuide} onClose={() => setShowGuide(false)} />

      <header className="sticky top-0 z-30 bg-forest-950/90 backdrop-blur border-b border-forest-700">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden>
              <line x1="20" y1="14" x2="20" y2="50" stroke="#34D399" strokeWidth="3" />
              <rect x="15" y="24" width="10" height="16" rx="2" fill="#34D399" />
              <line x1="44" y1="12" x2="44" y2="48" stroke="#F87171" strokeWidth="3" />
              <rect x="39" y="20" width="10" height="16" rx="2" fill="#F87171" />
            </svg>
            <div>
              <h1 className="text-base font-bold leading-none tracking-tight">CalmCandles</h1>
              <p className="text-[10px] text-offwhite/50 leading-none mt-0.5">calm money learning</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] text-emeraldx bg-emeraldx/10 border border-emeraldx/25 rounded-full px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emeraldx animate-pulse" />
            Eco-Mode
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-5 pb-24">
        <div key={tab} className="animate-fade-up">
          {tab === 'stories' && <StoriesTab />}
          {tab === 'business' && <BusinessTab />}
          {tab === 'learn' && <LearningHub />}
          {tab === 'sim' && <SimulatorTab />}
        </div>
      </main>

      <Footer onOpenGuide={() => setShowGuide(true)} />
      <Nav tab={tab} setTab={setTab} />
    </div>
  );
}

export default App;
