"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Gallery, { GalleryImage } from "./Gallery";
import Lightbox from "./Lightbox";

interface ProjectSectionProps {
  id: string;
  index: number;
  title: string;
  subtitle?: string;
  description: string[];
  media?: string;
  years?: string;
  dimensions?: string;
  images: GalleryImage[];
  galleryVariant?: "masonry" | "grid" | "featured";
  bgColor?: string;
  accentColor?: string;
  headerImage?: string;
}

function AnimatedText({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectSection({
  id,
  index,
  title,
  subtitle,
  description,
  media,
  years,
  dimensions,
  images,
  galleryVariant = "masonry",
  bgColor = "bg-cream",
  headerImage,
}: ProjectSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "end start"],
  });
  const headerY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <>
      <section id={id} className={`${bgColor} overflow-hidden`}>
        {/* Full-bleed header image */}
        {headerImage && (
          <div
            ref={headerRef}
            className="relative h-[50vh] md:h-[60vh] overflow-hidden"
          >
            <motion.div className="absolute inset-0" style={{ y: headerY }}>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${headerImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brown/10 to-brown/60" />
            </motion.div>
            <div className="relative z-10 h-full flex items-end">
              <div className="max-w-7xl mx-auto w-full px-6 pb-12">
                <AnimatedText>
                  <span className="font-body text-sand/70 text-xs tracking-[0.3em] uppercase">
                    {String(index).padStart(2, "0")} /{" "}
                    {subtitle || "Material Familiarity"}
                  </span>
                </AnimatedText>
                <AnimatedText delay={0.1}>
                  <h2
                    className="font-display text-cream font-light leading-tight mt-2"
                    style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
                  >
                    {title}
                  </h2>
                </AnimatedText>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          {/* Section header (when no header image) */}
          {!headerImage && (
            <div className="mb-16">
              <AnimatedText>
                <span className="font-body text-sage text-xs tracking-[0.3em] uppercase">
                  {String(index).padStart(2, "0")} /{" "}
                  {subtitle || "Material Familiarity"}
                </span>
              </AnimatedText>
              <AnimatedText delay={0.1}>
                <h2
                  className="font-display font-light text-brown leading-tight mt-4"
                  style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
                >
                  {title}
                </h2>
              </AnimatedText>
            </div>
          )}

          <div className="grid lg:grid-cols-[1fr_2.5fr] gap-10 lg:gap-16 mb-12">
            {/* Sidebar info */}
            <AnimatedText delay={0.2}>
              <div className="space-y-6 lg:sticky lg:top-24">
                {description.map((para, i) => (
                  <p
                    key={i}
                    className="font-body text-brown-mid leading-relaxed text-sm md:text-base"
                  >
                    {para}
                  </p>
                ))}

                <div className="pt-6 border-t border-sand space-y-3">
                  {media && (
                    <div>
                      <p className="font-body text-brown-light text-xs tracking-widest uppercase mb-1">
                        Medium
                      </p>
                      <p className="font-display italic text-brown text-sm">
                        {media}
                      </p>
                    </div>
                  )}
                  {years && (
                    <div>
                      <p className="font-body text-brown-light text-xs tracking-widest uppercase mb-1">
                        Year
                      </p>
                      <p className="font-body text-brown text-sm">{years}</p>
                    </div>
                  )}
                  {dimensions && (
                    <div>
                      <p className="font-body text-brown-light text-xs tracking-widest uppercase mb-1">
                        Dimensions
                      </p>
                      <p className="font-body text-brown text-sm">
                        {dimensions}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedText>

            {/* Gallery */}
            <div>
              <Gallery
                images={images}
                onImageClick={(i) => setLightboxIndex(i)}
                variant={galleryVariant}
              />
            </div>
          </div>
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
