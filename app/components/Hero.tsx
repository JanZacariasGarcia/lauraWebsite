"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-screen min-h-[600px] overflow-hidden flex items-end"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <Image
          src="/images/image_034_1440x961.jpg"
          alt="Laura Cosgrave — Portfolio 2026"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-brown/20 to-transparent" />
      </motion.div>

      {/* Hero text */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20"
        style={{ y: textY, opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-sand/80 text-sm tracking-[0.25em] uppercase mb-4"
        >
          Portfolio 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="font-display text-cream font-light leading-none mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Laura
          <br />
          <em>Cosgrave</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
        >
          <p className="font-body text-sand/90 text-sm tracking-wide">
            NCAD — Applied Art, Ceramics and Glass
          </p>
          <span className="hidden sm:block w-px h-4 bg-sand/40" />
          <p className="font-display text-terracotta-light italic text-base">
            Material Familiarity
          </p>
        </motion.div>

        {/* Series tags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap gap-2 mt-6"
        >
          {[
            "Beached Assemblage",
            "Mollusk",
            "Reflecting Through Rose-Coloured Glasses",
            "Exhibiting",
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 border border-sand/30 text-sand/70 text-xs font-body tracking-widest uppercase"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-sand/60 to-transparent"
        />
        <span className="text-sand/50 text-xs font-body tracking-[0.2em] uppercase rotate-90 origin-center mt-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
