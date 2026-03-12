"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <FadeIn>
          <p className="font-body text-sage text-xs tracking-[0.3em] uppercase mb-16">
            Artist Statement
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Text column */}
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <h2
                className="font-display font-light text-brown leading-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
              >
                Material
                <br />
                <em className="text-terracotta">Familiarity</em>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-body text-brown-mid leading-relaxed text-base">
              The premise of my project was to create a series of glass pieces that evoke wonder
              and curiosity in the viewer. I set out to make something that would capture
              attention not just through form, but through emotional resonance, specifically
              the joy and innocence associated with childhood. Inspired by the ‘Kaleidoscope’
              , I wanted to disassemble the kaleidoscope itself and supersize the small beads that make up the inside.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="font-body text-brown-mid leading-relaxed text-base">
                I designed my piece to be lit from below, so that light would cast dynamic
                projections of colour and shadow around the piece. I wanted the light to resemble
                the soft glow of a childhood nightlight. This illumination would activate the work,
                expanding its presence beyond its physical boundaries and drawing the viewer in,
                almost as if they are stepping into a memory. The assemblage is not just visual;
                it’s emotional, sparking a sense of awe, nostalgia, and exploration.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="font-body text-brown-mid leading-relaxed text-base">
                Through the act of making I am concerned with what it means to
                hold something carefully, to preserve a moment of encounter with
                the natural world in fired clay or molten glass.
              </p>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="pt-4 border-t border-sand">
                <p className="font-body text-brown-light text-sm">
                  Laura Cosgrave
                </p>
                <p className="font-body text-brown-light text-sm">
                  NCAD — Applied Art, Ceramics and Glass and Visual Culture
                </p>
                <a
                  href="mailto:laurajanecosgrave@gmail.com"
                  className="font-body text-terracotta text-sm hover:text-terracotta-dark transition-colors"
                >
                  laurajanecosgrave@gmail.com
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Image column */}
          <div className="space-y-6">
            <FadeIn delay={0.15} className="overflow-hidden">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.6 }}
                className="relative aspect-[3/4] overflow-hidden"
              >
                <Image
                  src="/images/image_036_1815x2420.jpg"
                  alt="Laura Cosgrave — ceramic work detail"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </motion.div>
            </FadeIn>

            <div className="grid grid-cols-2 gap-4">
              <FadeIn delay={0.25} className="overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6 }}
                  className="relative aspect-square overflow-hidden"
                >
                  <Image
                    src="/images/image_028_1192x1440.jpg"
                    alt="Detail view"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </motion.div>
              </FadeIn>
              <FadeIn delay={0.35} className="overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6 }}
                  className="relative aspect-square overflow-hidden"
                >
                  <Image
                    src="/images/image_042_1600x1067.jpg"
                    alt="Studio detail"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </motion.div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
