import type { Metadata } from "next";
import { LogTimeline } from "@/components/log-timeline";
import { PageHeader } from "@/components/ui";
import { getLog } from "@/lib/log";

export const metadata: Metadata = {
  title: "Build log",
  description: "What I decide, what I build and what goes wrong, newest first.",
};

export default async function LogPage() {
  return (
    <>
      <PageHeader title="Build log">What I decide, what I build and what goes wrong, newest first.</PageHeader>
      <div className="bg-paper text-ink">
        <div className="wrap py-16 md:py-24">
          <LogTimeline entries={await getLog()} />
        </div>
      </div>
    </>
  );
}
