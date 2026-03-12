"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

export interface GalleryImage {
  src: string;
  alt: string;
  dimensions?: string;
  span?: "wide" | "tall" | "normal";
}

interface GalleryProps {
  images: GalleryImage[];
  onImageClick: (index: number) => void;
  variant?: "masonry" | "grid" | "featured";
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Gallery({
  images,
  onImageClick,
  variant = "masonry",
}: GalleryProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  if (variant === "featured") {
    return (
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {images.map((img, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className={`relative overflow-hidden cursor-pointer group ${
              img.span === "wide"
                ? "md:col-span-2 aspect-[16/9]"
                : img.span === "tall"
                ? "row-span-2 aspect-[3/4]"
                : "aspect-[3/4]"
            }`}
            onClick={() => onImageClick(i)}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/20 transition-colors duration-500" />
            {img.dimensions && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <span className="bg-cream/90 backdrop-blur-sm text-brown text-xs font-body px-3 py-1.5 tracking-wide">
                  {img.dimensions}
                </span>
              </motion.div>
            )}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="w-8 h-8 flex items-center justify-center bg-cream/90 backdrop-blur-sm text-brown text-lg">
                +
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (variant === "grid") {
    return (
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
      >
        {images.map((img, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="relative aspect-square overflow-hidden cursor-pointer group"
            onClick={() => onImageClick(i)}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-108"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/25 transition-colors duration-500" />
            {img.dimensions && (
              <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-brown/70 to-transparent">
                <span className="text-cream text-xs font-body tracking-wide">
                  {img.dimensions}
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  // Masonry layout
  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
    >
      {images.map((img, i) => (
        <motion.div
          key={i}
          variants={itemVariants}
          className="relative overflow-hidden cursor-pointer group break-inside-avoid"
          onClick={() => onImageClick(i)}
        >
          <div
            className={`relative overflow-hidden ${
              img.span === "wide" ? "aspect-[4/3]" : img.span === "tall" ? "aspect-[2/3]" : "aspect-[3/4]"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/20 transition-colors duration-500" />
            {img.dimensions && (
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-brown/70 to-transparent">
                <span className="text-cream text-xs font-body tracking-wide">
                  {img.dimensions}
                </span>
              </div>
            )}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="w-7 h-7 flex items-center justify-center bg-cream/85 text-brown text-sm font-light">
                ↗
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
