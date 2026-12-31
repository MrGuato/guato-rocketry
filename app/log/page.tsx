import type { Metadata } from "next";
import { LogList } from "@/components/log-list";
import { PageHeader } from "@/components/ui";
import { getLog } from "@/lib/log";

export const metadata: Metadata = {
  title: "Build log",
  description: "What I decide, build, fly and get wrong, newest first.",
};

export default async function LogPage() {
  return (
    <>
      <PageHeader title="Build log">What I decide, what I build and what goes wrong, newest first.</PageHeader>
      <div className="bg-paper text-ink">
        <div className="wrap py-16 md:py-24">
          <LogList entries={await getLog()} />
        </div>
      </div>
    </>
  );
}
