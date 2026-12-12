import { ShieldCheck } from 'lucide-react';

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="card p-6 text-center animate-fade-up">
      <ShieldCheck className="mx-auto text-emeraldx/60 mb-2" size={26} />
      <p className="text-sm text-offwhite/60 leading-relaxed">{message}</p>
    </div>
  );
}
