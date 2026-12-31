import type { Spec } from "@/lib/program";

export function SpecList({ specs }: { specs: Spec[] }) {
  return (
    <dl className="grid border-t border-current/20 sm:grid-cols-2 lg:grid-cols-4">
      {specs.map(({ label, value, note }) => (
        <div key={label} className="border-b border-current/20 py-6 pr-6">
          <dt className="font-mono text-label opacity-75">{label}</dt>
          <dd className="mt-3 font-display text-title font-medium tracking-tight">{value}</dd>
          {note && <dd className="mt-1 opacity-75">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}
