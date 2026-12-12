import Header from "@/components/header/header";
import Cover from "@/components/cover";
import Image from "next/image";
import { Fragment } from "react";

const testimonials = [
  {
    name: "Aidan",
    image: "/images/fullsize-webp/aidan-facing-resevoir.webp",
    quote:
      "Zoe was phenomenal. Our sundown shoot felt like it went by in the blink of an eye, but the photos they captured are incredible. The day-of, we talked through the general vision we had in mind, and Zoe took it from there, guiding us into poses and capturing what are still my favorite photos of myself. I truly cannot recommend a better photographer. If you have a specific concept, want to experiment with color or light, or just want someone who knows how to catch the right moment, you're in great hands with Zoe. ",
  },
  {
    name: "Evan",
    image: "/images/fullsize-webp/evan-amber-laugh.webp",
    quote:
      "My girlfriend and I got shot at a park in Rochester, and from parking to getting back in the car only took about half an hour to 45 minutes, which was great for our busy schedule. Zoe directed us very clearly and the pictures came out great, with there being a lot more than I would've expected for such a short session.",
  },
  {
    name: "Aleck",
    image: "/images/fullsize-webp/aleck-red-1.webp",
    quote:
      "Zoe has such a cool style. They can take a spot you'd normally walk right past and make it look incredible. We did some shots under a bridge by the river, and the contrast of the red lighting against the blue water and city lights behind us made me look way cooler than I actually am. You can tell Zoe actually cares about what they do. They took the time to get the lights and framing just right, and gave me direction on how to pose and where to look, which helped SO much because I had no idea what I was doing. Zoe's also just a genuinely great person to be around. They're easy to talk to and fun to hang out with, so it never felt awkward in front of the camera. If you're thinking about booking a shoot, do it.",
  },
];

export default function Testimonials() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <Cover
          imageSrc="/images/fullsize-webp/isabel-frame.webp"
          mobileImageSrc="/images/fullsize-webp/evan-amber-dance.webp"
          title=""
          subtitle="See what people are saying &#8595;"
        />
        <Header title="Testimonials" overlay />
      </div>
      <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="space-y-12 sm:space-y-16">
          {testimonials.map((testimonial, index) => (
            <Fragment key={testimonial.name}>
              <article
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${
                  index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} portrait`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="py-4 md:px-8">
                  <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
                    {testimonial.name}
                  </h2>
                  <p className="text-xl font-light leading-relaxed text-neutral-700">
                    “{testimonial.quote}”
                  </p>
                </div>
              </article>
              {index < testimonials.length - 1 && (
                <hr className="border-neutral-200" />
              )}
            </Fragment>
          ))}
        </div>
      </section>
    </main>
  );
}
