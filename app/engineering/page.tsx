import type { Metadata } from "next";
import { FlightReplay } from "@/components/flight-replay";
import { StabilityLab } from "@/components/stability-lab";
import { Label, PageHeader, TextLink } from "@/components/ui";
import { lessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Engineering",
  description: "An interactive stability model and a simulated flight of JD-1, and what rocketry teaches me about security work.",
};

export default function EngineeringPage() {
  return (
    <>
      <PageHeader title="Engineering">
        What keeps JD-1 pointing forward, how high it should go, and seven habits I want to bring back to security work.
      </PageHeader>

      <section aria-labelledby="lab-title" className="pb-24 md:pb-32">
        <div className="wrap">
          <Label>Stability lab</Label>
          <h2 id="lab-title" className="mt-5 mb-10 max-w-3xl text-heading">
            Try to make it unstable
          </h2>
          <StabilityLab />
          <div className="mt-10 grid gap-x-16 gap-y-6 text-soft-dark md:grid-cols-2">
            <p className="max-w-prose">
              The pressure center comes from the Barrowman equations. One caliber is one body width, 66 mm. Distances are
              measured from the nose tip.
            </p>
            <p className="max-w-prose">
              At the starting settings the weight and balance match the CAD model. When you move a slider, the change in weight
              is my estimate. Glue and paint aren&apos;t included, and they can move the real balance point back by about 15 mm. Use
              this to learn, then weigh and balance the real rocket.
            </p>
          </div>
        </div>
      </section>

      <section id="flight" aria-labelledby="flight-title" className="band bg-navy">
        <div className="wrap">
          <Label>Simulated flight</Label>
          <h2 id="flight-title" className="mt-5 max-w-3xl text-heading">
            Fly it on paper first
          </h2>
          <p className="mt-6 mb-10 max-w-2xl text-lg">
            On the E16-4 the parachute charge should fire just before the highest point, when JD-1 has almost stopped. The{" "}
            <span className="whitespace-nowrap">F15-4</span> goes about 90 m higher.
          </p>
          <FlightReplay />
          <div className="mt-10 grid gap-x-16 gap-y-6 md:grid-cols-2">
            <p className="max-w-prose">
              JD-1 hasn&apos;t flown, so this is a simulation, played at double speed. The thrust comes from{" "}
              <TextLink href="https://www.thrustcurve.org/motors/Estes/E16">measured motor data on ThrustCurve</TextLink>.
            </p>
            <p className="max-w-prose">
              It assumes no wind, a straight climb and a drag coefficient of 0.65, which is my guess. Real heights will
              differ, and they go in the build log.
            </p>
          </div>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <h2 className="max-w-4xl text-heading">What JD-1 teaches me about security</h2>
          <p className="mt-6 max-w-2xl text-lg text-soft-light">
            These seven habits come from designing JD-1 and planning its flights. Each one is matched to security work.
          </p>
          <ol className="mt-14 border-t border-rule-light">
            {lessons.map(({ title, rocket, security }) => (
              <li key={title} className="grid gap-x-10 gap-y-6 border-b border-rule-light py-9 lg:grid-cols-12">
                <h3 className="text-title font-medium lg:col-span-4">{title}</h3>
                <div className="lg:col-span-4">
                  <p className="font-mono text-label text-soft-light">On the rocket</p>
                  <p className="mt-2 max-w-prose">{rocket}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="font-mono text-label text-soft-light">In security work</p>
                  <p className="mt-2 max-w-prose">{security}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
