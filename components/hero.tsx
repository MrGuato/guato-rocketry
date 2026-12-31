import Image, { type StaticImageData } from "next/image";
import bottleImage from "@/public/images/lineup-jdn-1b.webp";
import testImage from "@/public/images/lineup-jdn-1.webp";
import skyImage from "@/public/images/sky.webp";
import mainImage from "@/public/images/lineup-jd-1.webp";
import { ButtonLink } from "./ui";

type Rocket = { name: string; note: string; image: StaticImageData; alt: string; height: string };

const lineup: Rocket[] = [
  {
    name: "JD+N-1B",
    note: "Vinegar and baking soda",
    image: bottleImage,
    alt: "JD+N-1B, a plastic bottle rocket standing on three pencils.",
    height: "h-[55.3%]",
  },
  {
    name: "JD+N-1",
    note: "Our first motor",
    image: testImage,
    alt: "JD+N-1, a small gift-wrap tube rocket with red foam board fins.",
    height: "h-[46%]",
  },
  {
    name: "JD-1",
    note: "The big one",
    image: mainImage,
    alt: "JD-1, the tallest of the three, with a green nose and red fins.",
    height: "h-full",
  },
];

export function Hero() {
  return (
    <section>
      <div className="relative isolate bg-sky text-ink">
        <Image src={skyImage} alt="" fill priority unoptimized className="-z-10 object-cover object-bottom" />
        <div className="wrap grid gap-x-12 gap-y-14 pt-12 md:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:self-center lg:pb-16">
            <h1 className="text-hero">Learning rockets from the ground up</h1>
            <p className="mt-6 max-w-lg text-xl leading-snug">
              I work in aerospace security and infrastructure, and I&apos;m new to this. I&apos;m teaching myself with AI
              models and YouTube, to understand what it takes to build something and to show my son how things work.
            </p>
            <div className="mt-9">
              <ButtonLink href="/rockets" tone="dark">
                Meet the rockets
              </ButtonLink>
            </div>
          </div>
          <div className="grid h-[22rem] grid-cols-3 grid-rows-1 items-end sm:h-[30rem] lg:col-span-6 lg:h-[36rem]">
            {lineup.map(({ name, image, alt, height }) => (
              <Image key={name} src={image} alt={alt} priority sizes="20vw" className={`mx-auto w-auto ${height}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="bg-ink">
        <div className="wrap grid gap-x-12 gap-y-6 py-6 lg:grid-cols-12">
          <ul className="grid grid-cols-3 text-center lg:order-last lg:col-span-6">
            {lineup.map(({ name, note }) => (
              <li key={name} className="px-1">
                <p className="font-display text-lg font-medium">{name}</p>
                <p className="mt-1 text-sm text-soft-dark">{note}</p>
              </li>
            ))}
          </ul>
          <p className="font-mono text-label text-soft-dark lg:col-span-6 lg:self-center">
            Renderings at about the same scale. None of them are built yet.
          </p>
        </div>
      </div>
    </section>
  );
}
