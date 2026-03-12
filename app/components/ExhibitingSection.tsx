"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import type { GalleryImage } from "./Gallery";
import Lightbox from "./Lightbox";

interface ExhibitingSectionProps {
  images: GalleryImage[];
}

export default function ExhibitingSection({ images }: ExhibitingSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <>
      <section id="exhibiting" className="bg-brown overflow-hidden py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <p className="font-body text-sage-light text-xs tracking-[0.3em] uppercase mb-4">
              05 / Material Familiarity
            </p>
            <div className="grid md:grid-cols-2 gap-10 items-end">
              <h2
                className="font-display font-light text-cream leading-tight"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
              >
                Exhibiting
                <br />
                <em className="text-terracotta-light">2025</em>
              </h2>
              <div className="space-y-4">
                <p className="font-body text-sand/80 leading-relaxed text-sm md:text-base">
                  Through the experience of exhibiting I learned how to
                  advertise the event through social media and via digital and
                  physical flyer distribution. The exhibition provided an
                  opportunity to present the <em className="font-display text-sand">Material Familiarity</em> series
                  to a public audience for the first time.
                </p>
                <p className="font-body text-sand/70 leading-relaxed text-sm">
                  Exhibiting demands a different kind of attention — the works
                  leave the studio and enter into conversation with viewers,
                  space and light. Installation decisions become integral to the
                  work itself.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Horizontal scroll strip */}
          <div className="relative -mx-6 px-6 overflow-x-auto scrollbar-hide">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex gap-4 pb-4"
              style={{ width: "max-content" }}
            >
              {images.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.06 }}
                  className={`relative flex-shrink-0 overflow-hidden cursor-pointer group ${
                    i % 3 === 0
                      ? "w-64 h-80"
                      : i % 3 === 1
                      ? "w-52 h-64"
                      : "w-72 h-72"
                  }`}
                  onClick={() => setLightboxIndex(i)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/30 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-brown/80 to-transparent">
                    {img.dimensions && (
                      <span className="text-sand/80 text-xs font-body tracking-wide">
                        {img.dimensions}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-3 mt-6"
          >
            <motion.div
              animate={{ x: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-8 h-px bg-sage"
            />
            <span className="font-body text-sand/40 text-xs tracking-[0.2em] uppercase">
              Scroll to explore
            </span>
          </motion.div>
        </div>
      </section>

      <Lightbox
        images={images}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={() =>
          setLightboxIndex((prev) =>
            prev !== null ? Math.min(prev + 1, images.length - 1) : null
          )
        }
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev !== null ? Math.max(prev - 1, 0) : null
          )
        }
      />
    </>
  );
}
