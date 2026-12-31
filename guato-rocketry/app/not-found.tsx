import { ButtonLink, PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Off course">There&apos;s no page at this address. It may have moved, or the link may be mistyped.</PageHeader>
      <div className="wrap pb-24">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </>
  );
}
