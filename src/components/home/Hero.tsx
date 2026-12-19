"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { photo } from "@/data/photos";
import { getProject } from "@/data/projects";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // A slow drift of the photograph as the hero leaves the viewport.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  const image = photo("hollow-field");
  const project = getProject("hollow-field-retreat")!;

  const line = (text: string, delay: number) => (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={reduce ? { opacity: 0 } : { y: "105%" }}
        animate={reduce ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: reduce ? 0.3 : 1.1, ease, delay }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative md:h-[100svh] md:min-h-[680px]">
      <div className="relative h-[68svh] min-h-[420px] overflow-hidden bg-ink md:absolute md:inset-0 md:h-auto">
        <motion.div className="absolute inset-0" style={{ y }}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              className="object-cover object-[30%_50%] md:object-[50%_55%]"
            />
          </motion.div>
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent md:from-black/65 md:via-black/15"
        />
      </div>

      <div className="frame relative pt-8 pb-14 text-ink md:absolute md:inset-x-0 md:bottom-0 md:pt-0 md:pb-12 md:text-paper lg:pb-16">
        <div className="grid-layout items-end gap-y-8">
          <h1 id="hero-title" className="col-span-4 type-display-xl md:col-span-8 lg:col-span-9">
            {line("Architecture", 0.2)}
            {line("for the long view", 0.3)}
          </h1>

          <motion.div
            className="col-span-4 md:col-span-5 lg:col-span-3 lg:pb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: reduce ? 0 : 0.7 }}
          >
            <p className="max-w-[34ch] type-body md:text-paper/90">
              FORMA is an architecture and interior studio. We design houses, interiors and public rooms that are
              calm to live in and get better with use.
            </p>
            <Link
              href={`/projects/${project.slug}`}
              className="group mt-6 flex items-baseline gap-3 border-t border-current/25 pt-3 type-meta md:text-paper/80"
            >
              <span className="text-graphite md:text-paper/60">Illustrative image</span>
              <span className="link-draw group-hover:bg-[length:100%_1px]">
                {project.name}, {project.location}
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
