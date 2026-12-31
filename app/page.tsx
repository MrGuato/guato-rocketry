import Image, { type StaticImageData } from "next/image";
import { ExplodedView } from "@/components/exploded-view";
import { GateList } from "@/components/gate-list";
import { LogList } from "@/components/log-list";
import { ProfileKey, RocketProfile } from "@/components/rocket-profile";
import { SpecList } from "@/components/spec-list";
import { ButtonLink, Label } from "@/components/ui";
import { getLog } from "@/lib/log";
import { jd1Specs } from "@/lib/program";
import { defaults, stability } from "@/lib/stability";
import padImage from "@/public/images/jd-1-launch-rod.webp";
import noseImage from "@/public/images/nose-section.webp";
import pairImage from "@/public/images/rocket-pair.webp";
import tailImage from "@/public/images/tail-detail.webp";

type Reason = { label: string; title: string; text: string; image: StaticImageData; alt: string; fit: string };

const reasons: Reason[] = [
  {
    label: "01 / Learn",
    title: "Physics with a number on it",
    text: "Where it balances, how fast it leaves the rod and how hard the cord pulls when the parachute opens. JD-1 has a figure for each, and I'm learning what they mean.",
    image: noseImage,
    alt: "Cutaway of the JD-1 nose cone, hollow at the base and solid at the tip.",
    fit: "object-cover",
  },
  {
    label: "02 / Grow",
    title: "A better teammate",
    text: "A security control changes how someone else works. Designing, testing and checking my own hardware shows me what that costs them.",
    image: tailImage,
    alt: "The tail of JD-1 with four red fins, a navy tail can and a screw-on motor retainer.",
    fit: "object-cover",
  },
  {
    label: "03 / Share",
    title: "Something for my son to hold",
    text: "A rocket he can balance on a ruler, with a nose heavy enough to make him ask why. JD+N-1, the smaller one, is named for both of us.",
    image: pairImage,
    alt: "Rendering of JD-1 next to JD+N-1, which is less than half its height.",
    fit: "object-contain bg-mist py-6",
  },
];

const sources = [
  {
    title: "AI models",
    text: "They help me with the CAD, walk me through the math and explain the words I don't know. They can be wrong, so an experienced flyer checks the rocket and the numbers before JD-1 flies.",
  },
  {
    title: "YouTube",
    text: "I like to watch someone build a thing before I try it. JD+N-1B, our vinegar bottle rocket, follows a video by Science with Dee.",
  },
  {
    title: "The safety code and a club",
    text: "The model rocket safety code sets the rules. JD-1 only flies at a club launch, around people who have done this for years.",
  },
];

const current = stability(defaults);

export default async function HomePage() {
  const entries = (await getLog()).slice(0, 3);

  return (
    <>
      <section className="bg-ink">
        <div className="wrap grid items-end gap-x-12 gap-y-8 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-12">
          <h1 className="text-display lg:col-span-8">
            Guato <br />
            Rocketry
          </h1>
          <p className="max-w-lg text-xl leading-snug text-soft-dark lg:col-span-4">
            I work in aerospace security and infrastructure, and I&apos;m new to rockets. I&apos;m teaching myself with AI models and YouTube, to understand the work from the ground up and show my son how things work.
          </p>
        </div>
        <figure className="wrap">
          <Image
            src={padImage}
            alt="Rendering of JD-1, a white rocket with red fins, sky blue bands and a green nose, on a launch rod against a clear sky."
            priority
            sizes="(min-width: 90rem) 84rem, 100vw"
            className="aspect-square w-full object-cover object-[42%_50%] sm:aspect-[15/7]"
          />
          <figcaption className="flex flex-wrap justify-between gap-x-8 gap-y-1 py-4 font-mono text-label text-soft-dark">
            <span>JD-1 on its launch rod</span>
            <span>Rendered from the CAD dimensions. Not built or flown yet.</span>
          </figcaption>
        </figure>
      </section>

      <section className="band bg-ink">
        <div className="wrap">
          <h2 className="max-w-4xl text-heading">
            My decisions land on the people who build things. I want to know what that feels like.
          </h2>
          <ul className="mt-14 grid gap-x-6 gap-y-12 md:mt-20 lg:grid-cols-3">
            {reasons.map(({ label, title, text, image, alt, fit }) => (
              <li key={label} className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:block">
                <Image
                  src={image}
                  alt={alt}
                  sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw"
                  className={`aspect-[4/3] w-full ${fit}`}
                />
                <div className="lg:mt-6">
                  <Label>{label}</Label>
                  <h3 className="mt-4 text-title font-medium">{title}</h3>
                  <p className="mt-3 max-w-md text-soft-dark">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-navy">
        <div className="wrap">
          <Label>How I&apos;m learning</Label>
          <h2 className="mt-5 max-w-3xl text-heading">I&apos;m a beginner, and I ask a lot of questions</h2>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-3">
            {sources.map(({ title, text }) => (
              <li key={title} className="border-t border-current/40 py-6">
                <h3 className="text-title font-medium">{title}</h3>
                <p className="mt-3 max-w-md">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Label>JD-1</Label>
              <h2 className="mt-5 text-heading">Eleven printed pieces on a cardboard airframe</h2>
            </div>
            <p className="max-w-md self-end text-lg text-soft-light lg:col-span-4">
              My first real project, and it will be my first time 3D printing. The nose, fins and tail will come off a home printer. The tubes, motor and parachute are off-the-shelf parts.
            </p>
          </div>
          <div className="my-14 md:my-20">
            <ExplodedView />
          </div>
          <SpecList specs={jd1Specs} />
          <div className="mt-10">
            <ButtonLink href="/rockets/jd-1" tone="dark">
              See every part
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="band bg-ink">
        <div className="wrap">
          <Label>Stability</Label>
          <h2 className="mt-5 max-w-3xl text-heading">Heavy nose, big fins, straight flight</h2>
          <p className="mt-6 max-w-2xl text-lg text-soft-dark">
            A rocket flies straight when it balances ahead of the point where air pushes on it. The gap between the two,
            measured in body widths, is the margin. JD-1 needs at least 1.
          </p>
          <div className="my-12 md:my-16">
            <RocketProfile result={current} finSpan={defaults.finSpan} tubeLength={defaults.tubeLength} />
          </div>
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <ProfileKey result={current} />
            <div>
              <ButtonLink href="/engineering">Change the design yourself</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <Label>Where it stands</Label>
          <h2 className="mt-5 mb-12 max-w-3xl text-heading">Seven steps, and none get skipped</h2>
          <GateList />
        </div>
      </section>

      <section className="band bg-navy">
        <div className="wrap grid items-end gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Label>STEM at home</Label>
            <h2 className="mt-5 text-heading">He&apos;ll run the countdown. I&apos;ll hold the safety key.</h2>
          </div>
          <div className="lg:col-span-4">
            <p className="max-w-md text-lg">
              Four activities we can do without lighting a motor, and a clear split of who does what when we launch.
            </p>
            <div className="mt-8">
              <ButtonLink href="/stem">See the activities</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-heading">Build log</h2>
            <ButtonLink href="/log" tone="dark">
              All entries
            </ButtonLink>
          </div>
          <LogList entries={entries} level="h3" />
        </div>
      </section>
    </>
  );
}
