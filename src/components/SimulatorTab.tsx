import { useState } from 'react';
import { RotateCcw, TrendingUp, TrendingDown, Brain, Wallet, LineChart as LineChartIcon } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ASSETS, SEED_SIM } from '../data/seed';
import type { Asset, Candle, SimState } from '../types';

const MOODS: { mood: string; color: string }[] = [
  { mood: 'Calm', color: '#34D399' },
  { mood: 'Anxious', color: '#FBBF24' },
  { mood: 'Fearful', color: '#F87171' },
  { mood: 'Greedy', color: '#38BDF8' },
];

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function genCandles(asset: Asset, seed: number): Candle[] {
  const rand = seededRandom(seed * 7919 + asset.name.length * 131 + Math.floor(asset.price));
  const candles: Candle[] = [];
  let price = asset.price * 0.94;
  for (let i = 0; i < 16; i++) {
    const drift = (rand() - 0.44) * asset.price * 0.035 * asset.beta;
    const o = price;
    const c = o + drift;
    const h = Math.max(o, c) + rand() * asset.price * 0.012 * asset.beta;
    const l = Math.min(o, c) - rand() * asset.price * 0.012 * asset.beta;
    candles.push({ o, c, h, l });
    price = c;
  }
  return candles;
}

function CandleChart({ candles }: { candles: Candle[] }) {
  const lo = Math.min(...candles.map((c) => c.l));
  const hi = Math.max(...candles.map((c) => c.h));
  const span = hi - lo || 1;
  const pad = span * 0.1;
  const W = 560;
  const H = 180;
  const y = (v: number) => 8 + ((hi + pad - v) / (span + pad * 2)) * (H - 16);
  const slot = W / candles.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Price chart (virtual)">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="#25362F" strokeWidth={1} strokeDasharray="3 5" />
      ))}
      {candles.map((c, i) => {
        const cx = slot / 2 + i * slot;
        const green = c.c >= c.o;
        const color = green ? '#34D399' : '#F87171';
        const top = y(Math.max(c.o, c.c));
        const bot = y(Math.min(c.o, c.c));
        return (
          <g key={i}>
            <line x1={cx} y1={y(c.h)} x2={cx} y2={y(c.l)} stroke={color} strokeWidth={1.4} />
            <rect x={cx - slot * 0.28} y={top} width={slot * 0.56} height={Math.max(bot - top, 2)} rx={2} fill={color} />
          </g>
        );
      })}
    </svg>
  );
}

function ValueChart({ history }: { history: { label: string; value: number }[] }) {
  if (history.length < 2) return null;
  const values = history.map((h) => h.value);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const W = 560;
  const H = 120;
  const x = (i: number) => (i / (history.length - 1)) * (W - 12) + 6;
  const y = (v: number) => 8 + ((hi - v) / span) * (H - 16);
  const pts = history.map((h, i) => `${x(i)},${y(h.value)}`).join(' ');
  const up = values[values.length - 1] >= values[0];
  const color = up ? '#34D399' : '#F87171';

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Portfolio value chart (virtual)">
      <polyline points={`6,${H - 8} ${pts} ${W - 6},${H - 8}`} fill={up ? 'rgba(52,211,153,0.10)' : 'rgba(248,113,113,0.10)'} stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
      {history.map((h, i) =>
        i % Math.ceil(history.length / 8) === 0 || i === history.length - 1 ? (
          <circle key={i} cx={x(i)} cy={y(h.value)} r={2.5} fill={color} />
        ) : null
      )}
    </svg>
  );
}

