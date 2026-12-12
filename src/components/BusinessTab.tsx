import { useState } from 'react';
import { Plus, Building2, ShieldAlert, TrendingUp } from 'lucide-react';
import { Modal } from './Modal';
import { VoteButton } from './VoteButton';
import { EmptyState } from './EmptyState';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SEED_BREAKDOWNS } from '../data/seed';
import type { Breakdown } from '../types';

export function BusinessTab() {
  const [breakdowns, setBreakdowns] = useLocalStorage<Breakdown[]>('cc_breakdowns_v1', SEED_BREAKDOWNS);
  const [formOpen, setFormOpen] = useState(false);
  const [company, setCompany] = useState('');
  const [strengths, setStrengths] = useState('');
  const [risks, setRisks] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !strengths.trim() || !risks.trim()) {
      setError('Please fill in the company name, strengths, and risks.');
      return;
    }
    setBreakdowns((prev) => [
      {
        id: `b-${Date.now()}`,
        company: company.trim(),
        strengths: strengths.trim(),
        risks: risks.trim(),
        insightful: 0,
        date: 'Just now',
      },
      ...prev,
    ]);
    setCompany('');
    setStrengths('');
    setRisks('');
    setError('');
    setFormOpen(false);
  };

  const vote = (id: string) =>
    setBreakdowns((prev) => prev.map((b) => (b.id === id ? { ...b, insightful: b.insightful + 1 } : b)));

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Business &amp; Company Breakdowns</h2>
          <p className="text-xs text-offwhite/50 mt-1 leading-relaxed">
            Study how businesses actually earn money and where they can fail. Education, never buy/sell tips.
          </p>
        </div>
        <button onClick={() => setFormOpen(true)} className="btn-primary shrink-0 flex items-center gap-1.5 text-sm">
          <Plus size={16} />
          Post
        </button>
      </div>

      {breakdowns.map((b) => (
        <article key={b.id} className="card p-4 space-y-3 animate-fade-up">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-forest-700 flex items-center justify-center shrink-0">
                <Building2 size={15} className="text-emeraldx" />
              </div>
              <h3 className="text-[15px] font-semibold leading-snug truncate">{b.company}</h3>
            </div>
            <span className="text-[11px] text-offwhite/35 shrink-0">{b.date}</span>
          </div>
          <div className="bg-forest-900/70 rounded-lg px-3.5 py-3">
            <p className="text-[11px] font-semibold text-emeraldx uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
              <TrendingUp size={12} />
              What Makes This Business Strong
            </p>
            <p className="text-[13px] text-offwhite/75 leading-relaxed">{b.strengths}</p>
          </div>
          <div className="bg-coral/8 border border-coral/20 rounded-lg px-3.5 py-3">
            <p className="text-[11px] font-semibold text-coral uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
              <ShieldAlert size={12} />
              Potential Risks
            </p>
            <p className="text-[13px] text-offwhite/75 leading-relaxed">{b.risks}</p>
          </div>
          <VoteButton kind="insightful" count={b.insightful} active={false} onToggle={() => vote(b.id)} />
        </article>
      ))}
      {breakdowns.length === 0 && <EmptyState message="No breakdowns yet. Post the first business case study." />}

      <Modal open={formOpen} onClose={() => setFormOpen(false)} labelledBy="bd-title">
        <form onSubmit={submit} className="p-6 space-y-4" id="bd-title">
          <h3 className="text-base font-bold">Post a Business Breakdown</h3>
          <div>
            <label htmlFor="bd-company" className="text-xs font-medium text-offwhite/70 block mb-1.5">Company / Industry Name</label>
            <input id="bd-company" className="input-field text-sm" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Sunrise Dairy Co." maxLength={100} />
          </div>
          <div>
            <label htmlFor="bd-strengths" className="text-xs font-medium text-offwhite/70 block mb-1.5">What Makes This Business Strong</label>
            <textarea id="bd-strengths" className="input-field text-sm min-h-[100px] resize-y" value={strengths} onChange={(e) => setStrengths(e.target.value)} placeholder="Revenue model, customer loyalty, industry trends..." maxLength={1500} />
          </div>
          <div>
            <label htmlFor="bd-risks" className="text-xs font-medium text-offwhite/70 block mb-1.5">Potential Risks</label>
            <textarea id="bd-risks" className="input-field text-sm min-h-[80px] resize-y" value={risks} onChange={(e) => setRisks(e.target.value)} placeholder="What could hurt this business..." maxLength={1000} />
          </div>
          {error && <p className="text-xs text-coral">{error}</p>}
          <button type="submit" className="btn-primary w-full">Post Breakdown</button>
          <p className="text-[11px] text-offwhite/40 text-center">Educational analysis only - no buy/sell recommendations.</p>
        </form>
      </Modal>
    </div>
  );
}
