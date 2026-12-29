import Image from "next/image";
import Link from "next/link";
import { Droplets, GraduationCap, HandHeart, Venus } from "lucide-react";
import blood from "@/assets/images/blood.webp";
import internship from "@/assets/images/internship-students.webp";
import shakti from "@/assets/images/shakti.webp";
import shiksha from "@/assets/images/shiksha.webp";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { isCause } from "@/lib/causes";
import { cn } from "@/lib/utils";

const programs = [
  {
    slug: "shiksha-sankalp",
    name: "Shiksha Sankalp",
    aim: "One lakh students. One lakh smiles.",
    text: "Fee assistance, scholarships, books and career guidance, so deserving students can continue their higher education.",
    icon: GraduationCap,
    img: shiksha,
    alt: "Volunteers presenting Shiksha Sankalp posters at an office meeting",
  },
  {
    slug: "sarv-sewa-life-savers",
    name: "Sarv Sewa Life Savers",
    aim: "Blood when it is urgent",
    text: "A network of voluntary donors, ready day and night to reach patients who need blood in an emergency.",
    icon: Droplets,
    img: blood,
    alt: "A donor giving blood while a doctor looks on",
  },
  {
    slug: "shakti-sankalp",
    name: "Shakti Sankalp",
    aim: "Empowering women, strengthening communities",
    text: "Education, job-ready training, digital skills, safety awareness and business guidance that help women become financially independent.",
    icon: Venus,
    img: shakti,
    alt: "Women learning tailoring and computer skills in a classroom",
  },
  {
    slug: "social-work-internship",
    name: "Social Work Internship",
    aim: "Students learning by serving",
    text: "Practical field experience that builds leadership and teamwork through real community projects.",
    icon: HandHeart,
    img: internship,
    alt: "Student interns standing together outdoors",
  },
];

function Stem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 400" preserveAspectRatio="none" fill="none" aria-hidden className={cn("absolute inset-0 size-full", className)}>
      <path
        d="M50 0 C95 30 95 70 50 100 S5 170 50 200 S95 270 50 300 S5 370 50 400"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A stem grows down the page with the scroll and each programme opens from it like a leaf. */
export default function Programs() {
  return (
    <section className="overflow-x-clip bg-secondary px-5 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-[72rem]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-primary!">Our programs</p>
          <h2 className="mt-1 text-3xl font-bold lg:text-4xl">What we do</h2>
          <p className="mt-3">Four initiatives, running all year, led by volunteers.</p>
        </div>

        <div className="relative mt-12 lg:mt-16">
          <div aria-hidden className="absolute inset-y-0 left-0 w-12 lg:left-1/2 lg:w-28 lg:-translate-x-1/2">
            <Stem className="text-green-200" />
            <Stem className="stem-grow text-primary" />
          </div>

          <ol className="relative grid gap-16 lg:gap-12">
            {programs.map(({ slug, name, aim, text, icon: Icon, img, alt }, i) => {
              const photoLeft = i % 2 === 0;
              return (
                <li key={slug} className="group grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-5 gap-y-6 lg:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)] lg:gap-x-8">
                  <Reveal
                    effect={photoLeft ? "leaf-left" : "leaf-right"}
                    className={cn("col-start-2 row-start-1", photoLeft ? "lg:col-start-1" : "lg:col-start-3")}
                  >
                    <div
                      className={cn(
                        "overflow-hidden rounded-tl-[45%] rounded-br-[45%] rounded-tr-xl rounded-bl-xl shadow-lg transition-[border-radius] duration-700 group-hover:rounded-3xl",
                        photoLeft && "lg:rounded-tl-xl lg:rounded-br-xl lg:rounded-tr-[45%] lg:rounded-bl-[45%] lg:group-hover:rounded-3xl",
                      )}
                    >
                      <Image
                        src={img}
                        alt={alt}
                        placeholder="blur"
                        sizes="(min-width: 64rem) 32rem, 85vw"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Reveal>

                  <Reveal effect="grow" delay={150} className="col-start-1 row-start-1 justify-self-center lg:col-start-2">
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:scale-110 lg:size-16",
                        photoLeft ? "translate-x-4 lg:translate-x-[2.35rem]" : "-translate-x-4 lg:-translate-x-[2.35rem]",
                      )}
                    >
                      <Icon className="size-5 lg:size-8" strokeWidth={1.75} aria-hidden />
                    </span>
                  </Reveal>

                  <Reveal delay={250} className={cn("col-start-2", photoLeft ? "lg:col-start-3" : "lg:col-start-1", "lg:row-start-1")}>
                    <h3 className="text-2xl font-bold">{name}</h3>
                    <p className="mt-1 font-semibold text-primary!">{aim}</p>
                    <p className="mt-3 max-w-md">{text}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Button asChild variant="outline">
                        <Link href={`/initiatives/${slug}`}>
                          Learn more<span className="sr-only"> about {name}</span>
                        </Link>
                      </Button>
                      {isCause(slug) && (
                        <Link href={`/donate?cause=${slug}`} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4 hover:no-underline">
                          Donate<span className="sr-only"> to {name}</span>
                        </Link>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
