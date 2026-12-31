import Image, { type StaticImageData } from "next/image";
import { ExplodedView } from "@/components/exploded-view";
import { GateList } from "@/components/gate-list";
import { Hero } from "@/components/hero";
import { Lineup } from "@/components/lineup";
import { LogList } from "@/components/log-list";
import { ButtonLink, Label } from "@/components/ui";
import { getLog } from "@/lib/log";
import noseImage from "@/public/images/nose-section.webp";
import pairImage from "@/public/images/rocket-pair.webp";
import tailImage from "@/public/images/tail-detail.webp";

type Reason = { label: string; title: string; text: string; image: StaticImageData; alt: string; fit: string };

const reasons: Reason[] = [
  {
    label: "01 / Learn",
    title: "Physics with a number on it",
    text: "Where it balances, how fast it leaves the rod and how hard the cord pulls when the parachute opens. JD-1 has a figure for each.",
    image: noseImage,
    alt: "Cutaway of the JD-1 nose cone, hollow at the base and solid at the tip.",
    fit: "object-cover",
  },
  {
    label: "02 / Grow",
    title: "A better teammate",
    text: "A security control changes how someone else works. Designing, testing and checking my own hardware helps me see what that costs them.",
    image: tailImage,
    alt: "The tail of JD-1 with four red fins, a navy tail can and a screw-on motor retainer.",
    fit: "object-cover",
  },
  {
    label: "03 / Share",
    title: "Something for my son to hold",
    text: "A rocket he can balance on a ruler, with a nose heavy enough to make him ask why. JD+N-1 is named for both of us.",
    image: pairImage,
    alt: "Rendering of JD-1 next to JD+N-1, which is less than half its height.",
    fit: "object-contain bg-mist py-6",
  },
];

export default async function HomePage() {
  const entries = (await getLog()).slice(0, 3);

  return (
    <>
      <Hero />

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

      <Lineup />

      <section className="bg-paper text-ink">
        <ExplodedView>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div className="max-w-3xl">
              <Label>JD-1</Label>
              <h2 className="mt-5 text-heading">Eleven printed pieces on a cardboard airframe</h2>
            </div>
            <ButtonLink href="/rockets/jd-1" tone="dark">
              Turn it around in 3D
            </ButtonLink>
          </div>
        </ExplodedView>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap">
          <Label>Where it stands</Label>
          <h2 className="mt-5 mb-12 max-w-3xl text-heading">Eight steps, and none get skipped</h2>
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
