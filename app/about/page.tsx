import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Label, PageHeader, TextLink } from "@/components/ui";
import { site } from "@/lib/site";
import pairImage from "@/public/images/rocket-pair.webp";

export const metadata: Metadata = {
  title: "About",
  description: "Who is behind Guato Rocketry, why I started it and how I work.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About">
        I&apos;m Jonathan. I work in aerospace security and infrastructure, and this is a hobby project I share with my
        son.
      </PageHeader>

      <section className="band bg-paper text-ink">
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
            <div className="bg-mist p-8">
              <Image
                src={pairImage}
                alt="Rendering of JD-1 next to JD+N-1, which is less than half its height."
                sizes="(min-width: 64rem) 35vw, 100vw"
                className="mx-auto max-h-[30rem] w-auto"
                priority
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
