import type { Metadata } from "next";
import Image from "next/image";
import { SpecList } from "@/components/spec-list";
import { ButtonLink, Label, PageHeader } from "@/components/ui";
import { jd1Specs, jdn1Specs } from "@/lib/program";
import pairImage from "@/public/images/rocket-pair.webp";

export const metadata: Metadata = {
  title: "Rockets",
  description: "The two rockets in the project: JD+N-1 and JD-1.",
};

export default function RocketsPage() {
  return (
    <>
      <PageHeader title="Rockets">
        Two designs. The small one is for practice, so the bigger one isn&apos;t where I make my first mistakes.
      </PageHeader>
      <div className="bg-paper text-ink">
        <div className="wrap grid gap-x-16 gap-y-12 py-16 md:grid-cols-12 md:py-24">
          <div className="bg-mist p-8 md:col-span-5 md:self-start">
            <Image
              src={pairImage}
              alt="Rendering of JD-1 and JD+N-1 side by side at the same scale."
              sizes="(min-width: 48rem) 40vw, 100vw"
              className="mx-auto max-h-[44rem] w-auto"
              priority
            />
          </div>
          <div className="space-y-20 md:col-span-7">
            <section>
              <Label>Flies first</Label>
              <h2 className="mt-5 text-heading">JD+N-1</h2>
              <p className="mt-5 max-w-prose text-lg text-soft-light">
                JD is me, N is my son, and 1 is for our first test model. It will be made from what is in the junk drawer: a gift-wrap tube, foam board fins, a card nose with clay in the tip and a parachute cut from a plastic
                tablecloth. It has to weigh 3.5 oz or less, and I plan to fly it two or three times to practice packing the
                parachute, wiring the starter, the countdown and the recovery.
              </p>
              <div className="mt-10">
                <SpecList specs={jdn1Specs} />
              </div>
            </section>
            <section>
              <Label>Flies second</Label>
              <h2 className="mt-5 text-heading">JD-1</h2>
              <p className="mt-5 max-w-prose text-lg text-soft-light">
                A mid-power rocket with a printed nose, fins and tail on a cardboard airframe. Sky blue and white are for
                Guatemala. Red, white and navy are for the United States.
              </p>
              <div className="my-10">
                <SpecList specs={jd1Specs} />
              </div>
              <ButtonLink href="/rockets/jd-1" tone="dark">
                See every part
              </ButtonLink>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
