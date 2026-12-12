import { ThumbsUp, Lightbulb } from 'lucide-react';

export function VoteButton({
  kind,
  count,
  active,
  onToggle,
}: {
  kind: 'helpful' | 'insightful';
  count: number;
  active: boolean;
  onToggle: () => void;
}) {
  const Icon = kind === 'helpful' ? ThumbsUp : Lightbulb;
  return (
    <button
      onClick={onToggle}
      aria-pressed={active}
      className={`flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1.5 border transition-all duration-200 active:scale-95 ${
        active
          ? 'bg-emeraldx/15 border-emeraldx/40 text-emeraldx'
          : 'border-forest-600 text-offwhite/60 hover:text-offwhite hover:border-forest-600/80 hover:bg-forest-800'
      }`}
    >
      <Icon size={14} className={active ? 'fill-emeraldx/30' : ''} />
      {kind === 'helpful' ? 'Helpful / Relatable' : 'Insightful'} · {count}
    </button>
  );
}
