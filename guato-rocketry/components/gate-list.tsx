import { gateLabels, gates, type GateStatus } from "@/lib/program";

const markers: Record<GateStatus, string> = {
  done: "bg-ink border-ink",
  next: "bg-celeste border-celeste",
  later: "border-soft-light",
};

export function GateList() {
  return (
    <ol className="border-t border-rule-light">
      {gates.map(({ title, detail, status }) => (
        <li
          key={title}
          aria-current={status === "next" ? "step" : undefined}
          className="grid gap-x-8 gap-y-2 border-b border-rule-light py-6 md:grid-cols-12"
        >
          <p className="flex items-center gap-2.5 self-start font-mono text-label md:col-span-3 md:pt-1.5">
            <span aria-hidden="true" className={`size-2.5 border ${markers[status]}`} />
            {gateLabels[status]}
          </p>
          <h3 className="text-title font-medium md:col-span-4">{title}</h3>
          <p className="max-w-prose text-soft-light md:col-span-5 md:pt-0.5">{detail}</p>
        </li>
      ))}
    </ol>
  );
}