export function SimulatorTab() {
  const [sim, setSim] = useLocalStorage<SimState>('cc_sim_v1', SEED_SIM);
  const [assetIdx, setAssetIdx] = useState(0);
  const [qty, setQty] = useState('10');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const asset = ASSETS[assetIdx];
  const qtyNum = Math.floor(Number(qty)) || 0;
  const invested = sim.positions.reduce((acc, p) => acc + p.qty * p.entry, 0);
  const portfolioValue = sim.cash + invested;
  const pnl = portfolioValue - 100000;

  const advanceDay = () => {
    setSim((prev) => {
      const day = prev.day + 1;
      let value = prev.cash;
      const positions = prev.positions.map((p) => {
        const a = ASSETS.find((x) => x.name === p.asset);
        if (!a) return p;
        const ret = (Math.random() - 0.47) * 0.05 * a.beta;
        const price = p.entry * (1 + ret);
        value += price * p.qty;
        return p;
      });
      return {
        ...prev,
        day,
        positions,
        cash: value - positions.reduce((acc, p) => acc + p.qty * p.entry, 0),
        history: [...prev.history, { label: `Day ${day}`, value }].slice(-30),
      };
    });
  };

  const trade = (side: 'long' | 'short') => {
    if (qtyNum <= 0) {
      setError('Enter a quantity of at least 1.');
      return;
    }
    if (!note.trim()) {
      setError('Write your reason first - this builds the calm-thinking habit.');
      return;
    }
    const cost = qtyNum * asset.price;
    if (side === 'long' && cost > sim.cash) {
      setError('Not enough virtual cash for this trade.');
      return;
    }
    setError('');
    setSim((prev) => ({
      ...prev,
      cash: side === 'long' ? prev.cash - cost : prev.cash + cost,
      positions: [
        ...prev.positions,
        { id: `p-${Date.now()}`, side, qty: qtyNum, entry: asset.price, asset: asset.name },
      ],
      emotions: [...prev.emotions, [side === 'long' ? 1 : 0, prev.emotions.length]],
    }));
    setNote('');
  };

  const close = (id: string) =>
    setSim((prev) => {
      const pos = prev.positions.find((p) => p.id === id);
      if (!pos) return prev;
      const a = ASSETS.find((x) => x.name === pos.asset);
      const price = a ? a.price : pos.entry;
      const value = pos.qty * price;
      return {
        ...prev,
        cash: prev.cash + (pos.side === 'long' ? value : pos.entry * pos.qty - value),
        positions: prev.positions.filter((p) => p.id !== id),
      };
    });

  const reset = () => {
    setSim(SEED_SIM);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Brain-Exercise Simulator</h2>
          <p className="text-xs text-offwhite/50 mt-1 leading-relaxed">
            100% virtual points. Practice patience and notice your own emotional habits - safely.
          </p>
        </div>
        <button onClick={reset} className="btn-ghost shrink-0 flex items-center gap-1.5 text-xs">
          <RotateCcw size={13} />
          Reset
        </button>
      </div>

      <div className="card p-4 space-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-offwhite/55">
            <Wallet size={14} className="text-emeraldx" />
            Virtual Portfolio Value
          </div>
          <span className={`text-xs font-medium ${pnl >= 0 ? 'text-emeraldx' : 'text-coral'}`}>
            {pnl >= 0 ? '+' : ''}{pnl.toLocaleString(undefined, { maximumFractionDigits: 0 })} pts
          </span>
        </div>
        <p className="text-2xl font-bold tracking-tight">{portfolioValue.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-sm text-offwhite/40 font-medium">pts</span></p>
        <p className="text-[11px] text-offwhite/40">Virtual cash: {sim.cash.toLocaleString(undefined, { maximumFractionDigits: 0 })} pts · Day {sim.day}</p>
        <div className="pt-2 -mx-1">
          <ValueChart history={sim.history} />
        </div>
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {ASSETS.map((a, i) => (
            <button
              key={a.name}
              onClick={() => setAssetIdx(i)}
              className={`text-xs rounded-full px-3 py-1.5 border transition-all duration-200 active:scale-95 ${
                i === assetIdx ? 'bg-emeraldx/15 border-emeraldx/40 text-emeraldx font-medium' : 'border-forest-600 text-offwhite/60 hover:bg-forest-800'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>
        <div className="flex items-baseline justify-between">
          <p className="text-xl font-bold">{asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xs text-offwhite/40 font-medium">pts / share</span></p>
          <span className="text-[11px] text-offwhite/40 flex items-center gap-1">
            <LineChartIcon size={12} />
            virtual chart
          </span>
        </div>
        <CandleChart candles={genCandles(asset, sim.day + 1)} />
      </div>

      <div className="card p-4 space-y-3">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <Brain size={15} className="text-emeraldx" />
          Trade with intention
        </h3>
        <div className="flex gap-2">
          <input
            type="number"
            min={1}
            className="input-field text-sm w-24"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            aria-label="Quantity"
          />
          <input
            className="input-field text-sm flex-1"
            placeholder="Why this trade? (your reason)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={140}
          />
        </div>
        {error && <p className="text-xs text-coral">{error}</p>}
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => trade('long')} className="btn-primary flex items-center justify-center gap-1.5 text-sm">
            <TrendingUp size={15} />
            Buy (Long)
          </button>
          <button onClick={() => trade('short')} className="btn-ghost flex items-center justify-center gap-1.5 text-sm !border-coral/40 !text-coral hover:!bg-coral/10">
            <TrendingDown size={15} />
            Short Sell
          </button>
        </div>
        <p className="text-[11px] text-offwhite/40 leading-relaxed">
          Virtual trades only. Writing a reason before each trade trains calm, deliberate decisions.
        </p>
      </div>

      <div className="card p-4 space-y-3">
        <h3 className="text-sm font-semibold">Open Positions</h3>
        {sim.positions.length === 0 ? (
          <p className="text-[13px] text-offwhite/45">No open positions. Patience is also a position.</p>
        ) : (
          <div className="space-y-2">
            {sim.positions.map((p) => (
              <div key={p.id} className="flex items-center justify-between bg-forest-900/70 rounded-lg px-3.5 py-2.5">
                <div>
                  <p className="text-[13px] font-medium">
                    {p.asset} <span className="text-offwhite/45">× {p.qty}</span>
                  </p>
                  <p className={`text-[11px] ${p.side === 'long' ? 'text-emeraldx' : 'text-coral'}`}>
                    {p.side === 'long' ? 'Long' : 'Short'} @ {p.entry.toFixed(2)} pts
                  </p>
                </div>
                <button onClick={() => close(p.id)} className="btn-ghost text-xs px-3 py-1.5">
                  Close
                </button>
              </div>
            ))}
          </div>
        )}
        <button onClick={advanceDay} className="btn-primary w-full text-sm">Advance to Next Day</button>
      </div>

      <div className="card p-4 space-y-3">
        <h3 className="text-sm font-semibold">How are you feeling right now?</h3>
        <div className="grid grid-cols-4 gap-2">
          {MOODS.map((m) => (
            <button
              key={m.mood}
              onClick={() =>
                setSim((prev) => ({ ...prev, emotions: [...prev.emotions, [1, prev.emotions.length]] }))
              }
              className="text-xs font-medium rounded-xl border border-forest-600 py-2.5 transition-all duration-200 hover:bg-forest-800 active:scale-95"
              style={{ color: m.color, borderColor: `${m.color}44`, background: `${m.color}11` }}
            >
              {m.mood}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-offwhite/40 leading-relaxed">
          Naming the feeling is the first step to managing it. Nothing is shared - it stays on this device.
        </p>
      </div>
    </div>
  );
}
