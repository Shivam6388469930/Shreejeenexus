"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const missionItems = [
  "Understand markets and audiences.",
  "Make evidence-informed decisions.",
  "Translate opportunities into action.",
  "Build better customer experiences.",
];

const hidden = {
  opacity: 0.2,
  scale: 1.03,
};
const shown = {
  opacity: 1,
  scale: 1,
};

export default function AboutSection() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    }
    // Safety fallback so cached/hydrated images never remain hidden
    const timer = setTimeout(() => setImageLoaded(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-[#eef1fb] py-16 md:py-24">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* =====================================================
            LEFT SIDE: TEXT
        ===================================================== */}
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-amber-500">
            About ShreeJee Nexus
          </p>

          <h2 className="mt-5 text-[38px] font-light leading-[1.15] text-slate-900 md:text-[52px]">
            Research-Led Thinking.
            <br />
            Connected Execution.
          </h2>

          <div className="mt-8 space-y-6 text-[17px] leading-8 text-slate-700 md:text-[19px]">
            <p>
              Knowing where to invest begins with understanding your customers,
              competitors, and opportunities.
            </p>
            <p>
              ShreeJee Nexus brings Market Research, Survey Programming, and Business
              Growth Solutions together to help you ask relevant questions,
              gather useful evidence, and choose practical next steps.
            </p>
            <p>
              Our Development, Digital Marketing, and Graphic Design
              capabilities turn that direction into products, campaigns, and
              brand experiences. Work with us on a focused brief or a connected
              program from insight to execution.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 text-base font-semibold text-white transition hover:bg-blue-800"
            >
              More About ShreeJee Nexus
              <span className="tracking-widest">•••</span>
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center gap-3 rounded-full border border-slate-400 px-8 py-4 text-base font-semibold text-slate-900 transition hover:bg-white"
            >
              Career opportunities
              <span className="tracking-widest">•••</span>
            </Link>
          </div>
        </div>

        {/* =====================================================
            RIGHT SIDE: IMAGE + MISSION CARD
        ===================================================== */}
        <div className="flex justify-center lg:justify-end">
          {/* pb = how far the card hangs below the image */}
          <div className="relative w-full max-w-[760px] pb-[90px] md:pb-[110px]">
            {/* IMAGE */}
            <motion.div
              initial={hidden}
              animate={imageLoaded ? shown : hidden}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-[32px] bg-slate-200 md:rounded-[40px]"
            >
              <Image
                ref={imgRef}
                src="/images/about-team.jpg"
                alt="shreejee_nexus team"
                fill
                priority
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 55vw, 760px"
              />

              {/* subtle gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />

              {/* loading shimmer */}
              {!imageLoaded && (
                <motion.div
                  initial={{ x: "-120%" }}
                  animate={{ x: "120%" }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 z-20 w-[40%] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-xl"
                />
              )}

              {/* reveal light */}
              {imageLoaded && (
                <motion.div
                  initial={{ x: "-120%", opacity: 0 }}
                  animate={{ x: "120%", opacity: [0, 0.4, 0] }}
                  transition={{ duration: 0.9, delay: 0.1, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 z-10 w-[35%] skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/30 to-transparent blur-md"
                />
              )}
            </motion.div>

            {/* MISSION CARD: overlaps the bottom of the image */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={
                imageLoaded
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.98 }
              }
              transition={{
                duration: 0.5,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                absolute bottom-0 right-[6.5%] z-20
                w-[86%] md:w-[81%]
                rounded-[26px] md:rounded-[34px]
                border border-white/60
                bg-white/70
                p-6 md:p-9 lg:p-11
                shadow-[0_25px_70px_rgba(30,50,100,0.14)]
                backdrop-blur-2xl
              "
            >
              <h3 className="text-[24px] font-semibold leading-tight tracking-tight text-slate-950 md:text-[30px] lg:text-[34px]">
                Our mission is simple
              </h3>

              <div className="mt-4 space-y-3 md:mt-5 md:space-y-4 lg:space-y-5">
                {missionItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -15 }}
                    animate={
                      imageLoaded
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -15 }
                    }
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
                    className="flex items-start gap-4 text-[15px] leading-6 text-slate-800 md:text-[17px] lg:text-[20px] lg:leading-7"
                  >
                    <span className="mt-[2px] shrink-0 text-[14px] font-semibold text-amber-500">
                      ↗
                    </span>
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}