"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionDividerProps {
  label?: string;
  variant?: "light" | "dark";
}

export default function SectionDivider({
  label,
  variant = "light",
}: SectionDividerProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div
      ref={ref}
      className={`py-4 ${variant === "dark" ? "bg-brown" : "bg-cream"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center gap-6">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ originX: 0 }}
          className={`h-px flex-1 ${
            variant === "dark" ? "bg-sand/20" : "bg-sand"
          }`}
        />
        {label && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`font-body text-xs tracking-[0.3em] uppercase flex-shrink-0 ${
              variant === "dark" ? "text-sand/40" : "text-brown-light"
            }`}
          >
            {label}
          </motion.span>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ originX: 1 }}
          className={`h-px flex-1 ${
            variant === "dark" ? "bg-sand/20" : "bg-sand"
          }`}
        />
      </div>
    </div>
  );
}
