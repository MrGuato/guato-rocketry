import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Label, PageHeader, TextLink } from "@/components/ui";
import { site } from "@/lib/site";
import portrait from "@/public/images/jonathan.webp";
import pairImage from "@/public/images/rocket-pair.webp";

export const metadata: Metadata = {
  title: "About",
  description: "Jonathan DeLeon, who builds these rockets: what I do for work, why I started and how I go about it.",
};

const work = [
  {
    term: "SaberGuard",
    detail: (
      <>
        My own business: security and IT for small companies in Massachusetts.{" "}
        <TextLink href={site.saberguard}>saberguard.tech</TextLink>
      </>
    ),
  },
  {
    term: "pisentry",
    detail: (
      <>
        My main open source project, a security monitor for Raspberry Pi and other small Linux machines.{" "}
        <TextLink href={site.pisentry}>pisentry.dev</TextLink>
      </>
    ),
  },
  { term: "Certifications", detail: "CISM, CCSP, CCSK and Security+" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About">
        I&apos;m Jonathan DeLeon. I lead security and infrastructure in aerospace, and this is a hobby project I share with
        my son.
      </PageHeader>

      <section className="band bg-paper text-ink">
        <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-12 md:items-center">
          <Image
            src={portrait}
            alt="Jonathan DeLeon, smiling, in glasses, a white shirt and a blue striped tie."
            sizes="(min-width: 48rem) 35vw, 100vw"
            className="w-full max-w-sm md:col-span-5"
            priority
          />
          <div className="md:col-span-7">
            <h2 className="text-heading">What I do</h2>
            <p className="mt-6 max-w-prose text-lg">
              I&apos;ve worked in IT for more than 11 years. I started on the help desk, and now I build the systems other
              people work on and keep them secure.
            </p>
            <dl className="mt-10 border-t border-rule-light">
              {work.map(({ term, detail }) => (
                <div key={term} className="grid gap-x-8 gap-y-1 border-b border-rule-light py-5 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-display text-xl font-medium tracking-tight">{term}</dt>
                  <dd className="max-w-prose text-lg">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="band bg-mist text-ink">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-heading">Why rockets</h2>
            <div className="mt-8 max-w-prose space-y-5 text-lg">
              <p>
                My decisions at work land on people who design, build and test things. I&apos;m at my best when I work
                alongside them and know how a decision of mine changes their day.
              </p>
              <p>
                So I&apos;m going through a small version of that work myself: CAD, printed parts, launch limits, an
                inspection and a launch checklist. When I ask someone to add a step, I want to know what it costs them.
              </p>
              <p>
                A rocket is also something my son can hold. He gets to run the countdown and ask why it flies straight.
              </p>
            </div>
          </div>
          <figure className="lg:col-span-5">
            <div className="bg-paper p-8">
              <Image
                src={pairImage}
                alt="Rendering of JD-1 next to JD+N-1, which is less than half its height."
                sizes="(min-width: 64rem) 35vw, 100vw"
                className="mx-auto max-h-[30rem] w-auto"
              />
            </div>
            <figcaption className="mt-4 text-soft-light">
              JD-1 and JD+N-1. JD is me, and N is my son.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="band bg-navy">
        <div className="wrap">
          <Label>How I work</Label>
          <h2 className="mt-5 max-w-3xl text-heading">Self-taught, with an outside inspection before launch</h2>
          <p className="mt-6 max-w-2xl text-lg">
            I use AI models for help with the CAD and the math, and YouTube to see how other people build. I follow the{" "}
            <TextLink href={site.safetyCode}>NAR safety code</TextLink>, and an experienced flyer will inspect{" "}
            <span className="whitespace-nowrap">JD-1</span> before its first launch.
          </p>
        </div>
      </section>

      <section className="band bg-paper text-ink">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-heading">What stays off this site</h2>
            <p className="mt-6 max-w-prose text-lg">
              Everything here is about my own unguided hobby rockets: one that runs on vinegar and two designed for
              commercial hobby motors. I don&apos;t write about my employer, its work or its security.
            </p>
          </div>
          <div className="flex flex-wrap items-end gap-4 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/log" tone="dark">
              Read the build log
            </ButtonLink>
            <ButtonLink href={site.github} tone="dark">
              GitHub
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
