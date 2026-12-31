import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RocketSpinner } from "@/components/rocket-spinner";
import { SpecList } from "@/components/spec-list";
import { ButtonLink, Label, PageHeader, TextLink } from "@/components/ui";
import { jd1Specs, jdn1bSpecs, jdn1Specs, type Spec } from "@/lib/program";
import { site } from "@/lib/site";
import jd1Poster from "@/public/images/spin-jd-1.webp";
import jdn1Poster from "@/public/images/spin-jdn-1.webp";
import jdn1bPoster from "@/public/images/spin-jdn-1b.webp";

export const metadata: Metadata = {
  title: "Rockets",
  description: "The three rockets in the project, each as a 3D model you can turn: JD+N-1B, JD+N-1 and JD-1.",
};

function RocketSection({
  id,
  viewer,
  viewerSide = "left",
  label,
  name,
  specs,
  action,
  children,
}: {
  id: string;
  viewer: ReactNode;
  viewerSide?: "left" | "right";
  label: string;
  name: string;
  specs: Spec[];
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="band border-t border-rule-light bg-paper text-ink">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className={`lg:col-span-5 ${viewerSide === "right" ? "lg:order-last" : ""}`}>{viewer}</div>
        <div className="lg:col-span-7">
          <Label>{label}</Label>
          <h2 className="mt-5 text-heading">{name}</h2>
          <p className="mt-5 max-w-prose text-lg text-soft-light">{children}</p>
          <div className="mt-10">
            <SpecList specs={specs} />
          </div>
          {action && <div className="mt-10">{action}</div>}
        </div>
      </div>
    </section>
  );
}

export default function RocketsPage() {
  return (
    <>
      <PageHeader title="Rockets">
        Three designs, none built yet. The two small ones cover the basics before JD-1 flies.
      </PageHeader>
      <RocketSection
        id="jdn-1b"
        label="No motor"
        name="JD+N-1B"
        specs={jdn1bSpecs}
        viewer={
          <RocketSpinner
            model="jdn-1b"
            name="JD+N-1B"
            poster={jdn1bPoster}
            alt="3D model of JD+N-1B, an upside-down plastic bottle with a green paper cone nose, three pencil legs and a cork at the bottom."
          />
        }
        action={
          <ButtonLink href="/stem" tone="dark">
            See how we&apos;ll build it
          </ButtonLink>
        }
      >
        The one my son and I will build together: a plastic bottle that runs on vinegar and baking soda. We&apos;re
        following <TextLink href={site.bottleRocketVideo}>a video by Science with Dee</TextLink>.
      </RocketSection>
      <RocketSection
        id="jdn-1"
        viewerSide="right"
        label="First motor"
        name="JD+N-1"
        specs={jdn1Specs}
        viewer={
          <RocketSpinner
            model="jdn-1"
            name="JD+N-1"
            poster={jdn1Poster}
            alt="3D model of JD+N-1, a short white tube with a green card nose, four red foam board fins and a small motor at the bottom."
          />
        }
      >
        JD is me, N is my son, and 1 is for our first test model. It will be made from what is in the junk drawer: a
        gift-wrap tube, foam board fins, a card nose with clay in the tip and a parachute cut from a plastic tablecloth. It
        has to weigh 3.5 oz or less, and I plan to fly it two or three times to practice packing the parachute, wiring the
        starter, the countdown and the recovery.
      </RocketSection>
      <RocketSection
        id="jd-1"
        label="First mid-power rocket"
        name="JD-1"
        specs={jd1Specs}
        viewer={
          <RocketSpinner
            model="jd-1"
            name="JD-1"
            poster={jd1Poster}
            alt="3D model of JD-1, a tall white tube with a green nose cone, red fins and a navy tail."
          />
        }
        action={
          <ButtonLink href="/rockets/jd-1" tone="dark">
            Take it apart
          </ButtonLink>
        }
      >
        A mid-power rocket with a printed nose, fins and tail on a cardboard airframe. Sky blue and white are for Guatemala.
        Red, white and navy are for the United States.
      </RocketSection>
    </>
  );
}
