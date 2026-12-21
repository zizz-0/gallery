import Image from "next/image";
import Header from "@/components/header/header";

const packages = [
  {
    title: "Portraits / Seniors Mini",
    services: ["30 minutes", "1 location", "10+ photos"],
    price: "$100",
    image: "/images/fullsize-webp/grad-off-shoulder.webp",
    imageAlt: "Senior portrait",
  },
  {
    title: "Portraits / Seniors Full",
    services: ["1 hour", "1-2 locations", "20+ photos"],
    price: "$220",
    image: "/images/fullsize-webp/isabel-backlit.webp",
    imageAlt: "Senior portrait in a leafy outdoor setting",
  },
  {
    title: "RIT Senior Discount",
    services: ["1 hour", "RIT campus locations", "20+ photos"],
    price: "$180",
    image: "/images/fullsize-webp/evan-amber1.webp",
    imageAlt: "Senior celebrating graduation outdoors",
  },
  {
    title: "Couples Mini",
    services: ["30 minutes", "1 location", "10+ photos"],
    price: "$120",
    image: "/images/fullsize-webp/evan-amber-laugh.webp",
    imageAlt: "Couple sitting together outdoors",
  },
  {
    title: "Couples Full",
    services: ["1 hour", "1-2 locations", "20+ photos"],
    price: "$260",
    image: "/images/fullsize-webp/prom-cropped-date.webp",
    imageAlt: "Couple dressed for prom",
  },
];

export default function Services() {
  return (
    <main className="bg-[#faf9f7]">
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden text-white">
        <picture className="absolute inset-0">
          <source
            media="(max-width: 767px)"
            srcSet="/images/fullsize-webp/isabel-best.webp"
          />
          <img
            src="/images/fullsize-webp/aleck-red-1.webp"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0" />
        <Header title="Services" overlay />
        <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col items-center justify-center px-5 pb-16 pt-36 text-center sm:px-8">
          <p className="mb-6 max-w-2xl leading-relaxed">
            Book your session first, then fill out the questionnaire.<br/>See below for pricing and packages.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="https://zoerizzo.setmore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-neutral-900"
            >
              1. Book a session
            </a>
            <a
              href="https://tally.so/r/M1O07X"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-neutral-900"
            >
              2. Fill out the questionnaire
            </a>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-white/90">
            Contract and payment information will be sent to your email after booking.
          </p>
        </div>
      </section>

      <section
        id="pricing"
        className="px-5 py-16 text-neutral-900 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-2xl font-light uppercase tracking-[0.12em] sm:text-3xl">
            Pricing &amp; Packages
          </h2>
          <ul className="space-y-4">
            {packages.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-3 rounded-3xl border border-[#b39a81] bg-white p-4 sm:gap-6 sm:p-5"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={192}
                  height={128}
                  className="h-28 w-36 flex-none rounded-2xl object-cover sm:h-44 sm:w-60"
                  sizes="(max-width: 640px) 144px, 240px"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-medium uppercase leading-snug tracking-[0.06em] sm:text-base">
                    {item.title}
                  </h3>
                  <ul className="mt-2 space-y-0.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {item.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>
                <span className="min-w-[3.75rem] shrink-0 whitespace-nowrap text-right mr-5 text-base font-medium sm:min-w-[5.5rem] text-xl text-[#7d654c]">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>

          <section className="mt-14">
            <h2 className="mb-6 text-center text-xl font-light uppercase tracking-[0.12em] sm:text-2xl">
              Additional Fees
            </h2>
            <dl className="divide-y divide-[#b39a81] border-y border-[#b39a81]">
              <div className="flex items-center justify-between gap-6 py-4">
                <dt className="font-medium">Travel beyond 10 miles</dt>
                <dd className="whitespace-nowrap text-neutral-600">$0.76/mi</dd>
              </div>
              <div className="flex items-center justify-between gap-6 py-4">
                <dt className="font-medium">Same-week rush editing</dt>
                <dd className="whitespace-nowrap text-neutral-600">+$20</dd>
              </div>
            </dl>
          </section>

          <section className="mt-14">
            <h2 className="mb-6 text-center text-xl font-light uppercase tracking-[0.12em] sm:text-2xl">
              Session Information
            </h2>
            <ul className="space-y-4 leading-relaxed text-neutral-600">
              <li>
                <strong className="font-medium text-neutral-900">
                  Gallery delivery:
                </strong>{" "}
                Each image is fully edited, and galleries are typically ready in 4-6 weeks.
              </li>
              <li>
                <strong className="font-medium text-neutral-900">Travel:</strong>{" "}
                I travel up to 20 miles from Henrietta. Travel beyond 10 miles
                costs $0.76 per mile.
              </li>
              <li>
                <strong className="font-medium text-neutral-900">
                  Multiple locations:
                </strong>{" "}
                One-hour sessions can include 1-2 locations if they are about
                5-10 minutes apart. Driving between locations counts toward
                your session time.
              </li>
              <li>
                <strong className="font-medium text-neutral-900">
                  Any additional questions?
                </strong>{" "}
                Feel free to reach out via email, Instagram or text message! I'll get back to you as soon as I can.
              </li>
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}
