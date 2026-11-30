
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";

export default function PageNotFound() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      };

  return (
    <main className="relative flex h-[100svh] min-h-[500px] w-full items-center justify-center overflow-hidden bg-[#1e1e1e] px-5 py-5 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 180],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -right-40 -top-40 h-[350px] w-[350px] rounded-full border border-[#ef5d39]/20 md:h-[450px] md:w-[450px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, -25, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-32 -left-32 h-[300px] w-[300px] rounded-full bg-[#ef5d39]/10 blur-[100px] md:h-[400px] md:w-[400px]"
        />

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef5d39]/[0.04] blur-[100px] md:h-[450px] md:w-[450px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1000px] flex-col items-center text-center">

        {/* Small heading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.1 }}
          className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ef5d39] sm:text-xs md:mb-4"
        >
          Oops! Something went wrong
        </motion.p>

        {/* 404 Number */}
        <motion.h1
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, scale: 0.7, y: 30 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...transition, delay: 0.2 }}
          className="select-none text-[clamp(7rem,22vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.09em] text-[#ef5d39]"
        >
          404
        </motion.h1>

        {/* Decorative line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "75px" }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6 h-1 rounded-full bg-[#ef5d39] md:mt-7"
        />

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.35 }}
          className="mt-6 text-[clamp(1.7rem,4vw,3rem)] font-bold uppercase leading-tight"
        >
          Page Not Found
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.45 }}
          className="mx-auto mt-3 max-w-[520px] text-sm font-light leading-relaxed text-[#b8b8b8] sm:text-base"
        >
          The page you're looking for doesn't exist, may have been moved,
          or is temporarily unavailable. Let's get you back on the right track.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.55 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full bg-[#ef5d39] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff704b] hover:shadow-[0_12px_35px_rgba(239,93,57,0.25)] sm:px-7 sm:py-3.5 sm:text-sm"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Back to Homepage
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="rounded-full border border-[#555] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#ef5d39] hover:text-[#ef5d39] sm:px-7 sm:py-3.5 sm:text-sm"
          >
            Go Back
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...transition, delay: 0.8 }}
          className="mt-10 border-t border-white/10 pt-5 sm:mt-12 sm:pt-6"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#888] sm:text-xs">
            Circulogy
          </p>

          <p className="mt-2 text-[10px] text-[#666] sm:text-xs">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
