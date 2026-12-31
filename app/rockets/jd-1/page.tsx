import type { Metadata } from "next";
import Image from "next/image";
import { ExplodedView } from "@/components/exploded-view";
import { MotorComparison } from "@/components/motor-comparison";
import { SpecList } from "@/components/spec-list";
import { Label, PageHeader, TextLink } from "@/components/ui";
import { jd1Loads, jd1Parts, jd1Specs, launchLimits } from "@/lib/program";
import { site } from "@/lib/site";
import sideImage from "@/public/images/jd-1-side.webp";
import noseImage from "@/public/images/nose-section.webp";
import tailImage from "@/public/images/tail-detail.webp";

export const metadata: Metadata = {
  title: "JD-1",
  description: "Parts, motors, load cases and flight limits for JD-1, a mid-power rocket designed for 3D printing.",
};

export default function Jd1Page() {
  return (
    <>
      <PageHeader title="JD-1">
        A 66 mm mid-power rocket with printed parts and a 610 mm parachute. It&apos;s designed but not printed yet, and an experienced flyer will inspect it before the first launch.
      </PageHeader>
      <Image
        src={sideImage}
        alt="Side rendering of JD-1: navy tail with red fins, white body with the Guato Rocketry name and logo, sky blue bands and a green nose."
        priority
        sizes="100vw"
        className="mx-auto w-full max-w-[112rem]"
      />
      <div className="wrap pb-20 md:pb-28">
        <p className="mb-10 font-mono text-label text-soft-dark">Rendered from the CAD dimensions. Not built yet.</p>
        <SpecList specs={jd1Specs} />
      </div>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <Label>Parts</Label>
          <h2 className="mt-5 mb-12 max-w-3xl text-heading">What each part is there to do</h2>
          <ExplodedView numbered />
          <ol className="mt-14 border-t border-rule-light">
            {jd1Parts.map(({ name, material, job }, index) => (
              <li key={name} className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 border-b border-rule-light py-5 md:grid-cols-12 md:gap-x-8">
                <span className="font-mono text-label md:pt-1.5">{index + 1}</span>
                <h3 className="text-title font-medium md:col-span-4">{name}</h3>
                <p className="col-start-2 text-soft-light md:col-span-2 md:col-start-auto md:pt-1">{material}</p>
                <p className="col-start-2 max-w-prose md:col-span-5 md:col-start-auto md:pt-1">{job}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band bg-ink">
        <div className="wrap space-y-20 md:space-y-28">
          <div className="grid items-center gap-x-16 gap-y-8 md:grid-cols-2">
            <Image src={noseImage} alt="Cutaway of the nose cone. The upper part is solid plastic." sizes="(min-width: 48rem) 45vw, 100vw" className="aspect-square w-full object-cover" />
            <div>
              <h2 className="text-heading">The nose is the ballast</h2>
              <p className="mt-6 max-w-prose text-lg text-soft-dark">
                Printed fins and a motor put a lot of weight at the back. The nose cone answers that by being solid from 70 mm
                above its base to the tip, so there is no loose weight to shift in flight. The hollow&apos;s roof slopes at 45°
                so it prints without supports.
              </p>
            </div>
          </div>
          <div className="grid items-center gap-x-16 gap-y-8 md:grid-cols-2">
            <Image src={tailImage} alt="The tail can, fins and scalloped motor retainer cap." sizes="(min-width: 48rem) 45vw, 100vw" className="aspect-square w-full object-cover md:order-last" />
            <div>
              <h2 className="text-heading">The tail takes the hits</h2>
              <p className="mt-6 max-w-prose text-lg text-soft-dark">
                The fins sit 8 mm above the bottom edge, so an upright landing meets the retainer cap and not a fin tip. Each fin
                has a tab that goes through the skin and glues to the motor tube.
              </p>
              <table className="mt-10 w-full text-left">
                <caption className="pb-4 text-left text-soft-dark">
                  Load cases set in the CAD model. Safety factor is how many times the load each part should hold. These are design targets, not yet tested on printed parts.
                </caption>
                <thead className="border-y border-rule-dark font-mono text-label text-soft-dark">
                  <tr>
                    <th scope="col" className="py-3 pr-4 font-normal">Case</th>
                    <th scope="col" className="py-3 pr-4 font-normal">Load</th>
                    <th scope="col" className="py-3 text-right font-normal">Safety factor</th>
                  </tr>
                </thead>
                <tbody>
                  {jd1Loads.map(({ name, load, factor }) => (
                    <tr key={name} className="border-b border-rule-dark align-top">
                      <th scope="row" className="py-3 pr-4 font-normal">{name}</th>
                      <td className="py-3 pr-4">{load}</td>
                      <td className="py-3 text-right tabular-nums">{factor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label>Motors</Label>
            <h2 className="mt-5 text-heading">Start with the smaller one</h2>
            <p className="mt-6 max-w-prose text-lg text-soft-light">
              Both motors are 29 mm across and 114 mm long, and they use the same thrust ring. The E16-4 flies lower and comes down
              closer. If I build something wrong, I would rather find out on that flight.
            </p>
            <p className="mt-4 max-w-prose text-soft-light">
              Heights are estimates from a simulation. The real numbers go in the build log after each flight.
            </p>
          </div>
          <div className="lg:col-span-7">
            <MotorComparison />
          </div>
        </div>
      </section>

      <section className="band bg-navy">
        <div className="wrap">
          <Label>Launch limits</Label>
          <h2 className="mt-5 max-w-3xl text-heading">Decided now, so I don&apos;t argue with myself on the field</h2>
          <p className="mt-6 max-w-2xl text-lg">
            JD-1 will weigh about a pound and leave the rod at only about 10.5 m/s, so most of my limits are tighter than the{" "}
            <TextLink href={site.safetyCode}>NAR model rocket safety code</TextLink> requires.
          </p>
          <table className="mt-12 w-full text-left">
            <thead className="border-y border-current/40 font-mono text-label">
              <tr>
                <th scope="col" className="py-3 pr-4 font-normal">Rule</th>
                <th scope="col" className="py-3 pr-4 font-normal">JD-1</th>
                <th scope="col" className="py-3 font-normal">Safety code</th>
              </tr>
            </thead>
            <tbody>
              {launchLimits.map(({ rule, mine, code }) => (
                <tr key={rule} className="border-b border-current/40 align-top">
                  <th scope="row" className="py-4 pr-4 font-normal">{rule}</th>
                  <td className="py-4 pr-4 font-medium">{mine}</td>
                  <td className="py-4">{code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
