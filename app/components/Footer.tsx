"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={ref}
      className="bg-cream-dark border-t border-sand py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Name & institution */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-2xl font-light text-brown mb-2">
              Laura Cosgrave
            </h3>
            <p className="font-body text-brown-light text-sm leading-relaxed">
              NCAD — Applied Art
              <br />
              Ceramics and Glass and Visual Culture
            </p>
          </motion.div>

          {/* Series */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="font-body text-brown-light text-xs tracking-[0.25em] uppercase mb-4">
              Series
            </p>
            <ul className="space-y-2">
              {[
                { label: "Beached Assemblage", href: "#beached-assemblage" },
                { label: "Mollusk", href: "#mollusk" },
                {
                  label: "Reflecting Through Rose-Coloured Glasses",
                  href: "#rose-coloured-glasses",
                },
                { label: "Exhibiting", href: "#exhibiting" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-display italic text-brown-mid text-sm hover:text-terracotta transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="font-body text-brown-light text-xs tracking-[0.25em] uppercase mb-4">
              Contact
            </p>
            <a
              href="mailto:laurajanecosgrave@gmail.com"
              className="font-body text-brown-mid text-sm hover:text-terracotta transition-colors block mb-4"
            >
              laurajanecosgrave@gmail.com
            </a>
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-sage" />
              <p className="font-body text-brown-light text-xs">
                Portfolio 2026
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-8 border-t border-sand"
        >
          <p className="font-body text-brown-light text-xs tracking-wide">
            © 2026 Laura Cosgrave. All rights reserved.
          </p>
          <button
            onClick={handleScrollTop}
            className="group flex items-center gap-3 font-body text-brown-light text-xs tracking-[0.2em] uppercase hover:text-brown transition-colors"
          >
            Back to top
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
                ease: "easeInOut",
              }}
              className="w-6 h-px bg-terracotta block"
            />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
