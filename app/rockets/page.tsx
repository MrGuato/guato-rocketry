import type { Metadata } from "next";
import Image from "next/image";
import { SpecList } from "@/components/spec-list";
import { ButtonLink, Label, PageHeader, TextLink } from "@/components/ui";
import { jd1Specs, jdn1bSpecs, jdn1Specs } from "@/lib/program";
import { site } from "@/lib/site";
import bottleImage from "@/public/images/jdn-1b.webp";
import pairImage from "@/public/images/rocket-pair.webp";

export const metadata: Metadata = {
  title: "Rockets",
  description: "The three rockets in the project: JD+N-1B, JD+N-1 and JD-1.",
};

export default function RocketsPage() {
  return (
    <>
      <PageHeader title="Rockets">
        Three designs, none built yet. The two small ones are for practice, so the big one isn&apos;t where I make my first mistakes.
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
              <Label>First motor</Label>
              <h2 className="mt-5 text-heading">JD+N-1</h2>
              <p className="mt-5 max-w-prose text-lg text-soft-light">
                JD is me, N is my son, and 1 is for our first test model. It will be made from what is in the junk drawer:
                a gift-wrap tube, foam board fins, a card nose with clay in the tip and a parachute cut from a plastic
                tablecloth. It has to weigh 3.5 oz or less, and I plan to fly it two or three times to practice packing the
                parachute, wiring the starter, the countdown and the recovery.
              </p>
              <div className="mt-10">
                <SpecList specs={jdn1Specs} />
              </div>
            </section>
            <section>
              <Label>First mid-power rocket</Label>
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
      <section className="band bg-mist text-ink">
        <div className="wrap grid items-center gap-x-16 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src={bottleImage}
              alt="Rendering of JD+N-1B, an upside-down plastic bottle with a green paper cone nose, three pencil legs and a cork at the bottom."
              sizes="(min-width: 48rem) 20vw, 50vw"
              className="mx-auto max-h-[36rem] w-auto"
            />
          </div>
          <div className="md:col-span-7">
            <Label>No motor</Label>
            <h2 className="mt-5 text-heading">JD+N-1B</h2>
            <p className="mt-5 max-w-prose text-lg text-soft-light">
              The one my son and I will build together: a plastic bottle that runs on vinegar and baking soda. We&apos;re
              following <TextLink href={site.bottleRocketVideo}>a video by Science with Dee</TextLink>.
            </p>
            <div className="my-10">
              <SpecList specs={jdn1bSpecs} />
            </div>
            <ButtonLink href="/stem" tone="dark">
              See how we&apos;ll build it
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
