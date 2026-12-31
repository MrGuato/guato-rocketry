import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Label, PageHeader, TextLink } from "@/components/ui";
import { site } from "@/lib/site";
import bottleImage from "@/public/images/jdn-1b.webp";

export const metadata: Metadata = {
  title: "STEM at home",
  description: "Four rocket activities for kids and parents with no motor involved, and who does what on launch day.",
};

const activities = [
  {
    title: "Balance a rocket on a ruler",
    needs: "Any model rocket, a ruler, a bit of clay",
    steps: "Slide the rocket along the ruler's edge until it stays level, and mark the spot. Add clay to the nose and find the spot again.",
    question: "Which way did the mark move, and why would we want that?",
  },
  {
    title: "Paper rockets on a straw",
    needs: "Paper, tape, a straw, a tape measure",
    steps: "Roll a paper tube that slides over the straw, close one end and blow. Fly it with no fins, then two, then four. Change one thing at a time and write down each distance.",
    question: "What did the fins do?",
  },
  {
    title: "Paint the next rocket",
    needs: "Paper, crayons, a printed outline of the rocket",
    steps: "Draw a paint scheme and give each color a reason. JD-1 has sky blue for Guatemala and red for the United States.",
    question: "Could you still spot it in tall grass?",
  },
];

const bottleSteps = [
  { who: "Together", text: "Turn a clean plastic bottle upside down and tape three pencils around it as legs. The neck has to clear the ground." },
  { who: "He does", text: "Roll a sheet of paper into a cone, tape it on as the nose and color the rocket in." },
  { who: "Together", text: "Take it outside, put on safety glasses and wrap some baking soda in a piece of paper towel. The wrap slows the start." },
  { who: "I do", text: "Pour in the vinegar, push in the packet, fit the cork loosely, stand it on its legs and step back." },
  { who: "He does", text: "Count down from well back, and never lean over the bottle." },
];

const roles = [
  { who: "He does", jobs: ["Picks colors and names", "Holds the ruler and reads the number", "Counts down out loud", "Watches for the parachute and points at it"] },
  { who: "I do", jobs: ["Anything with a knife, epoxy or hot plastic", "Motors and starters, which stay locked away", "The safety key, which stays in my pocket until the countdown", "Walking out to the pad"] },
];

export default function StemPage() {
  return (
    <>
      <PageHeader title="STEM at home">
        I&apos;m doing this with my son, so everything here has to make sense to a kid and be safe for one.
      </PageHeader>

      <section className="band bg-mist text-ink">
        <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-4 md:self-center">
            <Image
              src={bottleImage}
              alt="Rendering of JD+N-1B, an upside-down plastic bottle with a green paper cone nose, three pencil legs and a cork at the bottom."
              sizes="(min-width: 48rem) 20vw, 50vw"
              className="mx-auto max-h-[34rem] w-auto"
              priority
            />
          </div>
          <div className="md:col-span-8">
            <Label>JD+N-1B</Label>
            <h2 className="mt-5 text-heading">Our vinegar bottle rocket</h2>
            <p className="mt-5 max-w-prose text-lg text-soft-light">
              Vinegar and baking soda make gas. It builds up until the cork pops, the gas rushes down and the bottle goes up.
              We&apos;re following <TextLink href={site.bottleRocketVideo}>a video by Science with Dee</TextLink>, with a few
              rules of our own.
            </p>
            <ol className="mt-10 border-t border-ink/30">
              {bottleSteps.map(({ who, text }) => (
                <li key={text} className="grid gap-x-8 gap-y-1 border-b border-ink/30 py-4 sm:grid-cols-[7rem_1fr]">
                  <span className="font-mono text-label sm:pt-1">{who}</span>
                  <p className="max-w-prose">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-prose font-medium">
              Plastic only, never glass. If the cork doesn&apos;t pop, everyone stays back until the fizzing stops. Then I
              point it away from faces and ease the cork out.
            </p>
          </div>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <h2 className="max-w-3xl text-heading">Three more to try without a motor</h2>
          <ul className="mt-14 border-t border-rule-light">
            {activities.map(({ title, needs, steps, question }) => (
              <li key={title} className="grid gap-x-10 gap-y-5 border-b border-rule-light py-9 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="text-title font-medium">{title}</h3>
                  <p className="mt-3 max-w-sm text-soft-light">{needs}</p>
                </div>
                <p className="max-w-prose lg:col-span-4">{steps}</p>
                <div className="lg:col-span-4">
                  <p className="font-mono text-label text-soft-light">Ask</p>
                  <p className="mt-2 max-w-sm font-display text-xl leading-snug font-medium tracking-tight">{question}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-navy">
        <div className="wrap">
          <Label>Launch day</Label>
          <h2 className="mt-5 max-w-3xl text-heading">Who does what</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            {roles.map(({ who, jobs }) => (
              <div key={who}>
                <h3 className="text-title font-medium">{who}</h3>
                <ul className="mt-5 border-t border-current/40">
                  {jobs.map((job) => (
                    <li key={job} className="border-b border-current/40 py-4 text-lg">{job}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-2xl text-lg">
            For JD+N-1, everyone stands at least 15 ft back, with an adult next to each child. If it doesn&apos;t
            light, the key comes out and we wait a full minute. The <TextLink href={site.safetyCode}>NAR safety code</TextLink>{" "}
            has the complete rules.
          </p>
          <div className="mt-8">
            <ButtonLink href="/checklist">Open the launch checklist</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
