import type { Metadata } from "next";
import { LaunchChecklist } from "@/components/launch-checklist";
import { PageHeader, TextLink } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Launch checklist",
  description: "What I check before JD+N-1 or JD-1 leaves the pad, at home, at the field and at the pad.",
};

export default function ChecklistPage() {
  return (
    <>
      <PageHeader title="Launch checklist">
        What I check before a rocket leaves the pad. Your checkmarks stay on this phone or computer until you
        clear them, so clear the list before every flight.
      </PageHeader>
      <div className="bg-paper text-ink">
        <div className="wrap py-14 md:py-20">
          <LaunchChecklist />
          <p className="mt-10 max-w-prose text-soft-light">
            This covers JD+N-1, and JD-1 on the E16-4. For your own rocket, use its instructions and the full{" "}
            <TextLink href={site.safetyCode}>NAR model rocket safety code</TextLink>.
          </p>
        </div>
      </div>
    </>
  );
}
