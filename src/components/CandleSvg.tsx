import type { Candle } from '../types';

export function CandleSvg({ candles, size = 88 }: { candles: Candle[]; size?: number }) {
  const viewW = 100;
  const viewH = 64;
  const lo = Math.min(...candles.map((c) => c.l));
  const hi = Math.max(...candles.map((c) => c.h));
  const span = hi - lo || 1;
  const pad = span * 0.12;
  const y = (v: number) => 4 + ((hi + pad - v) / (span + pad * 2)) * (viewH - 8);
  const cw = viewW / (candles.length * 2);

  return (
    <svg width={size} height={(size * viewH) / viewW} viewBox={`0 0 ${viewW} ${viewH}`} role="img" aria-label="Candlestick diagram">
      {candles.map((c, i) => {
        const cx = cw / 2 + i * cw * 2;
        const green = c.c >= c.o;
        const top = y(Math.max(c.o, c.c));
        const bot = y(Math.min(c.o, c.c));
        const color = green ? '#34D399' : '#F87171';
        return (
          <g key={i}>
            <line x1={cx} y1={y(c.h)} x2={cx} y2={y(c.l)} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
            <rect x={cx - cw / 2.4} y={top} width={(cw / 1.2)} height={Math.max(bot - top, 1.5)} rx={1.5} fill={color} />
          </g>
        );
      })}
    </svg>
  );
}
