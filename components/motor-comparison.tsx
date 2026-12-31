import { jd1Motors } from "@/lib/program";

const scale = 300;
const ticks = [0, 100, 200, 300];

export function MotorComparison() {
  return (
    <div>
      <ul className="space-y-10">
        {jd1Motors.map(({ name, role, impulse, massLimit, low, high, feet }) => (
          <li key={name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
              <h3 className="text-title font-medium">{name}</h3>
              <p className="font-mono text-label text-soft-light">{role}</p>
            </div>
            <div className="relative mt-4 h-8 bg-mist">
              <div
                className="absolute inset-y-0 bg-celeste"
                style={{ left: `${(low / scale) * 100}%`, width: `${((high - low) / scale) * 100}%` }}
              />
            </div>
            <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-3">
              <div>
                <dt className="text-soft-light">Estimated height</dt>
                <dd className="font-medium">
                  {low} to {high} m <span className="block font-normal">{feet}</span>
                </dd>
              </div>
              <div>
                <dt className="text-soft-light">Total impulse</dt>
                <dd className="font-medium">{impulse}</dd>
              </div>
              <div>
                <dt className="text-soft-light">Liftoff weight limit</dt>
                <dd className="font-medium">{massLimit}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="relative mt-10 h-8 border-t border-rule-light font-mono text-label text-soft-light">
        {ticks.map((tick) => (
          <span
            key={tick}
            style={{ left: `${(tick / scale) * 100}%` }}
            className="absolute pt-2 first:translate-x-0 last:-translate-x-full -translate-x-1/2"
          >
            {tick} m
          </span>
        ))}
      </div>
    </div>
  );
}
