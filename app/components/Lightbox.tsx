"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryImage } from "./Gallery";

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const isOpen = currentIndex !== null;
  const image = currentIndex !== null ? images[currentIndex] : null;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-brown/92 backdrop-blur-md" />

          {/* Counter */}
          <div className="absolute top-6 left-6 z-10">
            <span className="font-body text-sand/60 text-sm tracking-widest">
              {String((currentIndex ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center border border-sand/30 text-sand/80 hover:border-sand hover:text-sand transition-colors"
            aria-label="Close"
          >
            <span className="text-xl font-light leading-none">×</span>
          </button>

          {/* Prev button */}
          {currentIndex !== null && currentIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="absolute left-4 md:left-8 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-sand/30 text-sand/80 hover:border-sand hover:text-sand transition-colors"
              aria-label="Previous image"
            >
              <span className="text-lg">←</span>
            </button>
          )}

          {/* Next button */}
          {currentIndex !== null && currentIndex < images.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-4 md:right-8 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-sand/30 text-sand/80 hover:border-sand hover:text-sand transition-colors"
              aria-label="Next image"
            >
              <span className="text-lg">→</span>
            </button>
          )}

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative z-10 max-w-[85vw] max-h-[85vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-w-[85vw] max-h-[78vh]">
              <Image
                src={image.src}
                alt={image.alt}
                width={1200}
                height={1600}
                className="object-contain max-w-[85vw] max-h-[78vh] w-auto h-auto"
                style={{ maxHeight: "78vh" }}
              />
            </div>
            {(image.alt || image.dimensions) && (
              <div className="text-center space-y-1">
                {image.alt && (
                  <p className="font-display italic text-sand/80 text-sm">
                    {image.alt}
                  </p>
                )}
                {image.dimensions && (
                  <p className="font-body text-sand/50 text-xs tracking-wide">
                    {image.dimensions}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          {/* Thumbnail strip */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 overflow-x-auto max-w-[90vw] scrollbar-hide px-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  // Navigate to thumbnail
                  const diff = i - (currentIndex ?? 0);
                  if (diff > 0) for (let j = 0; j < diff; j++) onNext();
                  else if (diff < 0) for (let j = 0; j < -diff; j++) onPrev();
                }}
                className={`relative flex-shrink-0 w-10 h-10 overflow-hidden border transition-all duration-200 ${
                  i === currentIndex
                    ? "border-terracotta opacity-100"
                    : "border-sand/20 opacity-40 hover:opacity-70"
                }`}
              >
                <Image
                  src={img.src}
                  alt={`thumbnail ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
