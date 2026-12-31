import { getImageProps } from "next/image";
import tallImage from "@/public/images/hero-tall.webp";
import ultrawideImage from "@/public/images/hero-ultrawide.webp";
import wideImage from "@/public/images/hero-wide.webp";
import { ButtonLink } from "./ui";

const alt = "Rendering of JD-1, a white rocket with red fins and a green nose, on a launch rod against a clear blue sky.";

export function Hero() {
  const { props: wide } = getImageProps({ src: wideImage, alt, unoptimized: true });
  const { props: ultrawide } = getImageProps({ src: ultrawideImage, alt, unoptimized: true });
  const { props: tall } = getImageProps({ src: tallImage, alt, unoptimized: true, loading: "eager", fetchPriority: "high" });

  return (
    <section>
      <div className="relative isolate bg-sky-deep">
        <picture>
          <source media="(min-width: 64rem) and (min-aspect-ratio: 2/1)" srcSet={ultrawide.src} />
          <source media="(min-width: 64rem)" srcSet={wide.src} />
          <img {...tall} alt={alt} className="absolute inset-0 -z-10 size-full object-cover object-bottom lg:object-[100%_80%] [@media(min-width:64rem)_and_(min-aspect-ratio:2/1)]:object-[58%_75%]" />
        </picture>
        <div className="wrap flex min-h-[46rem] flex-col gap-6 pt-10 pb-10 md:min-h-[70rem] lg:min-h-[max(38rem,min(64rem,calc(100svh-9rem)))] lg:justify-between lg:pt-14 lg:pb-14">
          <h1 className="text-display">
            Guato <br />
            Rocketry
          </h1>
          <div>
            <p className="max-w-md text-xl md:max-w-xl lg:max-w-md leading-snug">
              I work in aerospace security and infrastructure. I&apos;m taking small rockets from CAD to the launch pad, to
              understand the work from the ground up and show my son how things work.
            </p>
            <div className="mt-8 hidden lg:block">
              <ButtonLink href="/rockets">Meet the rockets</ButtonLink>
            </div>
          </div>
        </div>
      </div>
      <p className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1 py-4 font-mono text-label text-soft-dark">
        <span>JD-1 on its launch rod</span>
        <span>Rendered from the CAD dimensions. Not built or flown yet.</span>
      </p>
    </section>
  );
}
